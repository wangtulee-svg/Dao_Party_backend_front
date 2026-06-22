# Party Restaurant API

## ວິທີຕິດຕັ້ງ

1. Clone project
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

2. ຕິດຕັ້ງ dependencies

npm install

3. ສ້າງ .env ແລະ ຕັ້ງຄ່າ

cp .env.example .env
# ແກ້ໄຂ DATABASE_URL ໃຫ້ຖືກຕ້ອງ

4. ຣັນ Migration

npx prisma migrate dev


5. ຣັນ Server

npm run dev


API Endpoints

/api/auth - Authentication

/api/foods - ຈັດການອາຫານ

/api/products - ຈັດການສິນຄ້າ

/api/orders - ຈັດການສັ່ງຈອງ

ແລະອື່ນໆ...

ເທັກໂນໂລຊີ
Node.js

Express

Prisma

PostgreSQL

JWT Authentication