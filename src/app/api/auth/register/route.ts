import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/lib/validations";
import { sendMail, verificationEmailBody } from "@/lib/mailer";
import { site } from "@/lib/site";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { firstName, lastName, email, phone, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = randomBytes(32).toString("hex");

  await prisma.user.create({
    data: {
      firstName,
      lastName,
      email: normalizedEmail,
      phone,
      password: hashedPassword,
      verificationToken,
    },
  });

  const link = `${site.url}/verify-email?token=${verificationToken}`;
  await sendMail(normalizedEmail, "Verify your Tumbler Stores account", verificationEmailBody(link));

  return NextResponse.json({ ok: true });
}
