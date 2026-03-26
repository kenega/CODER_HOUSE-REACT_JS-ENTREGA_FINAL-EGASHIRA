import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import Loader from '../Loader/Loader';

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  confirmEmail: '',
};

function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState(initialFormState);
  const [orderId, setOrderId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousFormData) => ({
      ...previousFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      setError('No puedes finalizar una compra con el carrito vacío.');
      return;
    }

    if (formData.email !== formData.confirmEmail) {
      setError('Los correos electrónicos no coinciden.');
      return;
    }

    setSubmitting(true);
    setError('');

    const order = {
      buyer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
      },
      items: cart.map((product) => ({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: product.quantity,
      })),
      total: totalPrice,
      createdAt: serverTimestamp(),
    };

    try {
      const ordersCollection = collection(db, 'orders');
      const response = await addDoc(ordersCollection, order);
      setOrderId(response.id);
      clearCart();
      setFormData(initialFormState);
    } catch {
      setError('Ocurrió un error al generar la orden. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitting) {
    return (
      <section className="container page-section">
        <Loader text="Generando orden en Firestore..." />
      </section>
    );
  }

  if (orderId) {
    return (
      <section className="container page-section">
        <div className="card success-box">
          <h1>¡Compra realizada con éxito!</h1>
          <p>
            Tu orden fue registrada correctamente en Firestore con el siguiente ID:
            <strong> {orderId}</strong>
          </p>
          <Link to="/" className="button">
            Volver al catálogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section checkout-layout">
      <div className="card checkout-card">
        <h1>Checkout</h1>
        <p>Completa tus datos para registrar la orden.</p>

        {error ? <p className="message message--error">{error}</p> : null}

        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>
            Nombre completo
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Teléfono
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Confirmar email
            <input
              type="email"
              name="confirmEmail"
              value={formData.confirmEmail}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="button">
            Confirmar compra
          </button>
        </form>
      </div>

      <aside className="card checkout-summary">
        <h2>Resumen de compra</h2>
        {cart.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <>
            <ul className="checkout-summary__list">
              {cart.map((product) => (
                <li key={product.id}>
                  <span>
                    {product.title} x {product.quantity}
                  </span>
                  <strong>S/ {product.price * product.quantity}</strong>
                </li>
              ))}
            </ul>
            <p className="checkout-summary__total">
              <span>Total</span>
              <strong>S/ {totalPrice}</strong>
            </p>
          </>
        )}
      </aside>
    </section>
  );
}

export default CheckoutForm;
