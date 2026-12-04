import { computed, ref } from 'vue'

export const weights = [0.5, 1, 2, 4]

const directions = [0, 1, -1]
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

  const weight = computed(() => weights[weightIndex.value])
  const score = computed(() => direction.value * weight.value)
  const tone = computed(() => {
    if (direction.value > 0) return 'positive'
    if (direction.value < 0) return 'negative'
    return 'neutral'
  })
  const scale = computed(() => feelings[direction.value || 1])
  const feeling = computed(() => {
    if (direction.value === 0) return ['✓', 'Neutral']
    return scale.value[weight.value]
  })
  const formattedScore = computed(() => {
    if (score.value === 0) return '0'
    const number = String(Math.abs(score.value)).replace('.', ',')
    return `${score.value > 0 ? '+' : '−'}${number}`
  })
  const triggerLabel = computed(() => {
    const nextState = direction.value === 0
      ? 'Zustimmung'
      : direction.value > 0
        ? 'Ablehnung'
        : 'Neutral'
    return `${feeling.value[1]}, ${formattedScore.value} Punkte. Anklicken schaltet weiter zu ${nextState}.`
  })

  function cycleDirection() {
    const currentIndex = directions.indexOf(direction.value)
    direction.value = directions[(currentIndex + 1) % directions.length]

    if (direction.value === 0) weightIndex.value = 1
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
