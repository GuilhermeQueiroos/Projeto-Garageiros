import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { usuarioSchema } from "@/lib/validations/usuario";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validacao = usuarioSchema.safeParse(body);

    if (!validacao.success) {
      return ApiResponse.error(
        validacao.error.issues.map((e) => e.message).join(", "),
        400,
      );
    }

    const { email, password, name } = validacao.data;

    const usuarioExiste = await prisma.user.findUnique({
      where: { email },
    });

    if (usuarioExiste) {
      return ApiResponse.error("Este e-mail já está cadastrado", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const usuario = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: "USER",
      },
    });

    return ApiResponse.success({
      id: usuario.id,
      name: usuario.name,
      email: usuario.email,
    });
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return ApiResponse.error("Erro interno ao criar usuário", 500);
  }
}
