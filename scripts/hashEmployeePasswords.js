const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function hashEmployeePasswords() {
    try {
        console.log('🔐 Starting to hash employee passwords...\n');
        
        const employees = await prisma.employee.findMany();
        let updatedCount = 0;
        
        for (const employee of employees) {
            if (employee.password && !employee.password.startsWith('$2b$')) {
                const hashedPassword = await bcrypt.hash(employee.password, 10);
                await prisma.employee.update({
                    where: { id_pk: employee.id_pk },
                    data: { password: hashedPassword }
                });
                console.log(`✅ Updated employee: ${employee.email || employee.id_pk} (${employee.name})`);
                updatedCount++;
            } else if (employee.password && employee.password.startsWith('$2b$')) {
                console.log(`⏭️  Skipped employee: ${employee.email || employee.id_pk} (already hashed)`);
            }
        }
        
        console.log(`\n🎉 Completed! ${updatedCount} employee passwords hashed successfully.`);
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await prisma.$disconnect();
    }
}

hashEmployeePasswords();