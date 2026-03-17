'use client'

import { useState } from 'react'

const speakers = [
  {
    name: 'Роман Кихтенко',
    role: 'Куратор курса, продакшн директор Kafedra',
    photo: 'https://optim.tildacdn.com/tild6365-3035-4161-b233-666135646334/-/cover/144x144/center/center/-/format/webp/Roma.jpg',
    video: 'https://kinescope.io/embed/iH8o1xEWnvb8ijfg46qGwn',
  },
  {
    name: 'Борис Кислицин',
    role: 'Креативный директор Pitch и SILA SVETA',
    photo: 'https://optim.tildacdn.com/tild3664-6665-4932-b830-366330613666/-/cover/144x144/center/center/-/format/webp/Boris.jpg',
    video: '',
  },
  {
    name: 'Антон Колодяжный',
    role: 'Креативный директор студии dreamlaser',
    photo: 'https://optim.tildacdn.com/tild3736-6433-4635-a435-646330336166/-/cover/144x144/center/center/-/format/webp/photo.jpg',
    video: '',
  },
  {
    name: 'Анастасия Мендела',
    role: 'Операционный директор, продюсер студии dreamlaser',
    photo: 'https://optim.tildacdn.com/tild3865-6263-4064-b262-613737323335/-/cover/144x144/center/center/-/format/webp/2L4270084_1.jpg',
    video: 'https://kinescope.io/embed/d4c7PFPnPsjJS7EYDRLS6J',
  },
  {
    name: 'Анна Яковлева',
    role: 'Продакшн директор, супервайзер, моушен-дизайнер студии dreamlaser',
    photo: 'https://optim.tildacdn.com/tild6531-6165-4166-b830-353062306231/-/cover/144x144/center/center/-/format/webp/L4270699_1_1.jpg',
    video: 'https://kinescope.io/embed/7ikobu2LZuvVdmZTFZptM5',
  },
  {
    name: 'Алекс Зарипов',
    role: 'Композитор и саунд-дизайнер',
    photo: 'https://optim.tildacdn.com/tild6133-3835-4734-a232-646534333231/-/cover/144x144/center/center/-/format/webp/Alex.jpg',
    video: '',
  },
  {
    name: 'Макс Павлов',
    role: 'Системный инженер по свету, видеоинженер студии dreamlaser',
    photo: 'https://optim.tildacdn.com/tild6561-6630-4364-a437-393964316334/-/cover/144x144/center/center/-/format/webp/noroot.png',
    video: '',
  },
  {
    name: 'Даниил Радченко',
    role: 'Технический директор, видеоинженер студии dreamlaser',
    photo: 'https://optim.tildacdn.com/tild3238-6233-4665-b835-653066306432/-/cover/144x144/center/center/-/format/webp/Daniil.jpg',
    video: 'https://kinescope.io/embed/k31Xbr63vKmUpSHwApwt22',
  },
]

export default function Speakers() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null)

  return (
    <section className="speakers">
      <h2 className="speakers__title">Команда спикеров</h2>
      <p className="speakers__desc">Наши спикеры — практикующие специалисты с большим опытом работы в мультимедиа. Их знания и профессионализм помогут вам освоить востребованные навыки для успешной работы в индустрии.</p>
      <div className="speakers__grid">
        {speakers.map((s) => (
          <div
            key={s.name}
            className={`speakers__card ${s.video ? 'speakers__card--clickable' : ''}`}
            onClick={() => s.video && setActiveVideo(s.video)}
          >
            <div className="speakers__photo-wrap">
              <img src={s.photo} alt={s.name} className="speakers__photo" />
              {s.video && <div className="speakers__play">▶</div>}
            </div>
            <div className="speakers__name">{s.name}</div>
            <div className="speakers__role">{s.role}</div>
          </div>
        ))}
      </div>

      {activeVideo && (
        <div className="speakers__modal" onClick={() => setActiveVideo(null)}>
          <div className="speakers__modal-inner" onClick={(e) => e.stopPropagation()}>
            <button className="speakers__modal-close" onClick={() => setActiveVideo(null)}>✕</button>
            <iframe
              src={`${activeVideo}?autoplay=1`}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="speakers__modal-video"
            />
          </div>
        </div>
      )}
    </section>
  )
}