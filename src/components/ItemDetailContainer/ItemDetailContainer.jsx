import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { useParams } from 'react-router-dom';
import { db } from '../../firebase/config';
import ItemDetail from '../ItemDetail/ItemDetail';
import Loader from '../Loader/Loader';

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    const productRef = doc(db, 'products', itemId);

    getDoc(productRef)
      .then((response) => {
        if (!response.exists()) {
          setItem(null);
          setError('El producto solicitado no existe.');
          return;
        }

        setItem({ id: response.id, ...response.data() });
      })
      .catch(() => {
        setError('No fue posible cargar el detalle del producto.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  if (loading) {
    return (
      <section className="container page-section">
        <Loader text="Cargando detalle del producto..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="container page-section">
        <p className="message message--error">{error}</p>
      </section>
    );
  }

  return (
    <section className="container page-section">{item ? <ItemDetail item={item} /> : null}</section>
  );
}

export default ItemDetailContainer;
