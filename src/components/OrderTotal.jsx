import React, { useId } from 'react';
import { deliveryCharge, useCart } from './CartContext';

export default function OrderTotal() {
  const cart = useCart();
  const group = useId();
  return <div className="order-total">
    <fieldset className="fulfillment">
      <legend>How would you like your order?</legend>
      <label>
        <input type="radio" name={group} checked={!cart.delivery} onChange={() => cart.setDelivery(false)}/>
        Studio pickup
      </label>
      <label>
        <input type="radio" name={group} checked={cart.delivery} onChange={() => cart.setDelivery(true)}/>
        Delivery across Lebanon <b>${deliveryCharge}</b>
      </label>
    </fieldset>
    <div aria-live="polite">
      <p>Subtotal <span>${cart.subtotal}</span></p>
      {cart.delivery && <p>Delivery <span>${cart.deliveryFee}</span></p>}
      <p className="order-grand-total">Total <strong>USD ${cart.total}</strong></p>
    </div>
  </div>;
}
