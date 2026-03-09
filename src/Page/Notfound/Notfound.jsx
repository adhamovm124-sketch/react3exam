import React from 'react'
import { useTranslation } from 'react-i18next';
import './Notfound.css'
import { Link } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Notfound = () => {
  let navigate = useNavigate()

  const { t } = useTranslation();
  return (
    <div>
        <div className='notfound-container'>
            <h1 className='notfound-title'>{t('notFound.title')}</h1>
            <p className='notfound-message'>{t('notFound.message')}</p>
            <button onClick={()=>navigate("/home")} className='back'>{t('notFound.homeButton')}</button>
            
        </div>
    </div>
  )
}

export default Notfound