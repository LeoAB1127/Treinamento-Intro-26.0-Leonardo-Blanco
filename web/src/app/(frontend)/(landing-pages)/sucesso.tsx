export default function SucessoPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-4xl font-bold text-green-600 mb-4">🎉 Compra Confirmada!</h1>
      <p className="text-gray-600 text-lg">Seu pedido já foi enviado para o banco de dados.</p>
      <link href="/" className="mt-8 bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600">
        Voltar para a Loja
      </link>
    </div>
  );
}