import { useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../ItemCount/ItemCount';
import { useCart } from '../../context/CartContext';

function ItemDetail({ item }) {
  const { addItem, isInCart } = useCart();
  const [quantityAdded, setQuantityAdded] = useState(0);

  const handleAdd = (quantity) => {
    addItem(item, quantity);
    setQuantityAdded(quantity);
  };

  const wasAdded = quantityAdded > 0 || isInCart(item.id);

  return (
    <article className="detail-card card">
      <img src={item.image} alt={item.title} className="detail-card__image" />

      <div className="detail-card__content">
        <span className="product-card__category">{item.category}</span>
        <h1>{item.title}</h1>
        <p className="detail-card__description">{item.description}</p>
        <p className="detail-card__price">S/ {item.price}</p>
        <p className={`detail-card__stock ${item.stock === 0 ? 'without-stock' : ''}`}>
          {item.stock > 0 ? `Quedan ${item.stock} unidades disponibles.` : 'Producto sin stock'}
        </p>

        {!wasAdded && item.stock > 0 ? <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} /> : null}

        {wasAdded ? (
          <div className="detail-card__actions">
            <p className="message message--success">Producto agregado correctamente al carrito.</p>
            <div className="detail-card__buttons">
              <Link to="/cart" className="button">
                Ir al carrito
              </Link>
              <Link to="/" className="button button--secondary">
                Seguir comprando
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default ItemDetail;
