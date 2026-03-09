import React from 'react';
import { LuEye } from "react-icons/lu";
import { IoStar } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { addtoWishlist, addToCart } from '../../redux/ShopSlice'; 
import { useNavigate } from 'react-router-dom';
import './Section6.css';
import { products } from "../../components/data/Phones";


const Section6 = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <section className='section6'>
            <div className='section6-header'>
                <div className='tag'><div className='rect'></div> Our Products</div>
                <h2>Explore Our Products</h2>
            </div>

            <div className='products-grid'>
                {products.map((item) => (
                    <div className='p-card' key={item.id}>
                        <div className='p-card-top'>
                            {item.isNew && <span className='new-badge'>NEW</span>}
                            <div className='p-icons'>
                                <button 
                                    onClick={() => dispatch(addtoWishlist(item))}
                                    aria-label={`Add ${item.model} to wishlist`}
                                >
                                    <FaRegHeart />
                                </button>
                                <button 
                                    onClick={() => navigate(`/SinglePage/${item.id}`)}
                                    aria-label={`Quick view ${item.model}`}
                                >
                                    <LuEye />
                                </button>
                            </div>
                            <img 
                                src={item.img} 
                                alt={item.model} 
                                loading="lazy" 
                                width="270" 
                                height="250" 
                            />
                            <button className='add-cart-btn' onClick={() => dispatch(addToCart(item))}>
                                Add To Cart
                            </button>
                        </div>
                        <div className='p-card-bottom'>
                            <h3>{item.model}</h3>
                            <div className='p-price-row'>
                                <span className='p-price'>${item.price}</span>
                                <div className='p-stars' aria-label={`${item.stars} out of 5 stars`}>
                                    {[...Array(5)].map((_, i) => (
                                        <IoStar key={i} color={i < item.stars ? '#FFAD33' : '#D1D1D1'} />
                                    ))}
                                    <span className='review-text'>({item.reviews})</span>
                                </div>
                            </div>
                            <div className='p-colors'>
                                <span 
                                    className='c-black active' 
                                    role="button" 
                                    aria-label="Black color" 
                                    tabIndex="0"
                                ></span>
                                <span 
                                    className='c-red' 
                                    role="button" 
                                    aria-label="Red color" 
                                    tabIndex="0"
                                ></span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button className='all-btn' onClick={()=> navigate("/home")}>View All Products</button>
        </section>
    );
};

export default Section6;