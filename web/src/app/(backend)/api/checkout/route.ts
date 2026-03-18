import { NextResponse } from "next/server";
import { prisma } from "../../services/db";

export async function POST(request: Request) {
  try {
    // 1. Pegamos os dados que o front-end enviou (apenas IDs e quantidades)
    const corpo = await request.json();
    const { usuarioId, itens } = corpo;

    if (!usuarioId || !itens || itens.length === 0) {
      return NextResponse.json({ error: "Dados insuficientes" }, { status: 400 });
    }

    // 2. Buscamos os preços reais no banco e calculamos o total no Back-end
    let totalCalculado = 0;
    const itensProcessados = await Promise.all(
      itens.map(async (item: { id: string; quantidade: number }) => {
        const produtoDb = await prisma.produto.findUnique({
          where: { id: item.id },
        });

        if (!produtoDb) {
          throw new Error(`Produto ${item.id} não encontrado no sistema`);
        }

        // Soma ao total usando o preço oficial do banco de dados
        totalCalculado += produtoDb.preco * item.quantidade;

        return {
          produtoId: item.id,
          nome: produtoDb.nome,
          quantidade: item.quantidade,
          precoUnitario: produtoDb.preco,
        };
      })
    );

    // 3. Criamos a compra no MongoDB
    const novaCompra = await prisma.compra.create({
      data: {
        usuarioId: usuarioId,
        totalCompra: totalCalculado,
        status: "pago",
        // Usamos a lista processada com os preços reais do banco
        itens: itensProcessados,
      },
    });

    // 4. Atualizamos o estoque dos produtos
    for (const item of itens) {
      await prisma.produto.update({
        where: { id: item.id },
        data: {
          estoque: {
            decrement: item.quantidade,
          },
        },
      });
    }

    // 5. Retornamos a compra criada para o front-end
    return NextResponse.json(novaCompra, { status: 201 });

  } catch (erro: unknown) {
    console.error("Erro no checkout:", (erro as Error).message);
    return NextResponse.json(
      { error: (erro as Error).message || "Erro ao processar a compra" },
      { status: 500 }
    );
  }
}