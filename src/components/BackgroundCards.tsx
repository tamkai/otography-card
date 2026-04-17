import { useMemo } from 'react'
import { ALL_CARDS } from '../data/cards'
import backImg from '../assets/back.png'
import styles from './BackgroundCards.module.css'

const COLS = 9
const ROWS = 6

export function BackgroundCards() {
  const tiles = useMemo(() => {
    const total = COLS * ROWS
    const expanded = Array.from({ length: total }, (_, i) => ALL_CARDS[i % ALL_CARDS.length])
    return expanded.map((card, i) => ({
      card,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 5,
      hue: Math.round((i / total) * 360),
    }))
  }, [])

  return (
    <div className={styles.grid}>
      {tiles.map((tile, i) => (
        <div key={i} className={styles.tile}>
          <div
            className={styles.inner}
            style={{
              animationDelay: `${tile.delay}s`,
              animationDuration: `${tile.duration}s`,
            }}
          >
            <div className={styles.back}>
              <img src={backImg} alt="" draggable={false} />
            </div>
            <div
              className={styles.front}
              style={{ background: `linear-gradient(135deg, hsl(${tile.hue}deg, 70%, 40%), hsl(${(tile.hue + 50) % 360}deg, 80%, 30%))` }}
            >
              <span className={styles.word}>{tile.card.name}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
