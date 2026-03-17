export default function Community() {
    return (
      <section className="community">
        <div className="community__inner">
          <div className="community__left">
            <div className="community__label">Комьюнити</div>
            <h2 className="community__heading">
              Не только курс, но и <br /><em>сообщество</em>
            </h2>
            <p className="community__desc">
              После курса вы становитесь частью закрытого комьюнити выпускников и практикующих специалистов индустрии — объединённых общим делом и готовых помогать друг другу расти.
            </p>
            <ul className="community__list">
              <li>Поиск команды для фестивалей и проектов</li>
              <li>Студии, которые ищут таланты внутри комьюнити</li>
              <li>Регулярные встречи и разговоры с практиками индустрии</li>
            </ul>
            <a href="#tariffs" className="community__btn">Выбрать тариф</a>
          </div>
          <div className="community__right">
            <img
              src="https://static.tildacdn.com/tild6535-3864-4762-a530-333165386162/354410009_1.jpg"
              alt="Комьюнити Кафедры"
            />
          </div>
        </div>
      </section>
    )
  }