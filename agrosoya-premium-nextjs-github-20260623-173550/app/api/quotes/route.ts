import { NextResponse } from "next/server";
import { estimateQuote, quoteSchema } from "@/lib/quote";
import { createSupabaseServerClient } from "@/lib/supabase";
import { buildQuoteMessage, buildWhatsappUrl } from "@/lib/whatsapp";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = quoteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos", issues: parsed.error.flatten() }, { status: 400 });
  }

  const estimate = estimateQuote(parsed.data);
  const message = buildQuoteMessage({
    contactName: parsed.data.contactName,
    clientType: parsed.data.clientType,
    productName: estimate.product.name,
    volumeTm: parsed.data.volumeTm,
    destination: parsed.data.destination,
    min: estimate.estimatedPriceMinUsd,
    max: estimate.estimatedPriceMaxUsd,
    leadTimeDays: estimate.estimatedLeadTimeDays
  });

  const supabase = createSupabaseServerClient();

  if (supabase) {
    await supabase.from("quote_requests").insert({
      client_type: parsed.data.clientType,
      company_name: parsed.data.companyName ?? null,
      contact_name: parsed.data.contactName,
      whatsapp: parsed.data.whatsapp,
      product_id: parsed.data.productId,
      volume_tm: parsed.data.volumeTm,
      destination: parsed.data.destination,
      estimated_price_min_usd: estimate.estimatedPriceMinUsd,
      estimated_price_max_usd: estimate.estimatedPriceMaxUsd,
      estimated_lead_time_days: estimate.estimatedLeadTimeDays,
      customer_message: message
    });
  }

  return NextResponse.json({
    estimate,
    whatsappUrl: buildWhatsappUrl(message)
  });
}
