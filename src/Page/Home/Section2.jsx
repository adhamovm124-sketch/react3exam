import React, { useState, useEffect } from 'react';
import { LuEye } from "react-icons/lu";
import { IoStar } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { Phones } from "../../components/data/Phones";
import { useDispatch } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { addtoWishlist, addToCart } from '../../redux/ShopSlice'; 
import './Section2.css';
import { useNavigate } from 'react-router-dom';

const Section2 = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate(); 

    const [timeLeft, setTimeLeft] = useState({
        days: 3, hours: 23, minutes: 19, seconds: 56
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { days, hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else {
                    seconds = 59;
                    if (minutes > 0) minutes--;
                    else {
                        minutes = 59;
                        if (hours > 0) hours--;
                        else {
                            hours = 23;
                            if (days > 0) days--;
                        }
                    }
                }
                return { days, hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatNumber = (num) => num < 10 ? `0${num}` : num;

    return (
        <section className='flash-sale-wrapper'>
            <div className='sale-top-bar'>
                <div className='category-tag'>
                    <div className='accent-line'></div>
                    <span className='tag-text'>Today's</span>
                </div>
                
                <div className='sale-controls'>
                    <div className='title-timer-box'>
                        <h2 className='main-sale-title'>Flash Sales</h2>
                        <div className='countdown-timer'>
                            <div className='time-segment'>
                                <span className='unit-label'>Days</span>
                                <p className='digit-value'>{formatNumber(timeLeft.days)}</p>
                            </div>
                            <span className='time-divider'>:</span>
                            <div className='time-segment'>
                                <span className='unit-label'>Hours</span>
                                <p className='digit-value'>{formatNumber(timeLeft.hours)}</p>
                            </div>
                            <span className='time-divider'>:</span>
                            <div className='time-segment'>
                                <span className='unit-label'>Minutes</span>
                                <p className='digit-value'>{formatNumber(timeLeft.minutes)}</p>
                            </div>
                            <span className='time-divider'>:</span>
                            <div className='time-segment'>
                                <span className='unit-label'>Seconds</span>
                                <p className='digit-value'>{formatNumber(timeLeft.seconds)}</p>
                            </div>
                        </div>
                    </div>

                    <div className='slider-navigation'>
                        <button className='custom-prev-arrow'><HiArrowLeft /></button>
                        <button className='custom-next-arrow'><HiArrowRight /></button>
                    </div>
                </div>
            </div>

            <Swiper
                modules={[Navigation]}
                navigation={{ 
                    prevEl: '.custom-prev-arrow', 
                    nextEl: '.custom-next-arrow' 
                }}
                spaceBetween={30}
                slidesPerView={4.5}
                breakpoints={{
                    320: { slidesPerView: 1.2, spaceBetween: 15 },
                    640: { slidesPerView: 2.2, spaceBetween: 20 },
                    1024: { slidesPerView: 4.5, spaceBetween: 30 },
                }}
                className='products-slider'
            >
                {[...Phones, Phones[0]].map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className='product-item-card'>
                            <div className='card-image-area'>
                                <span className='promo-badge'>-40%</span>
                                <div className='action-icons-stack'>
                                    <button onClick={() => dispatch(addtoWishlist(item))} className='wishlist-trigger'><FaRegHeart /></button>
                                    <button onClick={() => navigate(`/SinglePage/${item.id}`)} className='quick-view-trigger'><LuEye /></button>
                                </div>
                                <img src={item.img} alt={item.img} className='main-item-img' />
                                <button className='overlay-cart-btn' onClick={() => dispatch(addToCart(item))}>Add To Cart</button>
                            </div>
                            <div className='card-content'>
                                <h3 className='item-brand-name'>{item.brand}</h3>
                                <div className='pricing-info'>
                                    <span className='new-price-tag'>${item.price}</span>
                                    <del className='old-price-tag'>${Math.round(Number(item.model) * 1.4)}</del>
                                </div>
                                <div className='rating-feedback'> 
                                    <div className='star-icons'>
                                        {[...Array(5)].map((_, i) => <IoStar key={i} color='#FFAD33' />)}
                                    </div>
                                    <span className='total-ratings'>(88)</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className='footer-action-area'>
                <button className='full-catalog-btn'>View All Products</button>
            </div>
        </section>
    );
};

export default Section2;