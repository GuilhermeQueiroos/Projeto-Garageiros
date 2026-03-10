import { prisma } from "@/lib/prisma";
import { ApiResponse } from "@/lib/api-response";
import { carroSchema } from "@/lib/validations/carro";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

// =============================
// ✅ GET - LISTAR CARROS
// =============================
export async function GET() {
  try {
    const carros = await prisma.carro.findMany({
      include: {
        fotos: true,
      },
      orderBy: {
        id: "desc", // 🔥 mais seguro que createdAt (caso não exista no schema)
      },
    });

    return ApiResponse.success(carros ?? []);
  } catch (error) {
    console.error("Erro ao buscar carros:", error);
    return ApiResponse.error("Erro ao buscar veículos.", 500);
  }
}

// =============================
// ✅ POST - CADASTRAR CARRO
// =============================
export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const dadosParaValidar = {
      marca: String(formData.get("marca") ?? ""),
      modelo: String(formData.get("modelo") ?? ""),
      ano: formData.get("ano") ? Number(formData.get("ano")) : null,
      preco: formData.get("preco") ? Number(formData.get("preco")) : null,
      km: formData.get("km") ? Number(formData.get("km")) : null,
      cor: String(formData.get("cor") ?? ""),
      status: "DISPONIVEL",
    };

    const validacao = carroSchema.safeParse(dadosParaValidar);

    if (!validacao.success) {
      return ApiResponse.error(validacao.error.issues[0].message);
    }

    // 🔥 Cria o carro
    const carro = await prisma.carro.create({
      data: validacao.data,
    });

    // 📂 Upload das fotos
    const uploadDir = join(process.cwd(), "public/uploads");
    await mkdir(uploadDir, { recursive: true });

    const fotos = formData.getAll("fotos") as File[];

    if (fotos.length > 0) {
      for (const foto of fotos) {
        if (foto && foto.size > 0) {
          const bytes = await foto.arrayBuffer();
          const buffer = Buffer.from(bytes);

          const nomeArquivo = `${Date.now()}-${foto.name.replace(/\s+/g, "-")}`;
          const caminho = join(uploadDir, nomeArquivo);

          await writeFile(caminho, buffer);

          await prisma.foto.create({
            data: {
              url: `/uploads/${nomeArquivo}`,
              carroId: carro.id,
            },
          });
        }
      }
    }

    return ApiResponse.success(carro);
  } catch (error) {
    console.error("Erro no cadastro:", error);
    return ApiResponse.error("Erro interno ao salvar veículo.", 500);
  }
}
