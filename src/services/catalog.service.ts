import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class CatalogService {
  async listActiveProducts() {
    return prisma.product.findMany({ where: { active: true }, orderBy: { createdAt: "desc" } });
  }

  async getProductById(productId: string) {
    return prisma.product.findUnique({ where: { id: productId } });
  }
}


