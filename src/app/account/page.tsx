import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProfileForm from "@/components/ProfileForm";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  const user = await prisma.user.findUnique({ where: { id: session!.user.id } });
  if (!user) return null;

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold">My Account</h1>
      <div className="mt-2 flex gap-4 text-sm">
        <Link href="/account" className="font-semibold text-accent">Profile</Link>
        <Link href="/account/orders" className="text-neutral-600 hover:text-accent">Orders</Link>
        <Link href="/account/addresses" className="text-neutral-600 hover:text-accent">Addresses</Link>
        <Link href="/account/wishlist" className="text-neutral-600 hover:text-accent">Wishlist</Link>
      </div>

      {!user.hasUsedFreeShipping && (
        <p className="mt-6 inline-block rounded bg-green-50 px-4 py-2 text-sm text-green-800">
          🎁 You still have free shipping available on your next order!
        </p>
      )}

      <div className="mt-6">
        <ProfileForm initial={{ firstName: user.firstName, lastName: user.lastName, phone: user.phone, email: user.email }} />
      </div>
    </div>
  );
}
