-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Carro" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "preco" REAL NOT NULL,
    "km" INTEGER,
    "cor" TEXT,
    "fotoUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DISPONIVEL',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Carro" ("cor", "createdAt", "fotoUrl", "id", "km", "marca", "modelo", "preco", "status") SELECT "cor", "createdAt", "fotoUrl", "id", "km", "marca", "modelo", "preco", "status" FROM "Carro";
DROP TABLE "Carro";
ALTER TABLE "new_Carro" RENAME TO "Carro";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
