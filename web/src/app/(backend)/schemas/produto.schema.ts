import z from "zod";
import { slugSchema, nameSchema } from "./base.schema";

export const createProdutoSchema = z.object({
  nome: nameSchema,
  
  descricao: z
    .string({
      error: (issue) => issue.input === undefined
        ? "Descrição é obrigatória"
        : "Descrição deve ser um texto"
    })
    .min(1, "Descrição não pode estar vazia")
    .max(1000, "Descrição não pode ter mais de 1000 caracteres")
    .trim(),
  
  preco: z
    .number({
      error: (issue) => issue.input === undefined
        ? "Preço é obrigatório"
        : "Preço deve ser um número"
    })
    .positive("Preço deve ser maior que 0"),

  estoque: z
    .number({
      error: (issue) => issue.input === undefined
        ? "Estoque é obrigatório"
        : "Estoque deve ser um número"
    })
    .int("Estoque deve ser um número inteiro")
    .nonnegative("Estoque não pode ser negativo")
    .default(0),

  imagem: z
    .string()
    .url("Imagem deve ser uma URL válida")
    .optional()
    .or(z.literal("")),

  slug: slugSchema,

  ativo: z
    .boolean()
    .default(true)
});

export const patchProdutoSchema = createProdutoSchema
  .partial()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: "Pelo menos um campo precisa ser fornecido para atualização",
  });
