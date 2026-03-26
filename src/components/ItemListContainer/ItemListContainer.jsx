import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useParams } from 'react-router-dom';
import { db } from '../../firebase/config';
import ItemList from '../ItemList/ItemList';
import Loader from '../Loader/Loader';

function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    const productsCollection = collection(db, 'products');
    const productsQuery = categoryId
      ? query(productsCollection, where('category', '==', categoryId))
      : productsCollection;

    getDocs(productsQuery)
      .then((response) => {
        const products = response.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setItems(products);
      })
      .catch(() => {
        setError('Ocurrió un error al cargar los productos.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  return (
    <section className="container page-section">
      <div className="hero">
        <p className="eyebrow">Gamer Zone</p>
        <h1>{greeting}</h1>
        <p className="hero__text">
          Explora un catálogo amplio y variado de productos para ti.
        </p>
      </div>

      {loading ? <Loader text="Consultando productos en Firestore..." /> : null}
      {!loading && error ? <p className="message message--error">{error}</p> : null}
      {!loading && !error && items.length === 0 ? (
        <p className="message">No hay productos disponibles para esta categoría.</p>
      ) : null}
      {!loading && !error && items.length > 0 ? <ItemList items={items} /> : null}
    </section>
  );
}

export default ItemListContainer;
