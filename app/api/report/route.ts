import { NextRequest } from "next/server";
import { printAgeDistribution } from "@/db/queries/users";

// get age distribution for the uploaded data.
export async function GET(req: NextRequest) {
    const result = await printAgeDistribution()
    return new Response(JSON.stringify({'User Age Distribution':result}), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}