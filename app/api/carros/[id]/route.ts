import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { Prisma } from "@prisma/client";

// ======================================================
// DELETE - EXCLUIR VEÍCULO
// ======================================================
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const id = Number(params.id);

    if (isNaN(id)) {
      return ApiResponse.error("ID inválido", 400);
    }

    const carro = await prisma.carro.findUnique({
      where: { id },
    });

    if (!carro) {
      return ApiResponse.error("Veículo não encontrado", 404);
    }

    await prisma.carro.delete({
      where: { id },
    });

    return ApiResponse.success(
      { id },
      { message: "Veículo removido com sucesso" },
    );
  } catch (error) {
    console.error("Erro ao deletar:", error);
    return ApiResponse.error("Erro ao excluir o veículo", 500);
  }
}

// ======================================================
// PATCH - ATUALIZAÇÃO PARCIAL
// ======================================================
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const id = Number(params.id);

    if (isNaN(id)) {
      return ApiResponse.error("ID inválido", 400);
    }

    const body = await req.json();

    const carroExistente = await prisma.carro.findUnique({
      where: { id },
    });

    if (!carroExistente) {
      return ApiResponse.error("Veículo não encontrado", 404);
    }

    const dados: any = {};

    if (body.marca !== undefined) dados.marca = String(body.marca);

    if (body.modelo !== undefined) dados.modelo = String(body.modelo);

    if (body.ano !== undefined) dados.ano = Number(body.ano);

    if (body.km !== undefined) dados.km = Number(body.km);

    if (body.cor !== undefined) dados.cor = String(body.cor);

    if (body.status !== undefined) dados.status = String(body.status);

    if (body.preco !== undefined) dados.preco = new Prisma.Decimal(body.preco);

    const carroAtualizado = await prisma.carro.update({
      where: { id },
      data: dados,
    });

    return ApiResponse.success({
      ...carroAtualizado,
      preco: Number(carroAtualizado.preco),
    });
  } catch (error) {
    console.error("Erro ao atualizar:", error);
    return ApiResponse.error("Erro ao atualizar veículo", 500);
  }
}
