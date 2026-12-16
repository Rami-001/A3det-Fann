import React, { useState } from 'react';
import { useCart } from '../components/CartContext';
import OrderTotal from '../components/OrderTotal';
import { sitePath } from '../sitePath';
import '../styles/checkout.css';

function DemoCardFields() {
  function formatExpiry(event) {
    const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, 4);
    event.currentTarget.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
  }

  return (
    <fieldset className="demo-card">
      <legend>Card details</legend>
      <p>Use the sample card below. Please leave out real payment details.</p>
      <label>Name on card
        <input autoComplete="off" defaultValue="Alex Example" required maxLength={80} pattern=".*\S.*"/>
      </label>
      <label>Card number
        <input autoComplete="off" inputMode="numeric" defaultValue="4242 4242 4242 4242"
          required maxLength={19} pattern="[0-9]{4}( [0-9]{4}){3}|[0-9]{16}" title="Enter 16 test digits, with or without spaces."/>
      </label>
      <div className="demo-card-row">
        <label>Expiry
          <input autoComplete="off" inputMode="numeric" placeholder="MM/YY" defaultValue="12/30"
            required onInput={formatExpiry} maxLength={5} pattern="(0[1-9]|1[0-2])/[0-9]{2}" title="Use MM/YY."/>
        </label>
        <label>CVV
          <input autoComplete="off" inputMode="numeric" defaultValue="123"
            required maxLength={4} pattern="[0-9]{3,4}" title="Use 3 or 4 test digits."/>
        </label>
      </div>
    </fieldset>
  );
}

export default function Checkout() {
  const cart = useCart();
  const [receipt, setReceipt] = useState(null);
  const [method, setMethod] = useState('cash');
  const [error, setError] = useState('');

  function placeOrder(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!fields.get('name').trim() || fields.get('phone').replace(/\D/g, '').length < 6) {
      setError('Enter a name and a phone number with at least six digits.');
      return;
    }
    if (cart.delivery && !fields.get('address').trim()) {
      setError('Enter your delivery address in Lebanon.');
      return;
    }
    const reference = 'DEMO-' + crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase();
    setReceipt({ reference, total: cart.total, deliveryFee: cart.deliveryFee, method });
    cart.clearCart();
    window.scrollTo(0, 0);
  }

  return <section className="checkout-page"><div className="checkout-sheet">
    <h1>{receipt ? 'Demo order complete' : 'Checkout'}</h1>
    {receipt ? <div role="status">
      <p>Order reference <b>{receipt.reference}</b></p>
      <p>{receipt.deliveryFee ? `Delivery across Lebanon · $${receipt.deliveryFee}` : 'Studio pickup'}</p>
      <p>{receipt.method === 'cash' ? (receipt.deliveryFee ? 'Cash on delivery' : 'Cash at pickup') : 'Simulated online payment'} · USD <strong>${receipt.total}</strong></p>
      <p>This was a preview. No order was sent and no payment was taken.</p>
      <a href={sitePath('/shop')}>Return to shop</a>
    </div> : !cart.items.length ? <p>Your cart is empty. <a href={sitePath('/shop')}>Explore the shop</a></p> : <>
      <ul>{cart.items.map(item => <li key={[item.category,item.name].join('/')}>
        <span>{item.quantity} × {item.name}</span><b>${item.price * item.quantity}</b>
      </li>)}</ul>
      <OrderTotal/>
      <form onSubmit={placeOrder} onChange={() => setError('')}>
        <label>Name<input name="name" autoComplete="name" required maxLength="100"/></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" required maxLength="30"/></label>
        {cart.delivery && <label>Delivery address in Lebanon
          <textarea name="address" autoComplete="street-address" placeholder="Town, street, building and floor" required rows="3" maxLength="300"/>
        </label>}
        <fieldset><legend>Payment method</legend>
          <label><input type="radio" name="method" checked={method === 'cash'} onChange={() => setMethod('cash')}/>{cart.delivery ? 'Cash on delivery' : 'Cash at pickup'}</label>
          <label><input type="radio" name="method" checked={method === 'online'} onChange={() => setMethod('online')}/>Online payment (demo)</label>
        </fieldset>
        {method === 'online' && <DemoCardFields/>}
        <p>Use test details. This preview simulates checkout without sending an order or charging you.</p>
        {error && <p role="alert">{error}</p>}
        <button>{method === 'cash' ? 'Place demo order' : 'Simulate payment'}</button>
      </form>
    </>}
  </div></section>;
}
