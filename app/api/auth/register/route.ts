import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { usuarioSchema } from "@/lib/validations/usuario";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1️⃣ Validação com Zod
    const validacao = usuarioSchema.safeParse(body);

    if (!validacao.success) {
      const firstIssue = validacao.error.issues?.[0];
      return ApiResponse.error(firstIssue?.message || "Dados inválidos", 400);
    }

    const { email, password, name } = validacao.data;

    // 2️⃣ Verificar se já existe
    const existe = await prisma.user.findUnique({
      where: { email },
    });

    if (existe) {
      return ApiResponse.error("Este e-mail já está cadastrado", 400);
    }

    // 3️⃣ Criptografar senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Criar usuário
    const novoUsuario = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: "USER",
      },
    });

    return ApiResponse.success({
      id: novoUsuario.id,
      email: novoUsuario.email,
      name: novoUsuario.name,
    });
  } catch (error) {
    console.error("Erro no registro:", error);
    return ApiResponse.error("Erro ao criar conta", 500);
  }
}
