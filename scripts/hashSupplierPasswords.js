const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function hashSupplierPasswords() {
    try {
        console.log('🔐 Starting to hash supplier passwords...\n');
        
        const suppliers = await prisma.supplier.findMany();
        let updatedCount = 0;
        
        for (const supplier of suppliers) {
            // ກວດສອບວ່າຍັງບໍ່ໄດ້ hash (ບໍ່ເລີ່ມຕົ້ນດ້ວຍ $2b$)
            if (supplier.password && !supplier.password.startsWith('$2b$')) {
                const hashedPassword = await bcrypt.hash(supplier.password, 10);
                await prisma.supplier.update({
                    where: { id_pk: supplier.id_pk },
                    data: { password: hashedPassword }
                });
                console.log(`✅ Updated supplier: ${supplier.email || supplier.id_pk} (${supplier.name})`);
                updatedCount++;
            } else if (supplier.password && supplier.password.startsWith('$2b$')) {
                console.log(`⏭️  Skipped supplier: ${supplier.email || supplier.id_pk} (already hashed)`);
            }
        }
        
        console.log(`\n🎉 Completed! ${updatedCount} supplier passwords hashed successfully.`);
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await prisma.$disconnect();
    }
}

hashSupplierPasswords();