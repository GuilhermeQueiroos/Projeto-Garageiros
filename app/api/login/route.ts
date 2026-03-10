import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { createToken } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return ApiResponse.error("E-mail e senha são obrigatórios", 400);
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return ApiResponse.error("E-mail ou senha inválidos", 401);
    }

    const senhaCorreta = await bcrypt.compare(password, user.password);

    if (!senhaCorreta) {
      return ApiResponse.error("E-mail ou senha inválidos", 401);
    }

    const token = await createToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const cookieStore = await cookies();

    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return ApiResponse.success({
      message: "Login realizado com sucesso",
    });
  } catch (error) {
    console.error(error);
    return ApiResponse.error("Erro interno", 500);
  }
}
