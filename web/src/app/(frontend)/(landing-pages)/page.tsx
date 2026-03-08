import LandingPagesNav from "@/components/base/nav/InitialNav";
import { headers } from "next/headers";
import { auth } from "@/auth";
import ProductCard from "@/components/ui/ProductCard";
import { getAllProdutos } from "@/app/(backend)/services/produtos";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers()
  });
  
  const isLogged = !!session?.user;

  let produtos = [];
  try {
    produtos = await getAllProdutos();
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <LandingPagesNav />
      
      {/* Introdução da Loja */}
      <section className="w-full py-8 px-8 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-center">
        <h1 className="font-bold text-3xl mb-4">Bem-vindo à Nossa Loja</h1>
        <p className="text-lg opacity-90">Escolha o Pokémon que melhor combina com você!</p>
      </section>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        {/* Produtos */}
        <section>
          <h2 className="font-bold text-4xl text-center mb-2 text-gray-800">Nossos Pokémon</h2>
          <p className="text-center text-gray-600 mb-12">Confira nosso catálogo abaixo</p>

          {produtos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {produtos.map((produto: any) => (
                <ProductCard key={produto.id} produto={produto} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">Nenhum produto disponível no momento.</p>
              <p className="text-gray-500 text-sm mt-2">Volte em breve para conferir nossas novidades!</p>
            </div>
          )}
        </section>

        {/* Cadastro */}
        {!isLogged && (
          <section className="mt-20 bg-pink-50 rounded-lg p-12 text-center">
            <h3 className="font-bold text-3xl text-gray-800 mb-4">Pronto para começar?</h3>
            <p className="text-gray-600 mb-8 text-lg">Faça seu cadastro e aproveite todas as nossas ofertas!</p>
            <div className="flex gap-4 justify-center">
              <a href="/login" className="bg-pink-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-pink-600 transition-colors">
                Entrar
              </a>
              <a href="/cadastro" className="border-2 border-pink-500 text-pink-500 px-8 py-3 rounded-md font-semibold hover:bg-pink-50 transition-colors">
                Cadastrar
              </a>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}