import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("imperador2026", 10);

  // O upsert garante que se o utilizador já existir, ele não dá erro
  const admin = await prisma.user.upsert({
    where: { email: "guilherme@imperador.com" }, // O teu e-mail
    update: {},
    create: {
      email: "guilherme@imperador.com",
      name: "Guilherme Admin",
      password: adminPassword,
      role: "ADMIN", // Aqui definimos o nível de acesso
    },
  });

  console.log("-----------------------------------------");
  console.log("🚀 IMPERADOR MOTORS - SEED COMPLETO");
  console.log(`✅ Utilizador Admin: ${admin.email}`);
  console.log("-----------------------------------------");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
