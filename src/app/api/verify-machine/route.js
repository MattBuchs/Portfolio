import { findActiveLicense } from "@/lib/licenseLookup";
import { NextResponse } from "next/server";

// Headers CORS pour autoriser l'app Electron
const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
    return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(request) {
    try {
        const { licenseKey, email, machineId, timestamp } =
            await request.json();

        if (!licenseKey || !email || !machineId || !timestamp) {
            return NextResponse.json(
                { valid: false, error: "Paramètres manquants" },
                { status: 400, headers: corsHeaders }
            );
        }

        // Vérification de l'horodatage (5 minutes de tolérance)
        const currentTime = Date.now();
        const requestTime = new Date(timestamp).getTime();
        const timeDifference = Math.abs(currentTime - requestTime);

        if (timeDifference > 5 * 60 * 1000) {
            return NextResponse.json(
                { valid: false, error: "Requête expirée" },
                { status: 400, headers: corsHeaders }
            );
        }

        const { license: matchingLicense, reason } = await findActiveLicense(email, licenseKey);
        if (!matchingLicense) {
            return NextResponse.json(
                { error: reason === "email" ? "Aucune licence trouvée pour cet email" : "Clé de licence invalide pour cet email" },
                { status: 404, headers: corsHeaders }
            );
        }

        // Vérifie si le machineId est dans la liste des machineIds autorisés
        if (!matchingLicense.machineIds.includes(machineId)) {
            return NextResponse.json(
                { valid: false, error: "Machine non autorisée" },
                { status: 403, headers: corsHeaders }
            );
        }

        return NextResponse.json({ valid: true }, { headers: corsHeaders });
    } catch (error) {
        console.error("License validation error:", error);
        return NextResponse.json(
            { error: "Erreur lors de la validation" },
            { status: 500, headers: corsHeaders }
        );
    }
}
