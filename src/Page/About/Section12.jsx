import React from 'react';
import { Twitter, Instagram, Linkedin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Section12.css';
import hero1 from '../../assets/hero1.webp';
import hero2 from '../../assets/hero2.webp';
import hero3 from '../../assets/hero3.webp';

const Section12 = () => {
  const { t } = useTranslation();

  const teamMembers = [
    {
      id: 1,
      name: 'Tom Cruise',
      role: 'Founder & Chairman',
      image: hero1,
    },
    {
      id: 2,
      name: 'Emma Watson',
      role: 'Managing Director',
      image: hero2,
    },
    {
      id: 3,
      name: 'Will Smith',
      role: 'Product Designer',
      image: hero3,
    }
  ];

  return (
    <section className="section12">
      <div className="section12-container">
        {teamMembers.map((member) => (
          <div key={member.id} className="section12-card">
            <div className="section12-img-box">
              <img src={member.image} alt={member.name} />
            </div>
            <div className="section12-info">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <div className="section12-socials">
                <a href=""><Twitter size={20} /></a>
                <a href=""><Instagram size={20} /></a>
                <a href=""><Linkedin size={20} /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section12;