import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    const existe = await prisma.user.findUnique({
      where: { email },
    });

    if (existe) {
      return NextResponse.json(
        { error: "E-mail já cadastrado" },
        { status: 400 }
      );
    }

    const novoUsuario = await prisma.user.create({
      data: {
        email: email,
        password: password,
        name: name,
      },
    });

    return NextResponse.json(novoUsuario);
  } catch (error) {
    return NextResponse.json({ error: "Erro ao cadastrar" }, { status: 500 });
  }
}
