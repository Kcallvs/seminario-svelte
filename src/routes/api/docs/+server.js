import { json } from "@sveltejs/kit";
import { swaggerDocument } from "$lib/servidor/swagger.js";

export function GET() {
    return json(swaggerDocument);
}
