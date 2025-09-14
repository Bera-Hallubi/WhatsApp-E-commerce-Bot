import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class CartService {
  async getOrCreateCart(userId: string) {
    let cart = await prisma.cart.findFirst({ where: { userId }, include: { items: true } });
    if (!cart) {
      cart = await prisma.cart.create({ 
        data: { userId },
        include: { items: true }
      });
    }
    return cart;
  }

  async viewCart(userId: string) {
    return prisma.cart.findFirst({ where: { userId }, include: { items: { include: { product: true } } } });
  }

  async addItem(userId: string, productId: string, quantity: number) {
    const cart = await this.getOrCreateCart(userId);
    const existing = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId } });
    if (existing) {
      return prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + quantity } });
    }
    return prisma.cartItem.create({ data: { cartId: cart.id, productId, quantity } });
  }

  async removeItem(userId: string, cartItemId: string) {
    const cart = await this.getOrCreateCart(userId);
    const item = await prisma.cartItem.findUnique({ where: { id: cartItemId } });
    if (!item || item.cartId !== cart.id) return null;
    await prisma.cartItem.delete({ where: { id: cartItemId } });
    return true;
  }

  async clearCart(userId: string) {
    const cart = await this.getOrCreateCart(userId);
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return true;
  }
}


