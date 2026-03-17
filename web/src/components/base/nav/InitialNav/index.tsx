'use client';

import Link from "next/link";
import NavbarLogo from "../NavbarLogo";
import { UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import CartButton from "@/components/ui/CartButton";

function LandingPagesNav() {
  // Use the session hook to get user data
  const { data: session, isPending } = authClient.useSession();

  // Determine if logged in based on session
  const isLogged = !!session?.user;

  // Extract user name (adjust based on your user schema)
  const userName = session?.user?.name || "Usuário";

  return (
    <nav className="w-full py-6 px-8 flex items-center justify-between">
      <div className="text-pink-500">
        <NavbarLogo isH2 />
      </div>

      <div className="flex items-center gap-4">
        {/* Cart Button */}
        <CartButton />

        <ul className="flex items-center gap-4 text-xl">
          {isLogged ? (
            <li className="ml-8">
              <Link href='/logout' className="button-md border-pink-200 text-pink-50 bg-pink-500 flex items-center gap-2">
                <UserRound />Olá, {userName} - Sair
              </Link>
            </li>
          ) : (
            <>
              <li className="ml-8">
                <Link href='/login' className="button-md">Entrar</Link>
              </li>
              <li>
                <Link href='/cadastro' className="button-md border-pink-200 text-pink-50 bg-pink-500">Cadastro</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default LandingPagesNav;