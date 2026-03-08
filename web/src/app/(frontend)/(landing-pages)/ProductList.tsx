'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ui/ProductCard';

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem?: string;
  slug: string;
  estoque: number;
}

export default function ProductList({ produtos }: { produtos: Produto[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return produtos;
    const lower = query.toLowerCase();
    return produtos.filter(p =>
      p.nome.toLowerCase().includes(lower) ||
      p.descricao.toLowerCase().includes(lower)
    );
  }, [produtos, query]);

  return (
    <>
      <div className="mb-8">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Encontrar seu pokemon ideal..."
          className="w-full max-w-md px-4 py-2 border rounded focus:outline-none"
        />
      </div>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">Nenhum produto encontrado.</p>
        </div>
      )}
    </>
  );
}