import { NextResponse } from "next/server";
import { traceabilityLots } from "@/lib/data";

export async function GET(_: Request, { params }: { params: { code: string } }) {
  const lot = traceabilityLots.find((item) => item.code.toLowerCase() === params.code.toLowerCase());

  if (!lot) {
    return NextResponse.json({ error: "Lote no encontrado" }, { status: 404 });
  }

  return NextResponse.json(lot);
}
