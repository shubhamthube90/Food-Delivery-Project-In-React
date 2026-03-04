import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function CartModal({ show, onHide, cart, onInc, onDec, onRemove, onCheckout }) {
  const subtotal = cart.reduce((s, it) => s + it.qty * it.price, 0);
  const delivery = subtotal === 0 ? 0 : (subtotal > 499 ? 0 : 30);
  const total = subtotal + delivery;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Your Cart</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {cart.length === 0 ? (
          <div className="text-center text-muted py-4">No items yet. Add something tasty 🍔</div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="d-flex align-items-center gap-3 mb-3">
                <img src={item.img} alt="" style={{width:72, height:72, objectFit:'cover', borderRadius:10}} />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between">
                    <div><strong>{item.name}</strong></div>
                    <div>₹{item.price * item.qty}</div>
                  </div>
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => onDec(item.id)}>-</button>
                    <div className="px-2">{item.qty}</div>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => onInc(item.id)}>+</button>
                    <button className="btn btn-sm btn-link text-danger ms-3" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between"><div>Subtotal</div><div>₹{subtotal}</div></div>
            <div className="d-flex justify-content-between"><div>Delivery</div><div>{delivery === 0 ? 'Free' : `₹${delivery}`}</div></div>
            <div className="d-flex justify-content-between fw-bold fs-5 mt-2"><div>Total</div><div>₹{total}</div></div>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Continue Shopping</Button>
        <Button variant="success" disabled={cart.length === 0} onClick={() => onCheckout({ subtotal, delivery, total })}>Checkout</Button>
      </Modal.Footer>
    </Modal>
  );
}
