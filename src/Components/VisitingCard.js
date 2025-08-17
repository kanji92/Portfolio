import React from 'react';
// Импорт изображений
import Logo from '../Assets/profile.png';
import Igor from '../Assets/Igor.png';
import DefaultLogo from '../Assets/DefaultLogo.png';
import whatsapp from '../Assets/image_321f3e4f.png';
import telegramIcon from '../Assets/image_428d9209.png';
import phone from '../Assets/phoneee.png';

// Импорт CSS для стилизации компонента
import './VisitingCard.css';

const VisitingCard = () => {
  return (
    <div>
        <div className="flex-box-container">
          <div className="vertical-button-container">
            <div className="center-aligned-column-container">
              <p className="predstavlenie">Представление</p>
            </div>
          </div>
          <div className="purple-box" />
        </div>

          <div className="profile-card1">
            <div className="intro-text-container">
                <p className="majestic-heading">
                  Исэнмесез, дорогие друзья!
                  <br />
                  <br />
                  <br />
                  ...И это, пожалуй, всё, что я запомнил за 10 лет
                  
                  <br /> жизни в республике: “тюбитеек и чак чака”.
                  <br />
                  <br />
                  <br />
                  Давайте знакомиться.
                  <br />
                </p>
            </div>
            <div className='Image'>
            <img src={Logo} />
          </div>
          </div>

          <div className="personal-card">
            <p className="standout-heading2">Зовут меня</p>
            <img src={Igor}/>
            <p className="hero-text">и это моя первая визитка!</p>
            <br />
          </div>

        <div className="project-button-container">
          <div className="profile-card" />
          <div className="profile-section">
            <div className="self-intro-button-container">
              <p className="OSEBE"> О себе</p>
            </div>
          </div>
        </div>

    <div className="content-wrapper1">
      <p className="hero-text-block">
        <br />
        Наверное, стоит начать с простого. <br />
        <br />
        После упомянутых 10 лет жизни в Татарстане, следующие 15 <br />
        будут посвящены главному делу жизни - инженерному. <br />
        И, думаю, мне есть что отметить за этот период.
        <br />
        <br />
      </p>

      <div className="enterprise-journey-section">
        <div className="green-box-card-content">
          <p className="majestic-text-block1">
            Был посещён не один десяток предприятий нашей славной области.
          </p>
        </div>
        <div className="green-box-card-content">
          <p className="majestic-text-block1">
            <br />
            Посмотрены интереснейшие точки северной части страны.
          </p>
        </div>
        <div className="green-box-card-content">
          <p className="majestic-text-block1">
            Введены в эксплуатацию реализованные проекты, облегчающие жизнь людям на этих самых предприятиях.
          </p>
        </div>
      </div>
    </div>



      <div className="content-wrapper10">                        
        <p className="hero-text-block10">
          <br />
        Продолжаем начатое простое. <br />
        Увлечения. Их есть у меня. <br /> Немного, но они есть!
        <br />
        <br />
        </p>
  <div className="enterprise-journey-section10">
    <div className="green-box-card-content">
      <p className="majestic-text-block1">
        Футбол. В&nbsp; самых разных проявлениях. От походов на стадион до компьютерных видеоигр.
      </p>
    </div>

    <div className="green-box-card-content">
      <p className="majestic-text-block1">
        Музыка. Музыкальные инструменты. Различные звуки.
      </p>
    </div>

    <div className="green-box-card-content">
      <p className="majestic-text-block1">
        История. Личности в ней и события.
      </p>
    </div>
  </div>

  <div style={{ marginTop: '20px' }}>
    <p className="standout-heading1">
      В своей основе, эти вещи очень разбавляют рабочие будни.
      <br />
      <br />
    </p>
  </div>
      
  </div>
          <div className="project-button-container">
            <div className="project-gallery-button-container1">
              <p className="PROJECTS">Проекты</p>
            </div>
            <div className="project-gallery-button-container" />
          </div>

          <div className="vertical-centered-column-container">
            <div className="dashboard-layout-container">
              <div className="hierarchical-text-container">
                <div className="dispatcher-shield-container">
                  {/* <img src={dispatcher}/> */}
                  <div className="dispatcher-panel-style">
                    <p className="dispatcher-info-heading">
                      Диспетчерский щит №1. (г. Пермь)
                    </p>
                  </div>
                </div>
              </div>
              <div className="hierarchical-text-container">
                <div className="dispatcher-shield-container1">
                  <div className="dispatcher-panel-style">
                    <p className="dispatcher-info-heading">
                      Диспетчерский щит № 2&nbsp; (г. Пермь)
                    </p>
                  </div>
                </div>
              </div>
              <div className="hierarchical-text-container">
                <div className="telemechanics-stand">
                  <div className="dispatcher-panel-style">
                    <p className="dispatcher-info-heading">
                      Стойка телемеханики&nbsp; (г. Норильск)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-layout-container">
              <div className="hierarchical-text-container">
                <div className="control-panel-container1">
                  <div className="control-panel-container">
                    <p className="purple-heading-text-style">
                      Шкаф управления тележкой. <br /> (г. Вологодонск)
                    </p>
                  </div>
                </div>
              </div>
              <div className="hierarchical-text-container">
                <div className="crane-control-cabin-st-petersburg">
                  <p className="crane-control-panel-text-style">
                    Кабина управления краном. <br /> (г. Санкт- Петербург)
                  </p>
                </div>
              </div>
              <div className="hierarchical-text-container">
                <div className="data-tracking-system-style">
                  <div className="data-tracking-container">
                    <p className="data-record-title">
                      Система учёта данных. <br /> (г. Норильск)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <div className="project-button-container">
          <div className="profile-card" />
          <div className="profile-section">
            <div className="contact-info-button-container">
              <p className="CONTACTS">Контакты</p>
            </div>
          </div>
        </div>

        <div className="flex-column-container">
          <div className="purple-box-container"
          style={{backgroundImage: `url(${phone})`}}>
            <div className="flex-container-with-images">
              <img
                src={whatsapp}
                className="image-container-with-border-radius1"
                alt="Изображение 1"
              />
              <img
                src={telegramIcon}
                className="image-container-with-border-radius"
                alt="Изображение 2"
              />
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default VisitingCard;