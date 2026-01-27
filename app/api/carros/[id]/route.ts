import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// EXCLUIR VEÍCULO
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id);

    // Validação básica do ID
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    await prisma.carro.delete({
      where: { id: id },
    });

    return NextResponse.json({ ok: true, message: "Removido com sucesso" });
  } catch (error) {
    console.error("Erro ao deletar:", error);
    return NextResponse.json(
      { error: "Erro ao excluir o veículo do banco de dados" },
      { status: 500 }
    );
  }
}

// ATUALIZAR STATUS OU DADOS
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id);
    const body = await req.json();

    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    // O Prisma atualiza apenas os campos que você enviar no body
    const carro = await prisma.carro.update({
      where: { id: id },
      data: body,
    });

    return NextResponse.json(carro);
  } catch (error) {
    console.error("Erro ao atualizar:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar os dados no banco" },
      { status: 500 }
    );
  }
}
