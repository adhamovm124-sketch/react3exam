import React from 'react'
import hero from '../../assets/hero.webp'
import { useTranslation } from 'react-i18next';
import './Section10.css'

const Section10 = () => {
        const { t } = useTranslation();
    
  return (
    <section className='sec10'>
        <div className='sec10text'>
            <h1>{t('about.title')}</h1>
            <p>{t('about.description1')}</p>
            <p style={{marginTop: '24px'}}>{t('about.description2')}</p>
        </div>
        <img src={hero} alt={hero} />
    </section>
  )
}

export default Section10