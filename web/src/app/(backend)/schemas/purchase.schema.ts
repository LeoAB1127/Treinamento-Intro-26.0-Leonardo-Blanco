import { z } from 'zod';

export const createPurchaseSchema = z.object({
  // Removemos o .regex() e deixamos apenas .string()
  userId: z.string().min(1, "ID de usuário é obrigatório"),
  
  // No array de produtos, também aceitamos qualquer string
  productIds: z.array(z.string().min(1)).min(1, "Selecione ao menos um produto"),
});

export type CreatePurchaseInput = z.infer<typeof createPurchaseSchema>;
// Ajuda o TypeScript a entender o formato dos dados
