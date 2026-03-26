import { Link } from 'react-router-dom';

function Item({ item }) {
  return (
    <article className="card product-card">
      <img src={item.image} alt={item.title} className="product-card__image" />
      <div className="product-card__body">
        <span className="product-card__category">{item.category}</span>
        <h2>{item.title}</h2>
        <p className="product-card__price">S/ {item.price}</p>
        <p className="product-card__stock">
          {item.stock > 0 ? `Stock disponible: ${item.stock}` : 'Producto sin stock'}
        </p>
        <Link to={`/item/${item.id}`} className="button button--secondary">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default Item;
