import type { CardData } from '../types'

const names = [
  'ガッ', 'ガーン', 'ガタッ', 'カチッ', 'キラーン',
  'キャーキャー', 'きゅんっ', 'ぐいぐい', 'グサグサ', 'ゴゴゴ',
  'さくさく', 'さらさら', 'ざわざわ', 'しーん', 'ジャーン',
  'じわじわ', 'スーッ', 'ずーん', 'ズキューン', 'ずずず…',
  'ズバッ', 'そーっ', 'どーん', 'ドドド', 'ノスノス',
  'パァァァ', 'パカーン', 'バタバタ', 'バン!!', 'ビシッ',
  'ビビビッ', 'ブシュー', 'プツッ', 'ふわふわ', 'ぼーっ',
  'ぽつぽつ', 'ぼふっ', 'ホロホロ', 'ボロッ…', 'ワーワー',
]

// Vite glob import
const images = import.meta.glob('../assets/cards/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export const ALL_CARDS: CardData[] = names.map((name, i) => {
  const num = String(i + 1).padStart(2, '0')
  const key = `../assets/cards/card_${num}.png`
  return {
    id: i + 1,
    name,
    src: images[key] ?? '',
  }
})

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
