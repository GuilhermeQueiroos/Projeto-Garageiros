import { z } from "zod";

// Este esquema define exatamente o que um Carro precisa ter para ser aceito
export const carroSchema = z.object({
  marca: z.string().min(2, "A marca deve ter pelo menos 2 caracteres"),
  modelo: z.string().min(1, "O modelo é obrigatório"),
  // z.coerce.number() transforma o texto que vem do formulário em número automaticamente
  ano: z.coerce
    .number()
    .min(1900, "Ano inválido")
    .max(new Date().getFullYear() + 1, "Ano não pode ser no futuro"),
  preco: z.coerce.number().positive("O preço deve ser maior que zero"),
  km: z.coerce.number().nonnegative("Quilometragem não pode ser negativa").default(0),
  cor: z.string().optional(),
  status: z.enum(["DISPONIVEL", "VENDIDO", "RESERVADO"]).default("DISPONIVEL"),
});

// Isso ajuda o TypeScript a entender o formato do nosso Carro
export type CarroInput = z.infer<typeof carroSchema>;