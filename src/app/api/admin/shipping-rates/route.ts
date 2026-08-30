import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { shippingRateSchema } from "@/lib/validations";

export async function GET() {
  const rates = await prisma.shippingRate.findMany({ orderBy: { state: "asc" } });
  return NextResponse.json({ rates });
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = shippingRateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const rate = await prisma.shippingRate.upsert({
    where: { state: parsed.data.state },
    update: { fee: parsed.data.fee },
    create: parsed.data,
  });

  return NextResponse.json({ rate });
}
