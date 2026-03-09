import React from 'react';
import './Section4.css';
import { useTranslation } from 'react-i18next';
import { LuEye } from "react-icons/lu"; 
import { IoStar } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { Phones2 } from "../../components/data/Phones"; 
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addtoWishlist, addToCart } from '../../redux/ShopSlice'; 

const Section4 = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    let navigate = useNavigate(); 

    return (
        <section className="sec4-container">
            <div className="sec4-category-wrapper">
                <div className="sec4-orange-indicator"></div>
                <h3>{t("Section4.thisMonth")}</h3>
            </div>
            
            <div className="sec4-header">
                <h1>{t("Section4.bestSelling")}</h1>
                <button className="sec4-view-all-btn">{t("Section4.viewAll")}</button>
            </div>

            <div className="sec4-products-grid">
                {Phones2.map((item) => (
                    <div className="sec4-product-card" key={item.id}>
                        <div className="sec4-img-wrapper">
                            <img 
                                src={item.img} 
                                alt={`${item.brand} ${item.model}`} 
                                loading="lazy"
                                width="270"
                                height="250"
                            />
                            
                            <div className="sec4-action-icons">
                                <button 
                                    className="sec4-icon-circle" 
                                    onClick={() => dispatch(addtoWishlist(item))}
                                    aria-label={`Add ${item.model} to wishlist`}
                                >
                                    <FaRegHeart />
                                </button>
                                
                                <button 
                                    className="sec4-icon-circle" 
                                    onClick={() => navigate(`/SinglePage/${item.id}`)}
                                    aria-label={`Quick view ${item.model}`}
                                >
                                    <LuEye />
                                </button>
                            </div>
                            
                            <button 
                                className="sec4-add-to-cart-btn" 
                                onClick={() => dispatch(addToCart(item))}
                            >
                                {t("Section4.addToCart")}
                            </button>
                        </div>

                        <div className="sec4-product-info">
                            <h3 className="sec4-product-title">{item.model}</h3>
                            
                            <div className="sec4-price-wrapper">
                                <span className="sec4-current-price">${item.currentPrice}</span>
                                
                                {item.oldPrice && (
                                    <del className="sec4-old-price">${item.oldPrice}</del>
                                )}
                            </div>

                            <div className="sec4-rating-box">
                                <div className="sec4-stars" aria-label="5 stars">
                                    <IoStar color="#FFAD33" /> 
                                    <IoStar color="#FFAD33" /> 
                                    <IoStar color="#FFAD33" /> 
                                    <IoStar color="#FFAD33" /> 
                                    <IoStar color="#FFAD33" />
                                </div>
                                <span className="sec4-review-count">({item.ratingCount || 65})</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Section4;