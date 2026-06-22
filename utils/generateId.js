// utils/generateId.js
const { prisma } = require('../config/database');

async function generateId(prefix, model, field = 'id_pk') {
    // ດຶງຂໍ້ມູນທັງໝົດ ແລ້ວຫາ ID ສູງສຸດ
    const items = await prisma[model].findMany({
        select: { [field]: true }
    });
    
    let maxNumber = 0;
    
    for (const item of items) {
        const id = item[field];
        if (id && id.startsWith(prefix)) {
            const num = parseInt(id.replace(prefix, ''));
            if (!isNaN(num) && num > maxNumber) {
                maxNumber = num;
            }
        }
    }
    
    const nextNumber = (maxNumber + 1).toString().padStart(3, '0');
    return `${prefix}${nextNumber}`;
}

module.exports = generateId;