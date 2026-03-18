'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CurrentShoppingCart';

// Atualizamos a interface para incluir o array de tipos
interface Tipo {
  id: string;
  nome: string;
  cor: string | null;
  slug: string;
}

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem?: string;
  slug: string;
  estoque: number;
  tipos?: Tipo[]; // Adicionamos os tipos aqui
}

export default function ProductCard({ produto }: { produto: Produto }) {
  const { addToCart } = useCart();
  const emEstoque = produto.estoque > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    addToCart(produto);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full flex flex-col">
      <Link href={`/produtos/${produto.slug}`} className="flex-grow">
        {/* Imagem do Produto */}
        {produto.imagem ? (
          <div className="relative h-48 w-full bg-gray-100 p-4">
            <Image
              src={produto.imagem}
              alt={produto.nome}
              fill
              className="object-contain hover:scale-110 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="h-48 w-full bg-gradient-to-br from-pink-200 to-pink-100 flex items-center justify-center">
            <span className="text-gray-400 text-sm">Sem imagem</span>
          </div>
        )}

        {/* Conteúdo */}
        <div className="p-4">
          {/* Renderização dos Tipos (Badges) */}
          <div className="flex gap-2 mb-2 flex-wrap">
            {produto.tipos?.map((tipo) => (
              <span
                key={tipo.id}
                style={{ backgroundColor: tipo.cor || '#A8A878' }} // Fallback para cor "Normal"
                className="text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-sm"
              >
                {tipo.nome}
              </span>
            ))}
          </div>

          <h3 className="font-bold text-lg text-gray-800 truncate capitalize">
            {produto.nome}
          </h3>

          <p className="text-gray-600 text-sm mt-1 line-clamp-2 min-h-[40px]">
            {produto.descricao}
          </p>

          {/* Preço e Estoque */}
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">
                R$ {produto.preco.toFixed(0)}
              </span>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
                emEstoque
                  ? 'bg-green-50 border-green-200 text-green-700'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}>
                {emEstoque ? `ESTOQUE: ${produto.estoque}` : 'ESGOTADO'}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Botão de Adicionar ao Carrinho */}
      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={!emEstoque}
          className={`w-full py-2 rounded-md font-semibold text-sm transition-all ${
            emEstoque
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}>
          {emEstoque ? 'ADICIONAR' : 'INDISPONÍVEL'}
        </button>
      </div>
    </div>
  );
}