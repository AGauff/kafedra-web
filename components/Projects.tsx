const projects = [
    { id: 'dxrXkn5piotoBepzDeVfua', title: 'Semiotic Pulse', desc: 'Знания из первых рук от профессионалов, работающих над крупными проектами' },
    { id: 'eTwtaUUQzXy6Tp7YRdkYoR', title: 'Forest resonance', desc: 'Фидбэк от спикеров и наставников, комментарии в реальном времени' },
    { id: 'n4tSSrU5BH7k3Ebxn3wi8n', title: 'Intervals Festival', desc: 'Лучшие финальные проекты имеют возможность попасть на фестиваль' },
    { id: 'q1nFJwbCzNkTmFxQMjtWs9', title: 'Погружение в реальную среду', desc: 'Финальный проект на базе dreamlaser — реальный опыт для портфолио' },
    { id: 's5y6KpgKrTTPGnnu7HkkdL', title: 'Командная работа над проектом', desc: 'Проходите путь создания мультимедиа-проекта вместе с другими участниками' },
    { id: 'aWK1GFw5RLBb4Hu24SBumB', title: 'Финальный проект для портфолио', desc: 'Создаёте собственную работу для портфолио и публичных площадок' },
  ]
  
  export default function Projects() {
    return (
      <section className="projects">
        <h2 className="projects__title">Финальные проекты студентов</h2>
        <div className="projects__grid">
          {projects.map((p) => (
            <div key={p.id} className="projects__card">
              <iframe
                src={`https://kinescope.io/embed/${p.id}?autoplay=1&muted=1&loop=1&controls=0`}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
              <div className="projects__overlay" />
              <div className="projects__text">
                <div className="projects__card-title">{p.title}</div>
                <div className="projects__card-desc">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }