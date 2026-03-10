import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { loginSchema } from "@/lib/validations/usuario";
import { createToken } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1️⃣ Validar com Zod
    const validacao = loginSchema.safeParse(body);

    if (!validacao.success) {
      const firstIssue = validacao.error.issues?.[0];
      return ApiResponse.error(
        firstIssue?.message || "Dados inválidos",
        400
      );
    }

    const { email, password } = validacao.data;

    // 2️⃣ Buscar usuário
    const usuario = await prisma.user.findUnique({
      where: { email },
    });

    if (!usuario) {
      return ApiResponse.error("E-mail ou senha inválidos", 401);
    }

    // 3️⃣ Comparar senha hash
    const senhaCorreta = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!senhaCorreta) {
      return ApiResponse.error("E-mail ou senha inválidos", 401);
    }

    // 4️⃣ Criar JWT
    const token = await createToken({
      id: usuario.id,
      email: usuario.email,
      role: usuario.role,
    });

    // 5️⃣ Salvar cookie
    const cookieStore = await cookies();

    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 2, // 2 horas
      path: "/",
    });

    return ApiResponse.success({
      message: "Login realizado com sucesso",
    });

  } catch (error) {
    console.error("Erro no login:", error);
    return ApiResponse.error("Erro interno no servidor", 500);
  }
}
