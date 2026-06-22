-- CreateTable
CREATE TABLE "ຜູ້ສະໜອງ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ນາມສະກຸນ" TEXT NOT NULL,
    "ເພດ" TEXT NOT NULL,
    "ເບີໂທ" TEXT NOT NULL,
    "ລະອຽດທີ່ຢູ່" TEXT NOT NULL,
    "ຮູບພາບ" TEXT,
    "ອີເມວ" TEXT,
    "ລະຫັດຜ່ານ" TEXT NOT NULL,
    "ສະຖານະ" TEXT NOT NULL,

    CONSTRAINT "ຜູ້ສະໜອງ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ພະນັກງານ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ນາມສະກຸນ" TEXT NOT NULL,
    "ເພດ" TEXT NOT NULL,
    "ເບີໂທ" TEXT NOT NULL,
    "ລະອຽດທີ່ຢູ່" TEXT NOT NULL,
    "ຮູບພາບ" TEXT,
    "ອີເມວ" TEXT,
    "ລະຫັດຜ່ານ" TEXT NOT NULL,
    "ວດປ ເກີດ" TIMESTAMP(3) NOT NULL,
    "ສະຖານະ" TEXT NOT NULL,
    "ລະຫັດສິດທິ_FK" TEXT NOT NULL,

    CONSTRAINT "ພະນັກງານ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ສິດທິ" (
    "ID_PK" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,

    CONSTRAINT "ສິດທິ_pkey" PRIMARY KEY ("ID_PK")
);

-- CreateTable
CREATE TABLE "ລູກຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ນາມສະກຸນ" TEXT NOT NULL,
    "ເພດ" TEXT NOT NULL,
    "ເບີໂທ" TEXT NOT NULL,
    "ລະອຽດທີ່ຢູ່" TEXT NOT NULL,
    "ຮູບພາບ" TEXT,
    "ອີເມວ" TEXT,
    "ລະຫັດຜ່ານ" TEXT NOT NULL,
    "ສະຖານະ" TEXT NOT NULL,

    CONSTRAINT "ລູກຄ້າ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ສັ່ງຊື້ສິນຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ວດປ ຊື້" TIMESTAMP(3) NOT NULL,
    "ລວມເປັນເງິນ" DOUBLE PRECISION NOT NULL,
    "ລາຍລະອຽດ" TEXT,
    "ສະຖານະ" TEXT NOT NULL,
    "ລະຫັດຜູ້ສະໜອງ_FK" TEXT NOT NULL,
    "ລະຫັດພະນັກງານ_FK" TEXT NOT NULL,

    CONSTRAINT "ສັ່ງຊື້ສິນຄ້າ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຈໍານວນ" INTEGER NOT NULL,
    "ເປັນເງິນ" DOUBLE PRECISION NOT NULL,
    "ລະຫັດສັ່ງຊື້_FK" TEXT NOT NULL,
    "ລະຫັດສິນຄ້າ_FK" TEXT NOT NULL,

    CONSTRAINT "ລາຍລະອຽດການສັ່ງຊື້ສ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ສິນຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ຈໍານວນ" INTEGER NOT NULL,
    "ວດປ ນໍາເຂົ້າ" TIMESTAMP(3) NOT NULL,
    "ລາຄາຊື້" DOUBLE PRECISION NOT NULL,
    "ສະຖານະ" TEXT NOT NULL,
    "ລາຍລະອຽດ" TEXT,
    "ຮູບພາບ" TEXT,
    "ລະຫັດປະເພດສິນຄ້າ_FK" TEXT NOT NULL,

    CONSTRAINT "ສິນຄ້າ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ປະເພດສິນຄ້າ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,

    CONSTRAINT "ປະເພດສິນຄ້າ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ສັ່ງຈອງ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ວດປ ຈອງ" TIMESTAMP(3) NOT NULL,
    "ລວມເປັນເງິນ" DOUBLE PRECISION NOT NULL,
    "ສະຖານະ" TEXT NOT NULL,
    "ຮູບບິນຊຳລະ" TEXT,
    "ຈຳນວນລາຍການອາຫານ" INTEGER NOT NULL,
    "ຈຳນວນຄົນ" INTEGER NOT NULL,
    "ລະຫັດລູກຄ້າ_FK" TEXT NOT NULL,
    "ລະຫັດພະນັກງານ_FK" TEXT NOT NULL,

    CONSTRAINT "ສັ່ງຈອງ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ລາຍລະອຽດສັ່ງຈອງອາຫານ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ຈຳນວນ" INTEGER NOT NULL,
    "ລາຄາ" DOUBLE PRECISION NOT NULL,
    "ລະຫັດສັ່ງຈອງ_FK" TEXT NOT NULL,
    "ລະຫັດອາຫານ_FK" TEXT NOT NULL,

    CONSTRAINT "ລາຍລະອຽດສັ່ງຈອງອາຫາ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ອາຫານ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,
    "ລາຄາ" DOUBLE PRECISION NOT NULL,
    "ຮູບພາບ" TEXT,
    "ສະຖານະ" TEXT NOT NULL,
    "ລະຫັດປະເພດອາຫານ_FK" TEXT NOT NULL,

    CONSTRAINT "ອາຫານ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ປະເພດອາຫານ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,

    CONSTRAINT "ປະເພດອາຫານ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ໂຕະ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຈໍານວນທີ່ນັ່ງ" INTEGER NOT NULL,
    "ສະຖານະ" INTEGER NOT NULL,
    "ລະຫັດໂຊນ_FK" TEXT NOT NULL,

    CONSTRAINT "ໂຕະ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ໂຊນ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ຊື່" TEXT NOT NULL,

    CONSTRAINT "ໂຊນ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- CreateTable
