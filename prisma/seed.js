const { PrismaClient } = require('@prisma/client');
const { categories, products } = require('./data.js');
const prisma = new PrismaClient();

const load = async () => {
  try {
    await prisma.category.deleteMany();
    console.log('Deleted records in category table');

    await prisma.product.deleteMany();
    console.log('Deleted records in product table');

    for (const category of categories) {
      await prisma.category.create({ data: category });
    }
    console.log('Added category data');

    for (const product of products) {
      await prisma.product.create({ data: product });
    }
    console.log('Added product data');
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

load();
