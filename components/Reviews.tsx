const reviews = [
    {
      name: 'Александра Прончук',
      role: 'Линейный продюсер, ТНТ',
      photo: 'https://files.salebot.pro/uploads/file_item/file/554404/Mask_group__1_.png',
      text: 'Курс стал для меня мощным мультимедиа-апдейтом. Практика на готовом сетапе позволила видеть процесс физически и точнее выстраивать коммуникацию с командой. К финалу появился осознанный запрос глубже освоить графические инструменты — чтобы выходить в проекты не только как продюсер, но и как полноценный художник.',
    },
    {
      name: 'Максим Тепаев',
      role: 'Технический директор мероприятий, основатель RIG RU',
      photo: 'https://optim.tildacdn.com/tild6364-6366-4361-a237-626366386464/-/cover/144x144/center/center/-/format/webp/Frame_129.png',
      text: 'Для меня это был первый опыт обучения в этом направлении, хотя всю сознательную жизнь работал в смежных с мультимедиа сферах. В голове сложилась полноценная структура мультимедийной студии и взаимодействия между отделами.',
    },
    {
      name: 'Лена Зарубина',
      role: 'Разработчик баз данных',
      photo: 'https://optim.tildacdn.com/tild3335-3936-4135-b963-646638393263/-/cover/144x144/center/center/-/format/webp/Frame_128.png',
      text: 'Это был такой эксперимент, который удался. Мой бэкграунд связан с другой сферой, и в роли продюсера я была первый раз. Курс дал толчок — нужно обязательно продолжать. Очень душевная атмосфера всю дорогу.',
    },
    {
      name: 'Ангелина Тонконог',
      role: 'Мультимедиа-художник, продакт-менеджер LYM',
      photo: 'https://files.salebot.pro/uploads/file_item/file/554404/Mask_group.png',
      text: 'Если думали взять курс — берите, определённый рекомендосьён. В первый раз встречаю такой проработанный учебный материал, возможность практики на площадке и коуч-сессии.',
    },
    {
      name: 'Юлия Левченко',
      role: 'Начинающий мультимедиа художник',
      photo: 'https://optim.tildacdn.com/tild6431-3263-4339-b763-666163633831/-/cover/144x144/center/center/-/format/webp/__2025-10-31_183020.png',
      text: 'Супер крутой формат, где подача информации отлично воспринимается. Атмосфера очень тёплая и поддерживающая — когда не было понимания как делать задание, все ребята и преподаватели помогали.',
    },
    {
      name: 'Полина Сюрина',
      role: 'Исполнительный продюсер, основатель «май»',
      photo: 'https://files.salebot.pro/uploads/file_item/file/554404/Mask_group__2_.png',
      text: 'Было непросто, часто не хватало времени. Но опыт определённо был полезен. Больше всего понравилось, что нас обучали опытные специалисты из индустрии — практики, а не теоретики.',
    },
  ]
  
  export default function Reviews() {
    return (
      <section className="reviews">
        <h2 className="reviews__title">Студенты о курсе</h2>
        <div className="reviews__grid">
          {reviews.map((r) => (
            <div key={r.name} className="reviews__card">
              <div className="reviews__header">
                <div className="reviews__info">
                  <div className="reviews__name">{r.name}</div>
                  <div className="reviews__role">{r.role}</div>
                </div>
                <img src={r.photo} alt={r.name} className="reviews__photo" />
              </div>
              <p className="reviews__text">{r.text}</p>
              <button className="reviews__more">Читать далее</button>
            </div>
          ))}
        </div>
      </section>
    )
  }