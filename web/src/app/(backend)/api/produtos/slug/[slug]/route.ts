import { NextRequest, NextResponse } from 'next/server'
import { getProdutoBySlug } from '@/app/(backend)/services/produtos'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json(
        { error: 'Slug do produto é obrigatório' },
        { status: 400 }
      )
    }

    const produto = await getProdutoBySlug(slug)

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
