import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateSchema = z.object({ isActive: z.boolean() });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const discount = await prisma.discountCode.update({
    where: { id: params.id },
    data: parsed.data,
  });
  return NextResponse.json({ discount });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await prisma.discountCode.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
