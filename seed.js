const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  // Criptografando a senha para segurança
  const hash = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "guilherme@imperador.com" },
    update: {},
    create: {
      email: "guilherme@imperador.com",
      name: "Guilherme Imperador",
      password: hash,
    },
  });

  console.log("-----------------------------------------");
  console.log("✅ USUÁRIO CRIADO COM SUCESSO!");
  console.log("E-MAIL: guilherme@imperador.com");
  console.log("SENHA: admin123");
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
