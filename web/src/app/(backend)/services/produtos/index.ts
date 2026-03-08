import prisma from '../db';

export async function getAllProdutos() {
  try {
    const produtos = await prisma.produto.findMany({
      where: {
        ativo: true
      },
      orderBy: {
        nome: 'asc'
      }
    })
    return produtos
  } catch (error) {
    throw new Error(String(error) || 'Falha ao buscar produtos')
  }
}

export async function getProdutoById(id: string) {
  try {
    const produto = await prisma.produto.findUnique({
      where: {
        id,
      }
    })
    return produto
  } catch (error) {
    throw new Error(String(error) || 'Falha ao buscar produto')
  }
}

export async function getProdutoBySlug(slug: string) {
  try {
    const produto = await prisma.produto.findUnique({
      where: {
        slug,
      }
    })
    return produto
  } catch (error) {
    throw new Error(String(error) || 'Falha ao buscar produto')
  }
}

export async function createProduto(data: { 
  nome: string; 
  descricao: string; 
  preco: number;
  estoque: number;
  imagem?: string;
  slug: string;
  ativo?: boolean;
}) {
  try {
    const produto = await prisma.produto.create({
      data: {
        nome: data.nome,
        descricao: data.descricao,
        preco: data.preco,
        estoque: data.estoque,
        imagem: data.imagem,
        slug: data.slug,
        ativo: data.ativo ?? true
      }
    })
    return produto
  } catch (error) {
    throw new Error(String(error) || 'Falha ao criar produto')
  }
}

export async function updateProduto(id: string, data: Partial<{
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  imagem?: string;
  ativo?: boolean;
}>) {
  try {
    const produto = await prisma.produto.update({
      where: { id },
      data
    })
    return produto
  } catch (error) {
    throw new Error(String(error) || 'Falha ao atualizar produto')
  }
}

export async function deleteProduto(id: string) {
  try {
    const produto = await prisma.produto.delete({
      where: { id }
    })
    return produto
  } catch (error) {
    throw new Error(String(error) || 'Falha ao deletar produto')
  }
}
