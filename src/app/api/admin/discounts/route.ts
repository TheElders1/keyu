import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { discountCodeSchema } from "@/lib/validations";

export async function GET() {
  const discounts = await prisma.discountCode.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ discounts });
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = discountCodeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const code = parsed.data.code.trim().toUpperCase();
  const existing = await prisma.discountCode.findUnique({ where: { code } });
  if (existing) {
    return NextResponse.json({ error: "A discount code with this name already exists." }, { status: 409 });
  }

  const discount = await prisma.discountCode.create({
    data: {
      ...parsed.data,
      code,
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
    },
  });

  return NextResponse.json({ discount });
}
