import './App.css';
import ProductCard from './ProductCard';
import Cart from './Cart';
import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Cachaça Premium',
    price: 49.9,
    image: 'https://images.unsplash.com/photo-1607082349250-0c7f3c2e6f6d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Kit Caipirinha',
    price: 89.9,
    image: 'https://images.unsplash.com/photo-1581579185169-4c1b1e2f6e2b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Copo Temático',
    price: 19.9,
    image: 'https://images.unsplash.com/photo-1607082349250-0c7f3c2e6f6d?auto=format&fit=crop&w=400&q=80',
  },
];

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  return (
    <div className="app-container">
      <Cart items={cartItems} />
      <h1>🍹 Produtos para sua Sexta!</h1>
      <div className="card-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default App;
