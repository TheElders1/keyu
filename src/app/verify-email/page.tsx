import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({ searchParams }: { searchParams: { token?: string } }) {
  const { token } = searchParams;

  if (!token) {
    return (
      <div className="container-page max-w-md py-16 text-center">
        <h1 className="text-2xl font-bold">Missing verification token</h1>
        <p className="mt-2 text-neutral-600">Please use the link from your verification email.</p>
      </div>
    );
  }

  const user = await prisma.user.findUnique({ where: { verificationToken: token } });

  if (!user) {
    return (
      <div className="container-page max-w-md py-16 text-center">
        <h1 className="text-2xl font-bold">Invalid or already used link</h1>
        <p className="mt-2 text-neutral-600">This verification link is invalid or has already been used.</p>
        <Link href="/login" className="btn-primary mt-6 inline-flex">Go to Login</Link>
      </div>
    );
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: true, verificationToken: null },
  });

  return (
    <div className="container-page max-w-md py-16 text-center">
      <h1 className="text-2xl font-bold text-green-700">Email Verified ✓</h1>
      <p className="mt-2 text-neutral-600">Your account is now active. You can log in and start shopping.</p>
      <Link href="/login" className="btn-primary mt-6 inline-flex">Go to Login</Link>
    </div>
  );
}
