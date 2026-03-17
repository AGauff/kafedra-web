const steps = [
    {
      title: 'Теория',
      desc: 'Каждую неделю — новый модуль о работе одного из департаментов студии. Лекции, разборы реальных кейсов и задания для закрепления.',
      type: 'image',
      src: 'https://optim.tildacdn.com/tild6261-3738-4139-a664-636438333737/-/cover/426x420/center/top/-/format/webp/__2026-03-16_173339.png.webp',
    },
    {
      title: 'Вебинары',
      desc: 'Живые встречи с практиками индустрии. Разбираете задания, задаёте вопросы и получаете фидбэк от людей, которые делают проекты прямо сейчас.',
      type: 'video',
      src: 'https://kinescope.io/embed/azybJkcZWrCy3ojZXc75Mu?autoplay=1&muted=1&loop=1&controls=0',
    },
    {
      title: 'Практика',
      desc: 'Офлайн-работа на технической базе dreamlaser. Собираете сетап, работаете с реальным оборудованием и применяете всё, что изучили в теории.',
      type: 'video',
      src: 'https://kinescope.io/embed/2jNvjTaEuP3BUP9p45tYAm?autoplay=1&muted=1&loop=1&controls=0',
    },
    {
      title: 'Финальный проект',
      desc: 'Командная работа над проектом по реальному брифу — от концепции до защиты перед экспертами. Готовый кейс для портфолио.',
      type: 'image',
      src: 'https://optim.tildacdn.com/tild3331-3836-4837-b132-366161356333/-/cover/407x420/center/top/-/format/webp/learnin01.jpg.webp',
    },
  ]
  
  export default function Learning() {
    return (
      <section className="learning">
        <h2 className="learning__title">Как проходит обучение</h2>
        <div className="learning__grid">
          {steps.map((s) => (
            <div key={s.title} className="learning__card">
              {s.type === 'image' ? (
                <img src={s.src} alt={s.title} className="learning__photo" />
              ) : (
                <iframe
                  src={s.src}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="learning__iframe"
                />
              )}
              <div className="learning__overlay" />
              <div className="learning__text">
                <div className="learning__card-title">{s.title}</div>
                <p className="learning__card-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }