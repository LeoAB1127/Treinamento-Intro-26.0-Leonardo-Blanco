import { NextRequest, NextResponse } from 'next/server'
import { createProduto, getAllProdutos } from '@/app/(backend)/services/produtos'
import { createProdutoSchema } from '@/backend/schemas';

export async function GET() {
  try {
    const produtos = await getAllProdutos()
    return NextResponse.json(produtos, { status: 200 })
  } catch (error) {
    console.error('Erro ao buscar produtos:', error)
    return NextResponse.json(
      { error: 'Falha ao buscar produtos' },
      { status: 500 }
    )
  }
}

export async function POST (request: NextRequest) {
  try {
    const body = await request.json()

    const validationResult = createProdutoSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: validationResult.error.issues },
        { status: 400 }
      )
    }

    const validatedData = validationResult.data
    const produto = await createProduto(validatedData)

    return NextResponse.json(produto, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar produto:', error)
    return NextResponse.json(
      { error: 'Falha ao criar produto' },
      { status: 500 }
    )
  }
}
