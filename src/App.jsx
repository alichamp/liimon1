import { useState } from 'react'
import TripModal from './components/TripModal.jsx'
import styles from './App.module.css'

const trips = [
  { name: 'Карелия', detail: 'Леса, озёра и северная тишина', days: '5 дней', price: 'от 24 900 ₽', image: 'photo-1511497584788-876760111969', tone: 'forest' },
  { name: 'Сочи', detail: 'Горы встречаются с морем', days: '7 дней', price: 'от 31 500 ₽', image: 'photo-1602002418082-a4443e081dd1', tone: 'sea' },
  { name: 'Алтай', detail: 'Большое путешествие к природе', days: '6 дней', price: 'от 28 700 ₽', image: 'photo-1500530855697-b586d89ba3ee', tone: 'mountain' },
]

export default function App() {
  const [selectedTrip, setSelectedTrip] = useState(null)

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.logo} href="#top" aria-label="Limon — на главную"><span>●</span> limon</a>
        <nav className={styles.nav} aria-label="Главное меню">
          <a href="#trips">Направления</a><a href="#about">О нас</a>
        </nav>
        <a className={styles.phone} href="tel:+78005553535">8 800 555-35-35</a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>ПУТЕШЕСТВИЯ БЛИЖЕ, ЧЕМ КАЖЕТСЯ</p>
          <h1>Найди своё<br /><em>место силы</em></h1>
          <p className={styles.intro}>Собрали маршруты, в которые хочется отправиться прямо сейчас.</p>
          <a className={styles.primary} href="#trips">Выбрать путешествие <span>↗</span></a>
        </div>
        <div className={styles.heroImage} role="img" aria-label="Солнечный горный пейзаж">
          <div className={styles.sticker}>новые<br />впечатления<br /><b>уже рядом</b></div>
          <span className={styles.imageNote}>01 / БЛИЖЕ К ПРИРОДЕ</span>
        </div>
      </section>

      <section className={styles.trips} id="trips">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>ВЫБИРАЙ СВОЁ</p><h2>Куда отправимся?</h2></div>
          <p>Небольшие группы, продуманные маршруты<br />и впечатления, которые остаются с тобой.</p>
        </div>
        <div className={styles.cards}>
          {trips.map((trip, index) => (
            <article className={styles.card} key={trip.name}>
              <div className={`${styles.cardImage} ${styles[trip.tone]}`} style={{ backgroundImage: `url(https://images.unsplash.com/${trip.image}?auto=format&fit=crop&w=1000&q=85)` }}>
                <span className={styles.cardNumber}>0{index + 1}</span>
                <span className={styles.days}>{trip.days}</span>
              </div>
              <div className={styles.cardBody}>
                <div><h3>{trip.name}</h3><p>{trip.detail}</p></div>
                <div className={styles.cardFooter}><b>{trip.price}</b><button className={styles.roundButton} onClick={() => setSelectedTrip(trip)} aria-label={`Подробнее о путешествии: ${trip.name}`}>↗</button></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.about} id="about"><span>✳</span><p>Мы верим, что лучшие истории начинаются с простого: <b>«Поехали?»</b></p></section>
      <footer className={styles.footer}><a className={styles.logo} href="#top"><span>●</span> limon</a><p>Твоя следующая история начинается здесь.</p><small>© Limon, 2026</small></footer>
      {selectedTrip && <TripModal trip={selectedTrip} onClose={() => setSelectedTrip(null)} />}
    </main>
  )
}
