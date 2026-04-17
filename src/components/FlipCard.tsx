import backImg from '../assets/back.png'
import styles from './FlipCard.module.css'

type Props = {
  card: { src: string; name: string }
  faceUp: boolean
  selected?: boolean
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
}

export function FlipCard({ card, faceUp, selected, onClick, size = 'md' }: Props) {
  return (
    <div
      className={`${styles.wrapper} ${styles[size]} ${selected ? styles.selected : ''} ${onClick ? styles.clickable : ''}`}
      onClick={onClick}
    >
      <div className={`${styles.inner} ${faceUp ? styles.flipped : ''}`}>
        {/* 裏面（デフォルト表示） */}
        <div className={styles.back}>
          <img src={backImg} alt="カード裏面" />
        </div>
        {/* 表面 */}
        <div className={styles.front}>
          <div className={styles.frontInner}>
            <img src={card.src} alt={card.name} />
          </div>
        </div>
      </div>
      {selected && <div className={styles.selectedBadge}>✓</div>}
    </div>
  )
}
