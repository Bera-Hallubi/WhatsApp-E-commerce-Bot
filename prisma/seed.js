"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.product.createMany({
        data: [
            { name: "T-shirt", description: "Cotton tee", priceCents: 2000, currency: "usd" },
            { name: "Mug", description: "Ceramic mug", priceCents: 1200, currency: "usd" },
            { name: "Cap", description: "Adjustable cap", priceCents: 1500, currency: "usd" },
        ],
        skipDuplicates: true,
    });
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map