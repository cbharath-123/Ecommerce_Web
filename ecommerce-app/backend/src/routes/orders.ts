import { Router } from 'express';
import { createOrder, getOrder, getOrders, updateOrder, deleteOrder } from '../controllers/orderController';

const router = Router();

// Create a new order
router.post('/', createOrder);

// Get all orders
router.get('/', getOrders);

// Get a specific order by ID
router.get('/:id', getOrder);

// Update an existing order by ID
router.put('/:id', updateOrder);

// Delete an order by ID
router.delete('/:id', deleteOrder);

export default router;