import React from 'react'
import "./Section3.css"
import { useTranslation } from 'react-i18next';
import phone from "../../assets/phone.webp"
import computer from "../../assets/computer.webp"
import smartwatch from "../../assets/smartwatch.webp"
import camera from "../../assets/camera.webp"
import headphone from "../../assets/headphone.webp"
import gamepad from "../../assets/gamepad.webp"
const Section3 = () => {
        const { t } = useTranslation();
    

  return (
    <section>
        <div className='Category'>
            <div className="orange"></div>
            <h3>{t("Category.category")}</h3>
        </div>
        <div style={{marginLeft:"185px", marginTop:"20px", fontWeight:"600", color:"#000000", fontSize:"26px", fontFamily:"inter"}}>
            <h1>{t("Category.browse")}</h1>
        </div>
        <div className="containerhome">
            <div className='homecard'>
                <img src={phone} alt={phone} />
                <h2>Phones</h2>
            </div>
            <div className='homecard'>
                <img src={computer} alt={computer} />
                <h2>Computers</h2>
            </div>
            <div className='homecard'>
                <img src={smartwatch} alt={smartwatch} />
                <h2>SmartWatch</h2>
            </div>
            <div className='homecard' style={{background:"#DB4444", }}>
                <img src={camera} alt={camera} />
                <h2 style={{color:"white"}}>Camera</h2>
            </div>
            <div className='homecard'>
                <img src={headphone} alt={headphone} />
                <h2>HeadPhones</h2>
            </div>
            <div className='homecard'>
                <img src={gamepad} alt={gamepad} />
                <h2>Gaming</h2>
            </div>
        </div>
    </section>
  )
}

export default Section3