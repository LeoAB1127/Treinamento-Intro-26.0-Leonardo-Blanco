'use client';

import { useState } from 'react';
import { useCart } from './CurrentShoppingCart';
import { useRouter } from 'next/navigation';

export default function CartButton() {
  const { items, getTotalItems, getTotalPrice, updateQuantity, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isCarregando, setIsCarregando] = useState(false);
  const router = useRouter();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleFinalizarCompra = async () => {
    if (items.length === 0) return;
    
    setIsCarregando(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuarioId: "NvTFED5hkWta1lxDyOaE0DJiHjNQdQrd", // ID fixo de teste
          itens: items.map(item => ({
            id: item.id,
            quantidade: item.quantity
          }))
        })
      });

      if (response.ok) {
        alert("🎉 Compra realizada com sucesso!");
        clearCart();
        setIsOpen(false);
        // router.push('/sucesso'); // Descomente para redirecionar para uma página de sucesso
      } else {
        alert("Erro ao processar a compra.");
      }
    } catch (error) {
      alert("Erro de conexão com o servidor.");
    } finally {
      setIsCarregando(false);
    }
  };

  return (
    <div className="relative">
      {/* Botão do Ícone do Carrinho */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13l1.1-5m8.9 5L17 18m0 0h2m-2 0h-2" />
        </svg>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Menu Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Carrinho</h3>

            {items.length === 0 ? (
              <p className="text-gray-500 text-center py-4">Seu carrinho está vazio</p>
            ) : (
              <>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 text-sm">{item.nome}</h4>
                        
                        {/* BOTÕES DE QUANTIDADE */}
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                          >
                            –
                          </button>
                          <span className="text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <span className="font-semibold text-gray-800 text-sm">
                        R$ {(item.preco * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-800">Total:</span>
                    <span className="font-bold text-lg text-pink-500">
                      R$ {totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Botão de Finalizar Compra */}
                <button 
                  onClick={handleFinalizarCompra}
                  disabled={isCarregando}
                  className="w-full mt-4 bg-pink-500 text-white py-2 rounded-md font-semibold hover:bg-pink-600 transition-colors disabled:bg-gray-400"
                >
                  {isCarregando ? "Processando..." : "Finalizar Compra"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Overlay para fechar */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
}