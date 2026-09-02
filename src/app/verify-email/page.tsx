import Link from "next/link";
import { prisma } from "@/lib/prisma";
import BrandHero from "@/components/BrandHero";

export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({ searchParams }: { searchParams: { token?: string } }) {
  const { token } = searchParams;

  if (!token) {
    return (
      <BrandHero className="min-h-[70vh] py-16">
        <div className="mx-auto max-w-md rounded-2xl bg-black/50 p-8 text-center backdrop-blur-sm">
          <h1 className="text-2xl font-bold text-white">Missing verification token</h1>
          <p className="mt-2 text-neutral-200">Please use the link from your verification email.</p>
        </div>
      </BrandHero>
    );
  }

  const user = await prisma.user.findUnique({ where: { verificationToken: token } });

  if (!user) {
    return (
      <BrandHero className="min-h-[70vh] py-16">
        <div className="mx-auto max-w-md rounded-2xl bg-black/50 p-8 text-center backdrop-blur-sm">
          <h1 className="text-2xl font-bold text-white">Invalid or already used link</h1>
          <p className="mt-2 text-neutral-200">This verification link is invalid or has already been used.</p>
          <Link href="/login" className="btn mt-6 inline-flex bg-accent text-white hover:bg-accent/90">Go to Login</Link>
        </div>
      </BrandHero>
    );
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: true, verificationToken: null },
  });

  return (
    <BrandHero className="min-h-[70vh] py-16">
      <div className="mx-auto max-w-md rounded-2xl bg-black/50 p-8 text-center backdrop-blur-sm">
        <h1 className="text-2xl font-bold text-white">Email Verified ✓</h1>
        <p className="mt-2 text-neutral-200">Your account is now active. You can log in and start shopping.</p>
        <Link href="/login" className="btn mt-6 inline-flex bg-accent text-white hover:bg-accent/90">Go to Login</Link>
      </div>
    </BrandHero>
  );
}
