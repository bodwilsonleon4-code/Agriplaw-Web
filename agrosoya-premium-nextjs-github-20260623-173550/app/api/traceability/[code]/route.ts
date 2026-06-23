import { NextResponse } from "next/server";
import { traceabilityLots } from "@/lib/data";

type RouteContext = {
  params: Promise<{
    code: string;
  }>;
};

export async function GET(_: Request, context: RouteContext) {
  const { code } = await context.params;

  const lot = traceabilityLots.find(
    (item) => item.code.toLowerCase() === code.toLowerCase(),
  );

  if (!lot) {
    return NextResponse.json({ error: "Lote no encontrado" }, { status: 404 });
  }

  return NextResponse.json(lot);
}
