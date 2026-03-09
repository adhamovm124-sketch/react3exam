import React from 'react'
import { useTranslation } from 'react-i18next'
import './Section13.css'
import ser1 from '../../assets/ser1.webp'
import ser2 from '../../assets/ser2.webp'
import ser3 from '../../assets/ser3.webp'

const Section13 = () => {
  const { t } = useTranslation();

  return (
    <section className='sec13'>
        <div className='sec13-item'>
            <img src={ser1} alt="" />
            <h1>{t('section13.title1')}</h1>
            <h2>{t('section13.description1')}</h2>
        </div>
        <div className='sec13-item'>
            <img src={ser2} alt="" />
            <h1>{t('section13.title2')}</h1>
            <h2>{t('section13.description2')}</h2>
        </div>
        <div className='sec13-item'>
            <img src={ser3} alt="" />
            <h1>{t('section13.title3')}</h1>
            <h2>{t('section13.description3')}</h2>
        </div>
    </section>
  )
}

export default Section13
