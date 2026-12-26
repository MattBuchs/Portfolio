import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { decryptLicenseKey, verifyPassword } from "@/lib/crypto";

// Limite les essais de mot de passe (par session admin) : 5 essais, puis 15 min d’attente
const failedAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

function isLocked(key) {
    const entry = failedAttempts.get(key);
    if (!entry) return false;
    if (Date.now() - entry.last > LOCKOUT_MS) {
        failedAttempts.delete(key);
        return false;
    }
    return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(key) {
    const entry = failedAttempts.get(key) || { count: 0, last: 0 };
    entry.count++;
    entry.last = Date.now();
    failedAttempts.set(key, entry);
}

export async function POST(request) {
    const session = await auth();
    if (!session) {
        return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    try {
        const { licenseId, password } = await request.json();
        const attemptKey = session.user?.email || "admin";

        if (isLocked(attemptKey)) {
            return NextResponse.json(
                { error: "Trop d’essais. Réessayez dans 15 minutes." },
                { status: 429 }
            );
        }

        // Même mot de passe que la connexion à l’admin (ADMIN_PASSWORD_HASH).
        // Avant : comparaison avec ADMIN_PASSWORD, variable absente → toujours refusé.
        const passwordOk = await verifyPassword(
            password || "",
            process.env.ADMIN_PASSWORD_HASH || ""
        );
        if (!passwordOk) {
            recordFailure(attemptKey);
            return NextResponse.json(
                { error: "Mot de passe incorrect" },
                { status: 403 }
            );
        }
        failedAttempts.delete(attemptKey);

        // Récupérer et déchiffrer la licence
        const license = await prisma.license.findUnique({
            where: { id: licenseId },
        });

        if (!license) {
            return NextResponse.json(
                { error: "Licence introuvable" },
                { status: 404 }
            );
        }

        const decryptedKey = decryptLicenseKey(license.licenseKey);

        return NextResponse.json({
            success: true,
            licenseKey: decryptedKey,
        });
    } catch (error) {
        console.error("Error decrypting license:", error);
        return NextResponse.json(
            { error: "Erreur lors du déchiffrement" },
            { status: 500 }
        );
    }
}
