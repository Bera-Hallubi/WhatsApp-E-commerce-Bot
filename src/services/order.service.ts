import { OrderStatus, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class OrderService {
  async createPendingOrderFromCart(userId: string, stripeSession?: string) {
    const cart = await prisma.cart.findFirst({ where: { userId }, include: { items: { include: { product: true } } } });
    if (!cart || cart.items.length === 0) return null;

    const totalCents = cart.items.reduce((sum, i) => sum + i.quantity * i.product.priceCents, 0);

    const order = await prisma.order.create({
      data: {
        userId,
        status: OrderStatus.PENDING,
        totalCents,
        items: {
          create: cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity, priceCents: i.product.priceCents })),
        },
        stripeSession: stripeSession || null,
      },
      include: { items: true },
    });

    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return order;
  }

  async markPaidBySession(sessionId: string) {
    return prisma.order.updateMany({ where: { stripeSession: sessionId }, data: { status: OrderStatus.PAID } });
  }
}


