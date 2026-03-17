export default function Header() {
    return (
      <>
        <div className="header__brand">
          <img
            src="https://static.tildacdn.com/tild3164-3064-4331-a265-363939613865/21231Group_208732990.svg"
            alt="Kafedra"
          />
        </div>
        <header className="header">
          <a href="/" className="header__logo">
            <img src="https://thb.tildacdn.com/tild6531-3832-4134-a462-323131386165/-/resize/40x/Group_514.png" alt="k" />
          </a>
          <nav className="header__nav">
            <a href="/programs">Курсы</a>
            <a href="/events">События</a>
            <a href="/mediateka">Медиатека</a>
          </nav>
        </header>
      </>
    )
  }