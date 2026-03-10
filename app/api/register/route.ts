import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password || !name) {
      return ApiResponse.error("Todos os campos são obrigatórios", 400);
    }

    const existe = await prisma.user.findUnique({
      where: { email },
    });

    if (existe) {
      return ApiResponse.error("E-mail já cadastrado", 400);
    }

    // 🔐 Criptografar senha corretamente
    const hashedPassword = await bcrypt.hash(password, 10);

    const novoUsuario = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: "USER",
      },
    });

    // ❗ Nunca retornar senha
    return ApiResponse.success({
      id: novoUsuario.id,
      email: novoUsuario.email,
      name: novoUsuario.name,
    });
  } catch (error) {
    console.error(error);
    return ApiResponse.error("Erro ao cadastrar", 500);
  }
}
