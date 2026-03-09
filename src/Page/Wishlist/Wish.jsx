import { TiShoppingCart } from "react-icons/ti";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWish } from "../../redux/ShopSlice";
import React from 'react';

const Wish = () => {
    const wishlist = useSelector(state => state.shop.wishlist);
    const dispatch = useDispatch();
    const { t } = useTranslation();

    return (
        <div className="wishlist-page">
            <div className="wishlist-header">
                <h1 className="wishlist-title">Wishlist ({wishlist.length})</h1>
                <button className="wishlist-move-btn" aria-label="Move all items to shopping bag">
                    Move All To Bag
                </button>
            </div>

            <div className='wishlist-grid'>
                {wishlist.length === 0 ? (
                    <p className="wishlist-empty-text">Your wishlist is empty</p>
                ) : (
                    wishlist.map((item) => (
                        <div key={item.id} className='wishlist-card'>
                            <div className='wishlist-card__image-container'>
                                {item.discount && (
                                    <span className="wishlist-card__discount">-{item.discount}%</span>
                                )}
                                
                                <div className='wishlist-card__delete-wrapper'>
                                    <button 
                                        className="wishlist-card__delete-btn"
                                        onClick={() => dispatch(removeFromWish(item.id))}
                                        aria-label={`Remove ${item.model} from wishlist`}
                                    >
                                        <RiDeleteBin5Line />
                                    </button>
                                </div>

                                <img 
                                    src={item.img} 
                                    alt={`${item.model} product image`} 
                                    className="wishlist-card__img"
                                    width="270"
                                    height="250"
                                    loading="lazy"
                                />
                                
                                <button className='wishlist-card__cart-btn' aria-label="Add to cart">
                                    <TiShoppingCart size={18} /> Add To Cart
                                </button>
                            </div>

                            <div className="wishlist-card__content">
                                <h3 className="wishlist-card__model">{item.model}</h3>
                                <div className='wishlist-card__price-row'>
                                    <span className="wishlist-card__current-price">${item.price}</span>
                                    {item.oldPrice && (
                                        <span className="wishlist-card__old-price">${item.oldPrice}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Wish;