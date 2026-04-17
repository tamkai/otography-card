import { useTimer } from '../hooks/useTimer'
import styles from './Timer.module.css'

type Props = {
  totalSeconds: number
  label: string
}

export function Timer({ totalSeconds, label }: Props) {
  const { display, running, finished, start, pause, reset } = useTimer(totalSeconds)

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.display} ${finished ? styles.finished : ''}`}>
        {display}
      </div>
      <div className={styles.label}>{label}</div>
      <div className={styles.controls}>
        {!running && !finished && (
          <button className={styles.btn} onClick={start}>
            {display === String(Math.floor(totalSeconds / 60)).padStart(2, '0') + ':' + String(totalSeconds % 60).padStart(2, '0') ? 'スタート' : '再開'}
          </button>
        )}
        {running && (
          <button className={styles.btn} onClick={pause}>一時停止</button>
        )}
        <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>リセット</button>
      </div>
      {finished && <div className={styles.done}>時間です！</div>}
    </div>
  )
}
