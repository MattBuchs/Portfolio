import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { findActiveLicense } from "@/lib/licenseLookup";
import { signLicenseToken } from "@/lib/licenseToken";

// Headers CORS pour autoriser l'app Electron
const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

const json = (body, status = 200) =>
    NextResponse.json(body, { status, headers: corsHeaders });

const NOT_FOUND = {
    email: "Aucune licence trouvée pour cet email",
    key: "Clé de licence invalide pour cet email",
};

export async function OPTIONS() {
    return NextResponse.json({}, { headers: corsHeaders });
}

// Activation sur un ordinateur (consomme une installation, sauf si ce PC est déjà enregistré)
export async function POST(request) {
    try {
        const { licenseKey, email, machineId } = await request.json();

        if (!email) return json({ error: "Email manquant" }, 400);
        if (!licenseKey) return json({ error: "Clé de licence manquante" }, 400);
        if (!machineId) return json({ error: "ID de machine manquant" }, 400);

        const { license, reason } = await findActiveLicense(email, licenseKey);
        if (!license) return json({ error: NOT_FOUND[reason] }, 404);

        let updatedLicense = license;

        // Réactivation sur un ordinateur déjà enregistré (réinstallation,
        // licence effacée…) : aucune installation supplémentaire n'est consommée
        if (!license.machineIds.includes(machineId)) {
            // Décrément atomique : deux activations simultanées ne peuvent pas
            // dépasser le nombre d'installations prévu
            const { count } = await prisma.license.updateMany({
                where: { id: license.id, remainingUsages: { gt: 0 } },
                data: {
                    remainingUsages: { decrement: 1 },
                    machineIds: { push: machineId },
                },
            });

            if (count === 0) {
                return json(
                    {
                        error: "Nombre maximum d'installations atteint",
                        maxUsages: license.maxUsages,
                        remainingUsages: 0,
                    },
                    403
                );
            }

            updatedLicense = await prisma.license.findUnique({
                where: { id: license.id },
            });
        }

        return json({
            success: true,
            valid: true,
            plan: updatedLicense.plan,
            remainingUsages: updatedLicense.remainingUsages,
            maxUsages: updatedLicense.maxUsages,
            licenseSecret: updatedLicense.licenseSecret,
            // Licence signée par le serveur, liée à cet ordinateur
            licenseToken: signLicenseToken({
                licenseKey,
                email,
                plan: updatedLicense.plan,
                machineId,
            }),
        });
    } catch (error) {
        console.error("License validation error:", error);
        return json({ error: "Erreur lors de la validation" }, 500);
    }
}

// Vérifie l'état d'une licence sans la consommer
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const licenseKey = searchParams.get("key");
        const email = searchParams.get("email");
        // Facultatif (versions récentes de l'app) : renvoie une licence signée pour cet ordinateur
        const machineId = searchParams.get("machine");

        if (!email) return json({ error: "Email manquant" }, 400);
        if (!licenseKey) return json({ error: "Clé de licence manquante" }, 400);

        const { license, reason } = await findActiveLicense(email, licenseKey);
        if (!license) return json({ error: NOT_FOUND[reason] }, 404);

        // Ordinateur enregistré à l'activation : la licence signée lui est (re)donnée
        const machineAuthorized = machineId
            ? license.machineIds.includes(machineId)
            : undefined;

        return json({
            valid: true,
            plan: license.plan,
            remainingUsages: license.remainingUsages,
            maxUsages: license.maxUsages,
            isActive: license.isActive,
            ...(machineId
                ? {
                      machineAuthorized,
                      licenseToken: machineAuthorized
                          ? signLicenseToken({
                                licenseKey,
                                email,
                                plan: license.plan,
                                machineId,
                            })
                          : null,
                  }
                : {}),
        });
    } catch (error) {
        console.error("License check error:", error);
        return json({ error: "Erreur lors de la vérification" }, 500);
    }
}
