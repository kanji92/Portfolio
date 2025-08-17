import React from 'react';

// Импорт изображений
// import bТgImage from '../assets/Image 11.png';
// Импорт изображений
import Logo from '../Assets/profile.png';
import Igor from '../Assets/Igor.png';
import DefaultLogo from '../Assets/DefaultLogo.png';
import dispatcher from '../Assets/dispatcher-shield-container.png';
import whatsapp from '../Assets/image_321f3e4f.png';
import telegramIcon from '../Assets/image_428d9209.png';
import phone from '../Assets/phoneee.png';

// Импорт CSS для стилизации компонента
import './VisitingCard.css';

const Contakts = () => {
 return (
    <div className="flex-box-container">
        <div className="profile-card" />
        <div className="profile-section">
          <div className="contact-info-button-container">
            <p className="CONTACTS">Контакты</p>
            {/* PLACEHOLDER - Button Component detected here. Go to "React Code" via right click menu to see code generated */}
          </div>
        </div>
      </div>
  );
};
export default Contakts;