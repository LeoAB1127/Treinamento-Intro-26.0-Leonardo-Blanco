'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CurrentShoppingCart';

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem?: string;
  slug: string;
  estoque: number;
}

export default function ProductCard({ produto }: { produto: Produto }) {
  const { addToCart } = useCart();
  const emEstoque = produto.estoque > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation to product page
    e.stopPropagation(); // Prevent event bubbling
    addToCart(produto);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full">
      <Link href={`/produtos/${produto.slug}`}>
        {/* Imagem do Produto */}
        {produto.imagem ? (
          <div className="relative h-40 w-full bg-gray-200">
            <Image
              src={produto.imagem}
              alt={produto.nome}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="h-40 w-full bg-gradient-to-br from-pink-200 to-pink-100 flex items-center justify-center">
            <span className="text-gray-400 text-sm">Sem imagem</span>
          </div>
        )}

        {/* Conteúdo */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 truncate">
            {produto.nome}
          </h3>

          <p className="text-gray-600 text-sm mt-2 line-clamp-2">
            {produto.descricao}
          </p>

          {/* Preço e Estoque */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-2xl font-bold text-pink-500">
              R$ {produto.preco.toFixed(0)}
            </span>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              emEstoque
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {emEstoque ? `${produto.estoque} em estoque` : 'Fora de estoque'}
            </span>
          </div>
        </div>
      </Link>

      {/* Botão de Adicionar ao Carrinho */}
      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={!emEstoque}
          className={`w-full py-2 rounded-md font-semibold transition-colors ${
            emEstoque
              ? 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}>
          {emEstoque ? 'Adicionar ao Carrinho' : 'Indisponível'}
        </button>
      </div>
    </div>
  );
}
