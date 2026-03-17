'use client'

import { useState } from 'react'

const modules = [
  {
    title: 'Модуль 1. Культурный опыт',
    video: 'https://kinescope.io/embed/2B8cQTcxqEgYvQqtBBQsna',
    lessons: [
      '→ Введение в историю мультимедиа',
      '→ Ключевые этапы развития технологий',
      '→ Влияние искусства и культуры на современные проекты',
    ],
    task: 'Задание: знакомство с группой и AI-инструментами',
  },
  {
    title: 'Модуль 2. Работа в студии',
    video: 'https://kinescope.io/embed/aqYQCSh7dfrhRrjPN1bFp4',
    lessons: [
      '→ Как устроены мультимедиа-проекты и современные студии',
      '→ Этапы создания мультимедиа-проектов',
      '→ Кто делает мультимедиа-проекты (структура департаментов)',
    ],
    task: 'Задание: анализ реального проекта. Вебинар: разбор проектов и коуч-сессия',
  },
  {
    title: 'Модуль 3. Обзор креативного отдела',
    video: 'https://kinescope.io/embed/scvGXczDRrEZ2v8A3RDhaa',
    lessons: [
      '→ Роль и задачи креативного департамента',
      '→ Работа с брифом',
      '→ Создание концепции и мудборда',
      '→ Сториборды и визуализации',
      '→ Разбор кейса реального проекта',
    ],
    task: 'Задание: анализ брифов, мудборд и концепция проекта. Вебинар: разбор идей и концептов',
  },
  {
    title: 'Модуль 4. Основы продюсирования',
    video: 'https://kinescope.io/embed/nGzEvkgYmAyfk83s6dgFyB',
    lessons: [
      '→ Роль продюсера в мультимедиа-проектах',
      '→ Коммуникация и управление командой',
      '→ Базовые инструменты и шаблоны документов',
    ],
    task: 'Задание: план реализации проекта, бюджет и распределение ролей. Вебинар: разбор рабочих процессов',
  },
  {
    title: 'Модуль 5. Обзор отдела производства',
    video: 'https://kinescope.io/embed/dgHELV14aNFrv33B2b2XG4',
    lessons: [
      '→ Роли и задачи продакшн-отдела',
      '→ Инструменты и процессы продакшена',
      '→ Разбор кейса реального проекта',
      '→ Практическое занятие с сетапом',
    ],
    task: 'Задание: видео-контент для LED-инсталляции по брифу. Вебинар: разбор продакшн-процессов',
  },
  {
    title: 'Модуль 6. Основы саунд-дизайна',
    video: 'https://kinescope.io/embed/tjtPTWyPEMkG9rQY3PpGvc',
    lessons: [
      '→ Роли и задачи звуковой команды',
      '→ Основы саунд-дизайна и этапы создания звуковой дорожки',
      '→ Программы и AI-инструменты для работы со звуком',
      '→ Практическое занятие в Ableton',
    ],
    task: 'Задание: озвучка ролика. Вебинар: работа со звуком и AI-инструментами',
  },
  {
    title: 'Модуль 7. Обзор технического отдела',
    video: 'https://kinescope.io/embed/u9QKQBM2umeEx5LQ7qi4mL',
    lessons: [
      '→ Роли и задачи технического департамента',
      '→ Оборудование: конструктив, свет, проекторы, лазеры, LED-панели',
      '→ Сетап и этапы его создания',
      '→ Обзоры инструментов: Resolume, Capture, Beyond, TouchDesigner',
    ],
    task: 'Задание: собрать и синхронизировать три сцены с видео, светом и лазерами',
  },
  {
    title: 'Итоговый проект',
    video: '',
    lessons: [
      '→ Формирование команд и выбор концепции',
      '→ Pre-Production: подготовка проекта',
      '→ Production: создание контента',
      '→ Offline-практика: настройка и реализация проекта в студии',
      '→ Post-Production: сборка презентации и защита проекта',
      '→ Финал: защита перед преподавателями',
    ],
    task: '',
  },
]

export default function Program() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="program">
      <h2 className="program__title">Программа</h2>
      <div className="program__list">
        {modules.map((m, i) => (
          <div key={i} className="program__item">
            <button
              className={`program__header ${open === i ? 'program__header--open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="program__item-title">{m.title}</span>
              <span className="program__icon">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (
              <div className="program__body">
                <div className="program__body-inner">
                  {m.video && (
                    <div className="program__video">
                      <iframe
                        src={m.video}
                        allow="autoplay; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  )}
                  <div className="program__content">
                    <div className="program__label">Лекции</div>
                    <ul className="program__lessons">
                      {m.lessons.map((l, j) => <li key={j}>{l}</li>)}
                    </ul>
                    {m.task && <p className="program__task">{m.task}</p>}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}