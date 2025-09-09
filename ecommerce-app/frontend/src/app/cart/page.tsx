import React from 'react';
import { useCart } from '../../lib/api';
import CartItem from '../../components/CartItem';

const CartPage = () => {
    const { cartItems, totalAmount } = useCart();

    return (
        <div>
            <h1>Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    {cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                    <h2>Total: ${totalAmount.toFixed(2)}</h2>
                </div>
            )}
        </div>
    );
};

export default CartPage;