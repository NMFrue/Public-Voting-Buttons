import { computed, ref } from 'vue'

export const weights = [0.5, 1, 2, 4]

const directionByTone = { neutral: 0, positive: 1, negative: -1 }
export const ratingTones = Object.keys(directionByTone)
const directions = Object.values(directionByTone)
const directionLabels = { 0: 'Neutral', 1: 'Zustimmung', '-1': 'Ablehnung' }
const neutralFeeling = ['✓', directionLabels[0]]
const feelings = {
  1: {
    0.5: ['🙂', 'Leichte Zustimmung'],
    1: ['😃', 'Zustimmung'],
    2: ['😍', 'Starke Zustimmung'],
    4: ['🥰', 'Entscheidende Zustimmung'],
  },
  '-1': {
    0.5: ['🤔', 'Leichte Ablehnung'],
    1: ['😣', 'Ablehnung'],
    2: ['😠', 'Starke Ablehnung'],
    4: ['🤬', 'Entscheidende Ablehnung'],
  },
}

export function useStatementRating(direction = ref(0)) {
  const weightIndex = ref(1)

  const nextDirection = computed(() => {
    const currentIndex = directions.indexOf(direction.value)
    return directions[(currentIndex + 1) % directions.length]
  })
  const weight = computed(() => weights[weightIndex.value])
  const score = computed(() => direction.value * weight.value)
  const tone = computed({
    get: () => ratingTones[directions.indexOf(direction.value)],
    set: (value) => setDirection(directionByTone[value]),
  })
  const scale = computed(() => feelings[direction.value || 1])
  const feeling = computed(() => {
    if (direction.value === 0) return neutralFeeling
    return scale.value[weight.value]
  })
  const formattedScore = computed(() => {
    if (score.value === 0) return '0'
    const number = String(Math.abs(score.value)).replace('.', ',')
    return `${score.value > 0 ? '+' : '−'}${number}`
  })
  const triggerLabel = computed(() => {
    const nextState = directionLabels[nextDirection.value]
    return `${feeling.value[1]}, ${formattedScore.value} Punkte. Anklicken schaltet weiter zu ${nextState}.`
  })

  function cycleDirection() {
    setDirection(nextDirection.value)
  }

  function setDirection(value) {
    direction.value = value
    if (value === 0) weightIndex.value = 1
  }

  function selectWeight(index) {
    weightIndex.value = index
  }

  return {
    weightIndex,
    weight,
    tone,
    scale,
    feeling,
    formattedScore,
    triggerLabel,
    cycleDirection,
    selectWeight,
  }
}
