import React, { useState } from 'react';
import './Accaunt1.css';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom'; 

const Accaunt1 = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState('Saidakbar');
  const [lastName, setLastName] = useState('Abdullayev');
  const [email, setEmail] = useState('saidakbar@gmail.com');
  const [address, setAddress] = useState('America');

  return (
    <div className="account-wrapper">
      <div className="account-container">
        <div className="account-header">
          <p className="breadcrumb">Home / <span>{t('account.manage')}</span></p>
          <p className="welcome-msg">
            {t('account.welcome')} <span className="user-name">Saidakbar Abdullayev</span>
          </p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="sidebar-section">
              <h3>{t('account.manage')}</h3>
              <ul>
                <li className="active">{t('account.myProfile')}</li>
                <li>Address Book</li>
                <li>My Payment Options</li>
              </ul>
            </div>
            <div className="sidebar-section">
              <h3>{t('account.orders')}</h3>
              <ul>
                <li>My Returns</li>
                <li>My Cancellations</li>
              </ul>
            </div>
          </aside>

          <main className="account-form-card">
            <h2 className="card-title">{t('account.title')}</h2>
            
            <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-grid">
                <div className="form-item">
                  <label>{t('account.firstName')}</label>
                  <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </div>
                <div className="form-item">
                  <label>{t('account.lastName')}</label>
                  <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-item">
                  <label>{t('account.email')}</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-item">
                  <label>{t('account.address')}</label>
                  <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
                </div>
              </div>

              <div className="password-section">
                <label>{t('account.passChanges')}</label>
                <div className="pass-inputs">
                  <input type="password" placeholder={t('account.currentPass')} />
                  <input type="password" placeholder={t('account.newPass')} />
                  <input type="password" placeholder={t('account.confPass')} />
                </div>
              </div>
              <div className="form-footer">
                <button 
                  type="button" 
                  className="btn-cancel" 
                  onClick={() => navigate('/home')}
                >
                  {t('account.cancel')}
                </button>
                <button type="submit" className="btn-save">{t('account.save')}</button>
              </div>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Accaunt1;