CREATE TABLE "ລາຍລະອຽດສັ່ງຈອງໂຕະ" (
    "ລະຫັດ_PK" TEXT NOT NULL,
    "ລະຫັດສັ່ງຈອງ_FK" TEXT NOT NULL,
    "ລະຫັດໂຕະ_FK" TEXT NOT NULL,

    CONSTRAINT "ລາຍລະອຽດສັ່ງຈອງໂຕະ_pkey" PRIMARY KEY ("ລະຫັດ_PK")
);

-- AddForeignKey
ALTER TABLE "ພະນັກງານ" ADD CONSTRAINT "ພະນັກງານ_ລະຫັດສິດທິ_FK_fkey" FOREIGN KEY ("ລະຫັດສິດທິ_FK") REFERENCES "ສິດທິ"("ID_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "ສັ່ງຊື້ສິນຄ້າ_ລະຫັດຜ_fkey" FOREIGN KEY ("ລະຫັດຜູ້ສະໜອງ_FK") REFERENCES "ຜູ້ສະໜອງ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "ສັ່ງຊື້ສິນຄ້າ_ລະຫັດພ_fkey" FOREIGN KEY ("ລະຫັດພະນັກງານ_FK") REFERENCES "ພະນັກງານ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "fk_purchase_order_detail_purchase_order" FOREIGN KEY ("ລະຫັດສັ່ງຊື້_FK") REFERENCES "ສັ່ງຊື້ສິນຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດການສັ່ງຊື້ສິນຄ້າ" ADD CONSTRAINT "fk_purchase_order_detail_product" FOREIGN KEY ("ລະຫັດສິນຄ້າ_FK") REFERENCES "ສິນຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ສິນຄ້າ" ADD CONSTRAINT "ສິນຄ້າ_ລະຫັດປະເພດສິນ_fkey" FOREIGN KEY ("ລະຫັດປະເພດສິນຄ້າ_FK") REFERENCES "ປະເພດສິນຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ສັ່ງຈອງ" ADD CONSTRAINT "ສັ່ງຈອງ_ລະຫັດລູກຄ້າ_FK_fkey" FOREIGN KEY ("ລະຫັດລູກຄ້າ_FK") REFERENCES "ລູກຄ້າ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ສັ່ງຈອງ" ADD CONSTRAINT "ສັ່ງຈອງ_ລະຫັດພະນັກງາ_fkey" FOREIGN KEY ("ລະຫັດພະນັກງານ_FK") REFERENCES "ພະນັກງານ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດສັ່ງຈອງອາຫານ" ADD CONSTRAINT "fk_order_food_detail_order" FOREIGN KEY ("ລະຫັດສັ່ງຈອງ_FK") REFERENCES "ສັ່ງຈອງ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດສັ່ງຈອງອາຫານ" ADD CONSTRAINT "fk_order_food_detail_food" FOREIGN KEY ("ລະຫັດອາຫານ_FK") REFERENCES "ອາຫານ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ອາຫານ" ADD CONSTRAINT "ອາຫານ_ລະຫັດປະເພດອາຫາ_fkey" FOREIGN KEY ("ລະຫັດປະເພດອາຫານ_FK") REFERENCES "ປະເພດອາຫານ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ໂຕະ" ADD CONSTRAINT "ໂຕະ_ລະຫັດໂຊນ_FK_fkey" FOREIGN KEY ("ລະຫັດໂຊນ_FK") REFERENCES "ໂຊນ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດສັ່ງຈອງໂຕະ" ADD CONSTRAINT "fk_order_table_detail_order" FOREIGN KEY ("ລະຫັດສັ່ງຈອງ_FK") REFERENCES "ສັ່ງຈອງ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ລາຍລະອຽດສັ່ງຈອງໂຕະ" ADD CONSTRAINT "fk_order_table_detail_table" FOREIGN KEY ("ລະຫັດໂຕະ_FK") REFERENCES "ໂຕະ"("ລະຫັດ_PK") ON DELETE RESTRICT ON UPDATE CASCADE;
