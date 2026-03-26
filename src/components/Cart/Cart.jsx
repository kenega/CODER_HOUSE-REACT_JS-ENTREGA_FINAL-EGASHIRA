import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';

function Cart() {
  const { cart, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <section className="container page-section">
        <div className="empty-state card">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega productos desde el catálogo para continuar con la compra.</p>
          <Link to="/" className="button">
            Ver productos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section cart-layout">
      <div className="cart-list">
        <h1>Carrito de compras</h1>
        {cart.map((product) => (
          <CartItem key={product.id} item={product} />
        ))}
      </div>

      <aside className="card cart-summary">
        <h2>Resumen</h2>
        <p>
          <span>Total a pagar</span>
          <strong>S/ {totalPrice}</strong>
        </p>
        <div className="cart-summary__actions">
          <button type="button" className="button button--danger" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link to="/checkout" className="button">
            Finalizar compra
          </Link>
        </div>
      </aside>
    </section>
  );
}

export default Cart;
