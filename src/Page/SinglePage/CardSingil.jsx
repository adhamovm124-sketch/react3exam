import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/ShopSlice';
import { IoStar, IoHeartOutline } from "react-icons/io5";
import { TbTruckDelivery, TbRotateDot } from "react-icons/tb";

import { Phones, Phones2, products } from '../../components/data/Phones'; 

import './CardSingil.css';

const CardSingil = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [count, setCount] = useState(1);

    const allItems = [...Phones, ...Phones2, ...products];

    const product = allItems.find((item) => String(item.id) === String(id));

    if (!product) {
        return <div className="error">Mahsulot topilmadi!</div>;
    }

    const handleBuyNow = () => {
        dispatch(addToCart({ ...product, quantity: count }));
    };

    return (
        <div className="single-product-wrapper">
            <div className="container">
                <div className="path">
                    Account / Gaming / <span>{product.model}</span>
                </div>

                <div className="main-content">
                    <div className="left-side">
                        <div className="small-box"><img src={product.img} alt="" /></div>
                        <div className="small-box"><img src={product.img} alt="" /></div>
                        <div className="small-box"><img src={product.img} alt="" /></div>
                        <div className="small-box"><img src={product.img} alt="" /></div>
                    </div>

                    <div className="middle-side">
                        <img src={product.img} alt={product.model} />
                    </div>

                    <div className="right-side">
                        <h1>{product.model}</h1>
                        
                        <div className="rating">
                            <IoStar color="#FFAD33" />
                            <IoStar color="#FFAD33" />
                            <IoStar color="#FFAD33" />
                            <IoStar color="#FFAD33" />
                            <IoStar color="#D1D1D1" />
                            <span className="gray-text">({product.reviews || 150} Reviews)</span>
                            <span className="green-text">In Stock</span>
                        </div>

                        <div className="price-tag">${product.price || product.currentPrice}.00</div>

                        <p className="desc">
                            High quality product with air channel adhesive for easy bubble free install & mess free removal.
                        </p>

                        <hr />

                        <div className="actions">
                            <div className="counter">
                                <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>−</button>
                                <div className="num">{count}</div>
                                <button className="red-btn" onClick={() => setCount(count + 1)}>+</button>
                            </div>
                            
                            <button className="buy-btn" onClick={handleBuyNow}>Buy Now</button>
                            
                            <div className="heart-icon"><IoHeartOutline size={22} /></div>
                        </div>

                        <div className="delivery-box">
                            <div className="delivery-row">
                                <TbTruckDelivery size={30} />
                                <div>
                                    <strong>Free Delivery</strong>
                                    <p>Enter your postal code for availability</p>
                                </div>
                            </div>
                            <div className="delivery-row top-border">
                                <TbRotateDot size={30} />
                                <div>
                                    <strong>Return Delivery</strong>
                                    <p>Free 30 Days Delivery Returns. Details</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardSingil;