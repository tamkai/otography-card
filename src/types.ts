export type CardData = {
  id: number
  name: string
  src: string
}

export type TimeSlot = 'past' | 'present' | 'future'

export type ArrangedCards = {
  past: CardData | null
  present: CardData | null
  future: CardData | null
}

export type Step =
  | 'INTRO'
  | 'SELECT_3'
  | 'ARRANGE'
  | 'STORY_TIME'
  | 'REVEAL_9'
  | 'SELECT_CATALYST'
  | 'CHALLENGE_TIME'
  | 'DONE'
