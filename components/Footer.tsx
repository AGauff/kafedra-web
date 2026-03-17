export default function Footer() {
    return (
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__left">
            <div className="footer__logo">Kafedra</div>
            <p className="footer__tagline">Школа дизайна и мультимедиа</p>
            <div className="footer__social">
              <a href="https://t.me/kafedraschool" target="_blank" rel="noreferrer">Telegram</a>
              <a href="https://vk.com/kafedra.school" target="_blank" rel="noreferrer">VKontakte</a>
            </div>
          </div>
          <div className="footer__center">
            <a href="/programs">Курсы</a>
            <a href="/events">События</a>
            <a href="/mediateka">Медиатека</a>
          </div>
          <div className="footer__right">
            <p>ИП Кихтенко Роман Юрьевич</p>
            <p>ОГРНИП: 314526223400026</p>
            <p>ИНН: 526220855270</p>
            <a href="mailto:Info@kafedra.school">Info@kafedra.school</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2024 Kafedra</span>
          <div className="footer__docs">
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Публичная оферта</a>
            <a href="https://kafedra.school/official-info" target="_blank" rel="noreferrer">Сведения об образовательной организации</a>
          </div>
        </div>
      </footer>
    )
  }