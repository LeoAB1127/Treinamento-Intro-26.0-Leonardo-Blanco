import { NextRequest, NextResponse } from 'next/server'
import { getProdutoById, updateProduto, deleteProduto } from '@/app/(backend)/services/produtos'
import { patchProdutoSchema } from '@/backend/schemas';
import { blockForbiddenRequests, returnInvalidDataErrors, validBody } from '@/utils';
import type { AllowedRoutes } from '@/types';
import { toErrorMessage } from '@/utils/api/toErrorMessage';

const allowedRoles: AllowedRoutes = {
  PATCH: ["SUPER_ADMIN", "ADMIN"],
  DELETE: ["SUPER_ADMIN", "ADMIN"]
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: 'ID do produto é obrigatório' },
        { status: 400 }
      )
    }

    const produto = await getProdutoById(id)

    if (!produto) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(produto, { status: 200 })
  } catch (error) {
    console.error('Erro ao buscar produto:', error)
    return NextResponse.json(
      { error: 'Falha ao buscar produto' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const forbidden = await blockForbiddenRequests(request, allowedRoles.PATCH);

    if (forbidden) {
      return forbidden;
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID do produto é obrigatório' },
        { status: 400 }
      )
    }

    const body = await validBody(request);

    const validationResult = patchProdutoSchema.safeParse(body)
    
    if (!validationResult.success) {
      return returnInvalidDataErrors(validationResult.error);
    }

    const validatedData = validationResult.data

    const produto = await updateProduto(id, validatedData)

    return NextResponse.json(produto, { status: 200 })
  } catch (error) {
    if (error instanceof NextResponse) {
      return error;
    }
    console.error('Erro ao atualizar produto:', error)
    const message = toErrorMessage(error)
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const forbidden = await blockForbiddenRequests(request, allowedRoles.DELETE);

    if (forbidden) {
      return forbidden;
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID do produto é obrigatório' },
        { status: 400 }
      )
    }

    await deleteProduto(id)

    return NextResponse.json(
      { message: 'Produto deletado com sucesso' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof NextResponse) {
      return error;
    }
    console.error('Erro ao deletar produto:', error)
    const message = toErrorMessage(error)
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
