import Link from "next/link";
import PokeBall from '@/components/svgs/pokeball-pokemon.svg'

function NavbarLogo({ isH2 }: { isH2?: boolean }) {
  return ( 
    <Link className="flex items-center gap-2" href="/">
      <PokeBall className="w-10 h-10" />
      {isH2 ? 
        <h2 className="font-bold text-3xl">PokeLoja</h2>
        :
        <h1 className="font-bold text-3xl">PokeLoja</h1>
      }
    </Link>
   );
}

export default NavbarLogo;