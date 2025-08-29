import './Cart.css';

export default function Cart({ items }) {
  return (
    <div className="cart-container">
      <h3>🛒 Carrinho ({items.length})</h3>
      {items.length === 0 ? (
        <p className="empty">Seu carrinho está vazio.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item, index) => (
            <li key={index} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <p>R$ {item.price.toFixed(2)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
