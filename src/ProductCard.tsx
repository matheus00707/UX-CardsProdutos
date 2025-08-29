import { useState } from 'react';
import './ProductCard.css';

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className={`card ${added ? 'added' : ''}`}>
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p className="price">R$ {product.price.toFixed(2)}</p>
      <button onClick={handleAdd} className="add-button">
        {added ? '✅ Adicionado!' : '🛒 Adicionar'}
      </button>
    </div>
  );
}
