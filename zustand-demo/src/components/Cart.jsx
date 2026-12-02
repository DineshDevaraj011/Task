import useCartStore from "../store/cartStore";

function Cart() {

    const cart = useCartStore((state) => state.cart);
    const increase = useCartStore((state) => state.increaseQuantity);
    const decrease = useCartStore((state) => state.decreaseQuantity);
    const remove = useCartStore((state) => state.removeFromCart);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div>
            <h2>Shopping Cart</h2>

            {cart.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>

                    <p>₹{item.price}</p>
                    <h3>Quantity</h3>

                    <button onClick={() => decrease(item.id)}>
                        -
                    </button>

                    {item.quantity}

                    <button onClick={() => increase(item.id)}>
                        +
                    </button>

                    <button onClick={() => remove(item.id)}>
                        Remove
                    </button>
                </div>
            ))}

            <h3>Total: ₹{total}</h3>
        </div>
    );
}

export default Cart;