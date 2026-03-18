import LandingPagesNav from "@/components/base/nav/InitialNav";
import { headers } from "next/headers";
import { auth } from "@/auth";
import ProductList from "./ProductList";
import { getAllProdutos } from "@/app/(backend)/services/produtos";
import FilterMenu from "@/components/ui/FilterMenu";
import { prisma } from "@/app/(backend)/services/db";

export default async function Home({ 
  searchParams 
}: { 
  searchParams: Promise<{ tipo?: string }> 
}) {
  // 1. Resolvemos os parâmetros da URL (apenas uma vez)
  const { tipo } = await searchParams; 

  // 2. Pegamos a sessão do usuário
  const session = await auth.api.getSession({
    headers: await headers()
  });
  const isLogged = !!session?.user;

  // 3. Buscamos os tipos para o menu (ordenados)
  const tiposDoBanco = await prisma.tipo.findMany({
    orderBy: { nome: 'asc' }
  });

  // 4. Buscamos os produtos (filtrados ou não)
  let produtos = [];
  try {
    produtos = await getAllProdutos(tipo); 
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

      <main className="max-w-7xl mx-auto px-8 py-16">
        <section>
          <h2 className="font-bold text-4xl text-center mb-2 text-gray-800">Nossos Pokémon</h2>
          <p className="text-center text-gray-600 mb-12">Confira nosso catálogo abaixo</p>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <div className="w-full md:w-1/2">
               {/* Espaço para a futura barra de pesquisa */}
               <div className="h-10"></div> 
            </div>

            <div className="w-full md:w-auto">
              <FilterMenu tipos={tiposDoBanco} />
            </div>
          </div>

          {/* Exibição dos Produtos */}
          {produtos.length > 0 ? (
            <ProductList produtos={produtos} />
          ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow-sm border border-dashed border-gray-300">
              <p className="text-gray-600 text-lg">Nenhum Pokémon desse tipo encontrado.</p>
              <link href="/" className="text-pink-500 hover:underline mt-2 inline-block">Ver todos os produtos</link>
            </div>
          )}
        </section>

        {/* Banner de Cadastro para não logados */}
        {!isLogged && (
          <section className="mt-20 bg-pink-50 rounded-lg p-12 text-center border border-pink-100">
            <h3 className="font-bold text-3xl text-gray-800 mb-4">Pronto para começar?</h3>
            <p className="text-gray-600 mb-8 text-lg">Faça seu cadastro e aproveite todas as nossas ofertas!</p>
            <div className="flex gap-4 justify-center">
              <link href="/login" className="bg-pink-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-pink-600 transition-colors shadow-md">
                Entrar
              </link>
              <link href="/cadastro" className="border-2 border-pink-500 text-pink-500 px-8 py-3 rounded-md font-semibold hover:bg-pink-50 transition-colors">
                Cadastrar
              </link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}