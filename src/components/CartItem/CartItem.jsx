import { useCart } from '../../context/CartContext';

function CartItem({ item }) {
  const { removeItem } = useCart();
  const subtotal = item.price * item.quantity;

  return (
    <article className="card cart-item">
      <img src={item.image} alt={item.title} className="cart-item__image" />
      <div className="cart-item__content">
        <h3>{item.title}</h3>
        <p>Cantidad: {item.quantity}</p>
        <p>Precio unitario: S/ {item.price}</p>
        <p>Subtotal: S/ {subtotal}</p>
      </div>
      <button
        type="button"
        className="button button--danger"
        onClick={() => removeItem(item.id)}
      >
        Eliminar
      </button>
    </article>
  );
}

export default CartItem;
