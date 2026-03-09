import React from 'react';
import { useTranslation } from 'react-i18next';
import './Header2.css';

const Header2 = () => {
    const { t, i18n } = useTranslation();

    return (
        <div className="header1-top-bar">
            <div className="header1-container">
                <div className="header1-content">
                    <p className="header1-sale-text">
                        {t('top_bar_sale_text')}
                        <a href="#" className="header1-shop-now"> {t('shopNow')}</a>
                    </p>
                </div>

                {/* <div className='salom'>
                    <button onClick={() => i18n.changeLanguage("en")}>eng</button>
                    <button onClick={() => i18n.changeLanguage("ru")}>rus</button>
                    <button onClick={() => i18n.changeLanguage("uz")}>uzb</button>
                </div> */}
            </div>
        </div>
    );
};

export default Header2;