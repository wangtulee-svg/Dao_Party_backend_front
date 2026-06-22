const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function hashCustomerPasswords() {
    try {
        console.log('🔐 Starting to hash customer passwords...\n');
        
        const customers = await prisma.customer.findMany();
        let updatedCount = 0;
        
        for (const customer of customers) {
            if (customer.password && !customer.password.startsWith('$2b$')) {
                const hashedPassword = await bcrypt.hash(customer.password, 10);
                await prisma.customer.update({
                    where: { id_pk: customer.id_pk },
                    data: { password: hashedPassword }
                });
                console.log(`✅ Updated customer: ${customer.email || customer.id_pk} (${customer.name})`);
                updatedCount++;
            } else if (customer.password && customer.password.startsWith('$2b$')) {
                console.log(`⏭️  Skipped customer: ${customer.email || customer.id_pk} (already hashed)`);
            }
        }
        
        console.log(`\n🎉 Completed! ${updatedCount} customer passwords hashed successfully.`);
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await prisma.$disconnect();
    }
}

hashCustomerPasswords();