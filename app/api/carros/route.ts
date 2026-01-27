import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// BUSCAR CARROS
export async function GET() {
  try {
    const carros = await prisma.carro.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(carros);
  } catch (error) {
    console.error("Erro ao buscar carros:", error);
    return NextResponse.json(
      { error: "Erro ao buscar dados no banco" },
      { status: 500 }
    );
  }
}

// SALVAR NOVO CARRO
export async function POST(request: Request) {
  try {
    const data = await request.json();

    // 1. Validação de campos obrigatórios
    if (!data.marca || !data.modelo || !data.ano || !data.preco) {
      return NextResponse.json(
        { error: "Marca, modelo, ano e preço são obrigatórios" },
        { status: 400 }
      );
    }

    // 2. Tratamento seguro de números (Evita erro de NaN no Prisma)
    const anoVerificado = parseInt(String(data.ano));
    const precoVerificado = parseFloat(String(data.preco));
    const kmVerificado = data.km ? parseInt(String(data.km)) : 0;

    if (isNaN(anoVerificado) || isNaN(precoVerificado)) {
      return NextResponse.json(
        { error: "Ano e Preço devem ser valores numéricos válidos" },
        { status: 400 }
      );
    }

    // 3. Criação no Banco de Dados
    const novoCarro = await prisma.carro.create({
      data: {
        marca: data.marca,
        modelo: data.modelo,
        ano: anoVerificado,
        preco: precoVerificado,
        km: kmVerificado,
        cor: data.cor || null, // Se vier vazio, salva como null no SQLite
        fotoUrl: data.fotoUrl || null,
        status: data.status || "DISPONIVEL",
      },
    });

    return NextResponse.json(novoCarro, { status: 201 });
  } catch (error: any) {
    console.error("ERRO CRÍTICO NO POST:", error);

    // Se o erro for do Prisma por causa de dados mal formados
    return NextResponse.json(
      { error: "Falha ao salvar no banco. Verifique os dados enviados." },
      { status: 500 }
    );
  }
}
