function Cart ({ cart, setCart }) {
    const total = cart.reduce(
  (sum, product) => sum + product.price,
  0
)
    return (
        <section className= 'cart'>
            <h2> Your Cart </h2>

            {cart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <>
                
                <div className='cart-items'>
                    {cart.map((product, index) => (
                        <div className='cart-item' key={index}>
                            <h3>{product.name}</h3>
                            <p>Price: ₦{product.price.toLocaleString()}</p>

                            <button onClick={() => {
                                setCart(cart.filter((item, itemIndex) => itemIndex !== index));
                            }}>
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                <div className='cart-total'>
                    <h3>Total Amount</h3>
                    <p>₦{total.toLocaleString()}</p>
                </div>
                </>
            )}



        </section>
    )
}
export default Cart