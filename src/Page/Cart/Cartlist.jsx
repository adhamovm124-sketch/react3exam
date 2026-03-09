import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, incrementQuantity, decrementQuantity } from '../../redux/ShopSlice'; 
import { RiArrowDropUpLine, RiArrowDropDownLine } from "react-icons/ri";
import { TiDelete } from "react-icons/ti";
import "./Cartlist.css";

const Cartlist = () => {
  const cartItems = useSelector(state => state.shop.cart); 
  const dispatch = useDispatch();

  const calculatePrice = (price) => {
    if (typeof price === 'number') return price;
    const numericPrice = typeof price === 'string' 
      ? parseFloat(price.replace(/[^0-9.-]+/g, "")) 
      : 0;
    return numericPrice || 0;
  };

  const grandTotal = cartItems.reduce((acc, item) => 
    acc + (calculatePrice(item.price) * item.quantity), 0
  );

  return (
    <div className="cart-page">
      <h2>Sizning Savatingiz</h2>
      
      {cartItems.length === 0 ? (
        <p className="empty-msg">Savat hozircha bo'sh.</p>
      ) : (
        <div className="cart-container">
          <div className="cart-list-section">
            {cartItems.map((item) => {
              const unitPrice = calculatePrice(item.price);
              const subtotal = unitPrice * item.quantity;

              return (
                <div key={item.id} className="cart-item">
                  <div className='product-info'>
                    <div className="image-wrapper" style={{position: 'relative'}}>
                        <TiDelete 
                          className="delete-icon" 
                          onClick={() => dispatch(removeFromCart(item.id))} 
                          size={20} 
                          color='#DB4444' 
                          style={{cursor: 'pointer'}}
                        />
                        <img src={item.img} alt={item.model} />
                    </div>
                    <h3>{item.brand}</h3>
                  </div>
                  
                  <div className="product-model"><p>{item.model}</p></div>

                  <div className='quantity-control'>
                    <span>{item.quantity < 10 ? `0${item.quantity}` : item.quantity}</span>
                    <div className='arrow-icons'>
                      <RiArrowDropUpLine 
                        onClick={() => dispatch(incrementQuantity(item.id))} 
                        size={30} 
                        style={{cursor: 'pointer'}}
                      />
                      <RiArrowDropDownLine 
                        onClick={() => dispatch(decrementQuantity(item.id))} 
                        size={30} 
                        style={{cursor: 'pointer'}}
                      />
                    </div>
                  </div>

                  <div className="subtotal-display">
                    <p>${subtotal.toFixed(0)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary-card">
            <h3>Cart Total</h3>
            <div className='summary-row'>
              <span>Subtotal:</span> <span>${grandTotal.toFixed(0)}</span>
            </div>
            <hr />
            <div className='summary-row'>
              <span>Shipping:</span> <span>Free</span>
            </div>
            <hr />
            <div className='summary-row total-amount'>
              <span>Total:</span> <span>${grandTotal.toFixed(0)}</span>
            </div>
            <button className="checkout-button">Proceed to checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cartlist;