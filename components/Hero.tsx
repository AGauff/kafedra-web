export default function Hero() {
    return (
      <section className="hero">
        <div className="hero__left">
          <div className="hero__label">Базовый курс кафедры</div>
          <p className="hero__desc">
            Разберёшься, как выстроена работа мультимедиа-студии — от креативного отдела до технического. Курс одинаково полезен тем, кто только входит в индустрию, и тем, кто хочет выстроить системное понимание.
          </p>
          <div className="hero__stats">
            <div className="hero__stat">Онлайн и офлайн</div>
            <div className="hero__stat">2.5 месяца</div>
            <div className="hero__stat">от 78 000 ₽</div>
          </div>
          <a href="#order" className="hero__btn">Записаться на курс</a>
        </div>
        <div className="hero__media">
          <video autoPlay muted loop playsInline>
            <source src="https://kinescope.io/6KZ8uWbB1kkwEDYeAzUGdQ/1080p" type="video/mp4" />
          </video>
        </div>
      </section>
    )
  }