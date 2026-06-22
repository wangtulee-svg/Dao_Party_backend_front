/*
  Warnings:

  - You are about to drop the `ລາຍລະອຽດການສັ່ງຊື້ສິນ` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນ" DROP CONSTRAINT "fk_purchase_order_detail_product";

-- DropForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນ" DROP CONSTRAINT "fk_purchase_order_detail_purchase_order";

-- DropTable
DROP TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນ";

-- CreateTable
CREATE TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຈໍານວນ" INTEGER NOT NULL,
    "ເປັນເງິນ" DOUBLE PRECISION NOT NULL,
    "ລະຫັດສັ່ງຊື້_FK" TEXT NOT NULL,
    "ລະຫັດສິນຄ້າ_FK" TEXT NOT NULL,

    CONSTRAINT "ລາຍລະອຽດການສັ່ງຊື້ສ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "fk_purchase_order_detail_purchase_order" FOREIGN KEY ("ລະຫັດສັ່ງຊື້_FK") REFERENCES "ສັ່ງຊື້ສິນຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "fk_purchase_order_detail_product" FOREIGN KEY ("ລະຫັດສິນຄ້າ_FK") REFERENCES "ສິນຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;
