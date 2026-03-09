import React, { useState } from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Heart, ShoppingCart, User, ShoppingBag, LogOut } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Phones, Phones2, products } from "../../components/data/Phones";

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.shop.wishlist) || [];
  const cart = useSelector((state) => state.shop.cart) || [];

  const allProducts = [...Phones, ...Phones2, ...products];

  const filteredResults = allProducts.filter(item => {
    if (!searchQuery) return false;
    const modelName = item.model ? item.model.toLowerCase() : "";
    return modelName.includes(searchQuery.toLowerCase());
  }).slice(0, 8);

  return (
    <header className="main-header">
      <nav className="nav-container">
        <Link to="/home" className="logo">
          <h1>Exclusive</h1>
        </Link>
        
        <ul className="nav-links">
          <li><Link to='/home'>{t('nav.home')}</Link></li>
          <li><Link to='/Contact'>{t('nav.contact')}</Link></li>
          <li><Link to='/About'>{t('nav.about')}</Link></li>
          <li><Link to="/Signin">{t('nav.signUp')}</Link></li>
        </ul>

        <div className="nav-right">
          <div className="language-selector">
            <button onClick={() => i18n.changeLanguage('en')} className={i18n.language === 'en' ? 'active-lang' : ''}>EN</button>
            <button onClick={() => i18n.changeLanguage('ru')} className={i18n.language === 'ru' ? 'active-lang' : ''}>RU</button>
            <button onClick={() => i18n.changeLanguage('uz')} className={i18n.language === 'uz' ? 'active-lang' : ''}>UZ</button>
          </div>

          <div className="search-box">
            <input 
              type="text" 
              placeholder={t('nav.input')} 
              className="search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products" 
            />
            <div className="search-icon-wrapper">
              <Search size={20} aria-hidden="true" />
            </div>

            {searchQuery.length > 0 && (
              <div className="search-results-dropdown">
                {filteredResults.length > 0 ? (
                  filteredResults.map((item, index) => (
                    <div 
                      key={item.id || index} 
                      className="search-item-card"
                      role="button" 
                      tabIndex="0"
                      aria-label={`View ${item.model}`}
                      onClick={() => {
                        navigate(`/CardSingil/${item.id}`);
                        setSearchQuery(""); 
                      }}
                    >
                      <div className="search-image-wrapper">
                        {/* 1. SEO va Performance uchun img optimallash */}
                        <img src={item.img} alt={item.model} loading="lazy" width="50" height="50" />
                      </div>
                      <span className="search-item-name">{item.model}</span>
                    </div>
                  ))
                ) : (
                  <div className="search-no-results">Topilmadi</div>
                )}
              </div>
            )}
          </div>

          <div className="icons">
            {/* 2. Linklarga aria-label qo'shildi */}
            <Link to="/Wish" className="icon-item" aria-label={`Wishlist: ${wishlist.length} items`}>
              <Heart size={24} />
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </Link>
            <Link to="/Cartlist" className="icon-item" aria-label={`Cart: ${cart.length} items`}>
              <ShoppingCart size={24} />
              {cart.length > 0 && <span className="badge">{cart.length}</span>}
            </Link>
            
            <div className="user-section">
              {/* 3. Div o'rniga Button ishlatish yoki role="button" berish */}
              <button 
                className={`user-btn ${isOpen ? 'active-user' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="User menu"
                aria-expanded={isOpen}
              >
                <User size={24} />
              </button>
              
              {isOpen && (
                <div className="user-dropdown">
                  <Link to="/Accaunt" onClick={() => setIsOpen(false)}><User size={18} /> {t('account.manage')}</Link>
                  <Link to="/Orders" onClick={() => setIsOpen(false)}><ShoppingBag size={18} /> {t('account.orders')}</Link>
                  <Link to="/Signin" onClick={() => setIsOpen(false)}><LogOut size={18} /> Logout</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <hr className="header-line" />
    </header>
  );
};

export default Header;