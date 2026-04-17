import { useState, useCallback } from 'react'
import { ALL_CARDS, shuffle } from './data/cards'
import { FlipCard } from './components/FlipCard'
import { Timer } from './components/Timer'
import { CardStrip } from './components/CardStrip'
import type { CardData, Step, ArrangedCards, TimeSlot } from './types'
import styles from './App.module.css'

export default function App() {
  const [step, setStep] = useState<Step>('INTRO')
  const [twelve, setTwelve] = useState<CardData[]>([])
  const [selected3, setSelected3] = useState<CardData[]>([])
  const [arranged, setArranged] = useState<ArrangedCards>({ past: null, present: null, future: null })
  const [arrangeTarget, setArrangeTarget] = useState<CardData | null>(null)
  const [catalyst, setCatalyst] = useState<CardData | null>(null)

  const handleStart = useCallback(() => {
    const picked = shuffle(ALL_CARDS).slice(0, 12)
    setTwelve(picked)
    setSelected3([])
    setArranged({ past: null, present: null, future: null })
    setArrangeTarget(null)
    setCatalyst(null)
    setStep('SELECT_3')
  }, [])

  const toggleSelect = useCallback((card: CardData) => {
    setSelected3(prev => {
      const exists = prev.find(c => c.id === card.id)
      if (exists) return prev.filter(c => c.id !== card.id)
      if (prev.length >= 3) return prev
      return [...prev, card]
    })
  }, [])

  const handleSlotClick = useCallback((slot: TimeSlot) => {
    if (!arrangeTarget) return
    setArranged(prev => {
      const newArranged = { ...prev }
      for (const s of ['past', 'present', 'future'] as TimeSlot[]) {
        if (newArranged[s]?.id === arrangeTarget.id) newArranged[s] = null
      }
      newArranged[slot] = arrangeTarget
      return newArranged
    })
    setArrangeTarget(null)
  }, [arrangeTarget])

  const handleSelectArrangeCard = useCallback((card: CardData) => {
    setArrangeTarget(prev => prev?.id === card.id ? null : card)
  }, [])

  const removeFromSlot = useCallback((slot: TimeSlot) => {
    setArranged(prev => ({ ...prev, [slot]: null }))
  }, [])

  const arrangeComplete = arranged.past && arranged.present && arranged.future
  const nine = twelve.filter(c => !selected3.find(s => s.id === c.id))

  return (
    <div className={styles.app}>

      {step === 'INTRO' && (
        <div className={styles.introPage}>
          <CardStrip direction="left" speed={35} />
          <div className={styles.introContent}>
            <p className={styles.introTagline}>オノマトペで語る、あなたのストーリー</p>
            <h1 className={styles.title}>Otography</h1>
            <p className={styles.subtitle}>オトグラフィーカード</p>
            <button className={styles.primaryBtn} onClick={handleStart}>
              はじめる
            </button>
          </div>
          <CardStrip direction="right" speed={35} />
        </div>
      )}

      {step === 'SELECT_3' && (
        <div className={styles.page}>
          <h2 className={styles.heading}>3枚選んでください</h2>
          <p className={styles.sub}>裏向きのまま、気になる3枚をタップ（{selected3.length}/3）</p>
          <div className={styles.grid12}>
            {twelve.map(card => (
              <FlipCard
                key={card.id}
                card={card}
                faceUp={false}
                selected={!!selected3.find(c => c.id === card.id)}
                onClick={() => toggleSelect(card)}
                size="md"
              />
            ))}
          </div>
          <button
            className={styles.primaryBtn}
            disabled={selected3.length < 3}
            onClick={() => { setArrangeTarget(null); setStep('ARRANGE') }}
          >
            決定
          </button>
        </div>
      )}

      {step === 'ARRANGE' && (
        <div className={styles.page}>
          <h2 className={styles.heading}>過去・現在・未来に並べてください</h2>
          <p className={styles.sub}>
            {arrangeTarget ? `「${arrangeTarget.name}」をどこに置きますか？` : 'カードを選んでスロットをタップ'}
          </p>
          <div className={styles.slots}>
            {(['past', 'present', 'future'] as TimeSlot[]).map(slot => {
              const label = { past: '過去', present: '現在', future: '未来' }[slot]
              const card = arranged[slot]
              const canPlace = !!arrangeTarget && !card
              return (
                <div key={slot} className={styles.slotCol}>
                  <div className={styles.slotLabel}>{label}</div>
                  <div
                    className={`${styles.slot} ${canPlace ? styles.slotActive : ''}`}
                    onClick={() => canPlace && handleSlotClick(slot)}
                  >
                    {card ? (
                      <div className={styles.slotCardWrap}>
                        <FlipCard card={card} faceUp={true} size="lg" />
                        <button className={styles.removeBtn} onClick={() => removeFromSlot(slot)}>✕</button>
                      </div>
                    ) : (
                      <div className={styles.slotEmpty}>ここに置く</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <div className={styles.handCards}>
            {selected3
              .filter(c => !Object.values(arranged).find(a => a?.id === c.id))
              .map(card => (
                <div
                  key={card.id}
                  className={`${styles.handCard} ${arrangeTarget?.id === card.id ? styles.handCardActive : ''}`}
                  onClick={() => handleSelectArrangeCard(card)}
                >
                  <FlipCard card={card} faceUp={true} size="md" />
                </div>
              ))}
          </div>
          <button
            className={styles.primaryBtn}
            disabled={!arrangeComplete}
            onClick={() => setStep('STORY_TIME')}
          >
            並べた！話しはじめる
          </button>
        </div>
      )}

      {step === 'STORY_TIME' && (
        <div className={styles.page}>
          <h2 className={styles.heading}>自分のストーリーを話してください</h2>
          <div className={styles.storyCards}>
            {(['past', 'present', 'future'] as TimeSlot[]).map(slot => {
              const card = arranged[slot]!
              const label = { past: '過去', present: '現在', future: '未来' }[slot]
              return (
                <div key={slot} className={styles.storyCardCol}>
                  <div className={styles.slotLabel}>{label}</div>
                  <FlipCard card={card} faceUp={true} size="lg" />
                </div>
              )
            })}
          </div>
          <Timer totalSeconds={180} label="3分間、話しましょう" />
          <button className={styles.secondaryBtn} onClick={() => setStep('REVEAL_9')}>
            話し終わった → 9枚を見る
          </button>
        </div>
      )}

      {step === 'REVEAL_9' && (
        <div className={styles.page}>
          <h2 className={styles.heading}>理想の未来へのきっかけになる「音」を1枚選んでください</h2>
          <p className={styles.sub}>
            {catalyst ? `「${catalyst.name}」を選択中` : 'タップして1枚選ぶ'}
          </p>
          <div className={styles.grid9}>
            {nine.map(card => (
              <div
                key={card.id}
                className={`${styles.nineCard} ${styles.nineCardClick} ${catalyst?.id === card.id ? styles.nineCardSelected : ''}`}
                onClick={() => setCatalyst(prev => prev?.id === card.id ? null : card)}
              >
                <FlipCard card={card} faceUp={true} selected={catalyst?.id === card.id} size="md" />
              </div>
            ))}
          </div>
          <button
            className={styles.primaryBtn}
            disabled={!catalyst}
            onClick={() => setStep('CHALLENGE_TIME')}
          >
            決定
          </button>
        </div>
      )}

      {step === 'CHALLENGE_TIME' && catalyst && (
        <div className={styles.page}>
          <h2 className={styles.heading}>そこへ向かうチャレンジを話してください</h2>
          <div className={styles.challengeGrid}>
            {/* 上段：過去 現在 未来 */}
            {(['past', 'present', 'future'] as TimeSlot[]).map(slot => {
              const card = arranged[slot]!
              const label = { past: '過去', present: '現在', future: '未来' }[slot]
              return (
                <div key={slot} className={styles.storyCardCol}>
                  <div className={styles.slotLabel}>{label}</div>
                  <FlipCard card={card} faceUp={true} size="md" />
                </div>
              )
            })}
            {/* 下段：きっかけ（現在と未来の間 = col 2〜3 の中央） */}
            <div className={styles.catalystGridItem}>
              <div className={styles.storyCardCol}>
                <div className={styles.slotLabel}>きっかけ</div>
                <FlipCard card={catalyst} faceUp={true} size="md" />
              </div>
            </div>
          </div>
          <Timer totalSeconds={60} label="1分間、話しましょう" />
          <button className={styles.secondaryBtn} onClick={() => setStep('DONE')}>
            完了
          </button>
        </div>
      )}

      {step === 'DONE' && (
        <div className={styles.center}>
          <h2 className={styles.heading}>お疲れさまでした！</h2>
          <p className={styles.subtitle}>ありがとうございました</p>
          <button className={styles.primaryBtn} onClick={handleStart}>
            もう一度
          </button>
        </div>
      )}

    </div>
  )
}
