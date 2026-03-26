import { useState } from 'react';

function ItemCount({ stock, initial = 1, onAdd }) {
  const safeInitial = Math.min(Math.max(initial, 1), stock);
  const [count, setCount] = useState(safeInitial);

  const increment = () => {
    if (count < stock) {
      setCount((currentCount) => currentCount + 1);
    }
  };

  const decrement = () => {
    if (count > 1) {
      setCount((currentCount) => currentCount - 1);
    }
  };

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button type="button" className="button button--small" onClick={decrement}>
          -
        </button>
        <span className="item-count__number">{count}</span>
        <button type="button" className="button button--small" onClick={increment}>
          +
        </button>
      </div>

      <button type="button" className="button" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
