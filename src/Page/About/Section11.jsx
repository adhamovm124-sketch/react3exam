import React from 'react'
import { useTranslation } from 'react-i18next'
import Services from '../../assets/Services.webp'
import Services2 from '../../assets/Services2.webp'
import Services3 from '../../assets/Services3.webp'
import Services4 from '../../assets/Services4.webp'

import './Section11.css'

const Section11 = () => {
  const { t } = useTranslation();

  return (
    <section className='cardwr'>
        <div className='card'>
            <img src={Services} alt={Services} />
            <h1>{t('aboutcard.title1')}</h1>
            <h2>{t('aboutcard.description1')}</h2>
        </div>
        <div className='card' style={{backgroundColor: '#ff3d3d'}}>
            <img src={Services2} alt={Services2} />
            <h1>{t('aboutcard.title2')}</h1>
            <h2>{t('aboutcard.description2')}</h2>
        </div>
        <div className='card'>
            <img src={Services3} alt={Services3} />
            <h1>{t('aboutcard.title3')}</h1>
            <h2>{t('aboutcard.description3')}</h2>
        </div>
        <div className='card'>
            <img src={Services4} alt={Services4} />
            <h1>{t('aboutcard.title4')}</h1>
            <h2>{t('aboutcard.description4')}</h2>
        </div>
    </section>
  )
}

export default Section11