import { Request, Response } from 'express';
import { prisma } from '../prismaClient'; // Assuming you have a prismaClient file to initialize Prisma

export const createOrder = async (req: Request, res: Response) => {
    const { userId, items } = req.body;

    try {
        const order = await prisma.order.create({
            data: {
                userId,
                items: {
                    create: items,
                },
            },
        });
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create order' });
    }
};

export const getOrderById = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const order = await prisma.order.findUnique({
            where: { id: Number(id) },
        });
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve order' });
    }
};

export const getUserOrders = async (req: Request, res: Response) => {
    const { userId } = req.params;

    try {
        const orders = await prisma.order.findMany({
            where: { userId: Number(userId) },
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve orders' });
    }
};