import { NextResponse } from "next/server";
import { createPurchaseSchema } from "../../schemas/purchase.schema";
import { createPurchase } from "../../services/compras/compras.service";

export async function POST(request: Request) {
  try {
    // 1. Pega o corpo da requisição
    const body = await request.json();

    // 2. Valida com o Zod
    const validatedData = createPurchaseSchema.parse(body);

    // 3. Chama o service que você acabou de salvar
    const purchase = await createPurchase(validatedData);

    // 4. Retorna o sucesso
    return NextResponse.json(purchase, { status: 201 });

  } catch (error: unknown) {
    // Tratamento de erro de validação do Zod
    if (error instanceof Error &&  error.name === "ZodError") {
      console.log("ERRO DE VALIDAÇÃO DO ZOD:", JSON.stringify(error.errors, null, 2));
      return NextResponse.json({ message: "Dados inválidos", errors: error.errors }, { status: 400 });
    }

    console.error("Erro na rota de compras:", error);
    return NextResponse.json({ message: "Erro interno no servidor" }, { status: 500 });
  }
}