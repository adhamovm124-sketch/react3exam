import React, { useState } from 'react';
import axios from 'axios';
import { Phone, Mail, Section } from 'lucide-react';
import { toast } from "react-toastify";
import './Section9.css';
import { useTranslation } from 'react-i18next';

const Section9 = () => {
      const { t } = useTranslation();
  

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const botToken = "8688671013:AAFt7XvaWWtSa31W_B56KWEdYyN-3zemU6g";
  const chatId = "368823396";

  const xabarYuborish = async (e) => {
    e.preventDefault();

    const text = `
      Yangi xabar:
      Ism: ${name}
      Email: ${email}
      Tel: ${phone}
      Xabar: ${message}
    `;

    try {
      const response = await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        chat_id: chatId,
        text: text,
      });

      if (response.status === 200) {
        toast.success("Xabaringiz yuborildi!");
        setName(''); setEmail(''); setPhone(''); setMessage('');
      }
    } catch (error) {
      toast.error("Xatolik yuz berdi!");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-konteyner">
        
        <div className="info-blok">
          <div className="info-qator">
            <div className="qizil-aylana"><Phone size={20} color="white" /></div>
            <h3>{t('contact.call1')}</h3>
            <p>{t('contact.call2')}</p>
            <p>{t('contact.call3')}</p>
          </div>
          <hr />
          <div className="info-qator">
            <div className="qizil-aylana"><Mail size={20} color="white" /></div>
            <h3>{t('contact.write1')}</h3>
            <p>{t('contact.write2')}</p>
            <p>{t('contact.write3')}</p>
            <p>{t('contact.write4')}</p>
          </div>
        </div>

        <form className="contact-forma" onSubmit={xabarYuborish}>
          <div className="inputlar-qatori">
            <input type="text" placeholder={t('tg.name')} value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="email" placeholder={t('tg.email')} value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="text" placeholder={t('tg.phone')} value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>
          <textarea placeholder={t('tg.message')} rows="8" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
          <div className="tugma-joyi">
            <button type="submit">{t('tg.button')}</button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default Section9;