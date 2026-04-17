import { ALL_CARDS } from '../data/cards'
import styles from './CardStrip.module.css'

type Props = {
  direction?: 'left' | 'right'
  speed?: number // px/s の目安（durationで調整）
}

// シームレスループのため2倍に複製
const CARDS = [...ALL_CARDS, ...ALL_CARDS]

export function CardStrip({ direction = 'left', speed = 40 }: Props) {
  // 40枚 × カード幅(148px) + gap(10px) = 158px × 40 = 6320px
  const duration = (158 * ALL_CARDS.length) / speed

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.track} ${direction === 'right' ? styles.right : styles.left}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {CARDS.map((card, i) => (
          <div key={i} className={styles.card}>
            <img src={card.src} alt={card.name} draggable={false} />
          </div>
        ))}
      </div>
    </div>
  )
}
