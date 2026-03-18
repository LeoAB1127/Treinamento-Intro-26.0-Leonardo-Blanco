'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, Filter, X } from 'lucide-react';

interface Tipo {
  id: string;
  nome: string;
  cor: string | null;
  slug: string;
}

export default function FilterMenu({ tipos }: { tipos: Tipo[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // MANTENHA APENAS ESTA LINHA ABAIXO. Delete qualquer outra que repita "isOpen"
  const [isOpen, setIsOpen] = useState(false);

  // Pega o tipo atual da URL para mostrar no botão
  const currentType = searchParams.get('tipo');

  const handleSelectType = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tipo', slug);
    router.push(`?${params.toString()}`);
    setIsOpen(false);
  };

  const clearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('tipo');
    router.push(params.toString() ? `?${params.toString()}` : '/');
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-all font-semibold text-gray-700"
      >
        <Filter size={18} className="text-pink-500" />
        <span className="capitalize">
          {currentType ? currentType : 'Filtrar por Tipo'}
        </span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 z-20 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 p-2">
            <div className="grid grid-cols-1 gap-1">
              {tipos.map((tipo) => (
                <button
                  key={tipo.id}
                  onClick={() => handleSelectType(tipo.slug)}
                  className={`flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg transition-colors ${
                    currentType === tipo.slug ? 'bg-pink-50 text-pink-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: tipo.cor || '#ccc' }}
                  />
                  <span className="capitalize">{tipo.nome}</span>
                </button>
              ))}
              
              {currentType && (
                <button
                  onClick={clearFilter}
                  className="mt-2 flex items-center justify-center gap-1 w-full px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg border border-dashed border-red-200"
                >
                  <X size={14} /> Limpar Filtro
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}