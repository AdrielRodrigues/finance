-- CreateTable
CREATE TABLE "transactions" (
    "id" TEXT NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "resumo" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "autor" TEXT NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "referenciaParcela" INTEGER NOT NULL DEFAULT 1,
    "totalParcelas" INTEGER NOT NULL DEFAULT 1,
    "mes" TEXT NOT NULL,
    "origem" TEXT NOT NULL,
    "banco" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);
