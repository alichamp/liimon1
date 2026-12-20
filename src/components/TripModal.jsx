import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './TripModal.module.css'

export default function TripModal({ trip, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div className={styles.backdrop} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="trip-title">
        <button className={styles.close} onClick={onClose} aria-label="Закрыть окно">×</button>
        <p className={styles.eyebrow}>ТВОЁ СЛЕДУЮЩЕЕ ПУТЕШЕСТВИЕ</p>
        <div className={styles.icon}>✳</div>
        <h2 id="trip-title">Поехали в {trip.name}?</h2>
        <p className={styles.description}>{trip.detail}. Мы расскажем о маршруте и поможем подобрать удобные даты.</p>
        <div className={styles.details}><span>{trip.days}</span><b>{trip.price}</b></div>
        <a className={styles.action} href="tel:+78005553535">Обсудить поездку <span>↗</span></a>
        <p className={styles.hint}>Или закрой окно и выбери другое направление</p>
      </section>
    </div>,
    document.body,
  )
}
