import React from 'react'
import { useTranslation } from "react-i18next";
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import './Section1.css'
import swiper from "../../assets/swiper.webp"

const Section1 = () => {
    const { t } = useTranslation();
    
  return (
    <section className='sec1'>
        <div className='sec1text'>
            <h1>{t("Section1.women")}</h1>
            <h1>{t("Section1.men")}</h1>
            <h1>{t("Section1.electronics")}</h1>
            <h1>{t("Section1.home")}</h1>
            <h1>{t("Section1.medicine")}</h1>
            <h1>{t("Section1.sports")}</h1>
            <h1>{t("Section1.baby")}</h1>
            <h1>{t("Section1.groceries")}</h1>
            <h1>{t("Section1.health")}</h1>
        </div>
        <div>
      <Swiper 
        pagination={true} 
        autoplay={{ 
          delay: 2000, 
          disableOnInteraction: false 
        }} 
        modules={[Pagination, Autoplay]} 
        className="mySwiper"
      >
        <SwiperSlide><img src={swiper} alt={swiper} /></SwiperSlide>
        <SwiperSlide><img src={swiper} alt={swiper} /></SwiperSlide>
        <SwiperSlide><img src={swiper} alt={swiper} /></SwiperSlide>
        <SwiperSlide><img src={swiper} alt={swiper} /></SwiperSlide>
        <SwiperSlide><img src={swiper} alt={swiper} /></SwiperSlide>
      </Swiper>
    </div>
    </section>
  )
}

export default Section1