const plans = [
    {
      name: 'Online intensive',
      price: '88 000',
      oldPrice: '128 000',
      desc: 'Полностью дистанционное обучение. Подходит, если удобно учиться удалённо и не требуется офлайн-практика.',
      features: [
        '7 онлайн-вебинаров со спикерами',
        'Записи всех лекций',
        'Поддержка в учебном чате',
        'Работа над финальным проектом в группе',
        'Онлайн-защита проекта перед экспертами',
        'Методички и гайды для дальнейшей работы',
        'Готовый кейс для портфолио',
      ],
      payUrl: '#',
      installmentUrl: 'https://t.me/annas0k0l0va?text=Хочу оформить рассрочку на Multimedia Foundation',
      highlight: false,
    },
    {
      name: 'Оптимальный',
      price: '128 000',
      oldPrice: '',
      desc: 'Онлайн-обучение + офлайн-практика на базе dreamlaser. Подходит, если хотите сразу применить знания в реальных условиях.',
      features: [
        'Все опции из Онлайн-тарифа, плюс:',
        'Офлайн-практика на технической базе dreamlaser',
        'Участие на фестивале Intervals с финальным проектом',
        'Живые вебинары с практиками индустрии',
        'Реальный кейс в портфолио',
      ],
      payUrl: '#',
      installmentUrl: 'https://t.me/annas0k0l0va?text=Хочу оформить рассрочку на Multimedia Foundation',
      highlight: true,
    },
  ]
  
  export default function Pricing() {
    return (
      <section className="pricing" id="tariffs">
        <h2 className="pricing__title">Форматы и стоимость обучения</h2>
        <div className="pricing__grid">
          {plans.map((p) => (
            <div key={p.name} className={`pricing__card ${p.highlight ? 'pricing__card--highlight' : ''}`}>
              <div className="pricing__card-top">
                <div className="pricing__name">{p.name}</div>
                <div className="pricing__price">
                  {p.price} <span>₽</span>
                  {p.oldPrice && <span className="pricing__old">{p.oldPrice} ₽</span>}
                </div>
                <p className="pricing__desc">{p.desc}</p>
              </div>
              <ul className="pricing__features">
                {p.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
              <div className="pricing__actions">
                <a href={p.payUrl} className="pricing__btn">Оплатить</a>
                <a href={p.installmentUrl} className="pricing__installment" target="_blank" rel="noreferrer">Оформить рассрочку</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }