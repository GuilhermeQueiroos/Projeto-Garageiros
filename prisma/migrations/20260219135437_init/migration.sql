/*
  Warnings:

  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `updatedAt` to the `Carro` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Carro" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "preco" DECIMAL NOT NULL,
    "km" INTEGER NOT NULL DEFAULT 0,
    "cor" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DISPONIVEL',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Carro" ("ano", "cor", "createdAt", "id", "km", "marca", "modelo", "preco", "status") SELECT "ano", "cor", "createdAt", "id", coalesce("km", 0) AS "km", "marca", "modelo", "preco", "status" FROM "Carro";
DROP TABLE "Carro";
ALTER TABLE "new_Carro" RENAME TO "Carro";
CREATE INDEX "Carro_marca_idx" ON "Carro"("marca");
CREATE INDEX "Carro_status_idx" ON "Carro"("status");
CREATE INDEX "Carro_ano_idx" ON "Carro"("ano");
CREATE TABLE "new_Foto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "url" TEXT NOT NULL,
    "carroId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Foto_carroId_fkey" FOREIGN KEY ("carroId") REFERENCES "Carro" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Foto" ("carroId", "id", "url") SELECT "carroId", "id", "url" FROM "Foto";
DROP TABLE "Foto";
ALTER TABLE "new_Foto" RENAME TO "Foto";
CREATE INDEX "Foto_carroId_idx" ON "Foto"("carroId");
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_User" ("createdAt", "email", "id", "name", "password") SELECT "createdAt", "email", "id", "name", "password" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "User_email_idx" ON "User"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
