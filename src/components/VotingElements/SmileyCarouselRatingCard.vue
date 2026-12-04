<script setup>
import { computed, ref } from 'vue'
import veryAngry from '@/assets/smiley-very-angry.png'
import veryHappy from '@/assets/smiley-very-happy.png'
import { ratingTones, useStatementRating, weights } from '@/composables/useStatementRating'

defineProps({
  answer: { type: String, required: true },
})

const faces = {
  positive: [
    { emotion: 'ok', symbol: '🙂' },
    { emotion: 'gut', symbol: '😃' },
    { emotion: 'sehr gut', symbol: '😍' },
    { emotion: 'must have', image: veryHappy },
  ],
  negative: [
    { emotion: 'nicht ok', symbol: '🤔' },
    { emotion: 'schlecht', symbol: '😣' },
    { emotion: 'sehr schlecht', symbol: '😠' },
    { emotion: 'no go', image: veryAngry },
  ],
}
const neutralFace = { emotion: 'neutral', symbol: '−' }
const toneLabels = { neutral: 'Neutral', positive: 'Zustimmung', negative: 'Ablehnung' }
const { tone, weightIndex, formattedScore, cycleDirection, selectWeight } = useStatementRating()

const hasSelection = ref(false)
const previewTone = computed(() => tone.value === 'negative' ? 'negative' : 'positive')
const emotion = computed(() => faceFor(tone.value, weightIndex.value).emotion)
const nextTone = computed(() => ratingTones[(ratingTones.indexOf(tone.value) + 1) % ratingTones.length])

function isActive(index) {
  return hasSelection.value && weightIndex.value === index
}

function faceFor(faceTone, index) {
  return faceTone === 'neutral' ? neutralFace : faces[faceTone][index]
}

function layerPosition(faceTone, index) {
  if (!isActive(index)) return 'is-single'
  if (faceTone === tone.value) return 'is-front'
  if (faceTone === nextTone.value) return 'is-peek'
  return 'is-parked'
}

function chooseWeight(index) {
  if (isActive(index)) {
    cycleDirection()
  } else if (tone.value === 'neutral') {
    tone.value = 'positive'
  }

  hasSelection.value = true
  // Das gewählte Gewicht bleibt auch nach dem Wechsel zu Neutral aktiv.
  selectWeight(index)
}
</script>

<template>
  <article class="rating-card" :data-tone="tone">
    <p class="statement">{{ answer }}</p>
    <p class="rating-summary" role="status">{{ emotion }} · {{ formattedScore }}</p>

    <div class="weight-options" role="group" :aria-label="`Gewichtung für „${answer}“`">
      <button
        v-for="(weight, index) in weights"
        :key="weight"
        class="weight-option"
        type="button"
        :aria-pressed="isActive(index)"
        :aria-label="`Gewichtung ${weight}, ${faceFor(isActive(index) ? tone : previewTone, index).emotion}`"
        :aria-description="isActive(index) ? `Drücken für ${toneLabels[nextTone]}.` : undefined"
        @click="chooseWeight(index)"
      >
        <span class="smiley-stack" aria-hidden="true">
          <span
            v-for="faceTone in isActive(index) ? ratingTones : [previewTone]"
            :key="faceTone"
            class="smiley-layer"
            :class="layerPosition(faceTone, index)"
            :data-tone="faceTone"
          >
            <span class="smiley-face">
              <img v-if="faceFor(faceTone, index).image" :src="faceFor(faceTone, index).image" alt="" />
              <span v-else>{{ faceFor(faceTone, index).symbol }}</span>
            </span>
            <span class="weight-number">{{ weight }}</span>
          </span>
        </span>
      </button>
    </div>
  </article>
</template>

<style scoped>
.rating-card {
  --rating-accent: #475569;
  --rating-border: #e2e8f0;
  --rating-soft: #f1f5f9;
  --rating-fill: #fff;

  display: grid;
  gap: 0.375rem;
  padding: 0.875rem;
  border: 1px solid var(--rating-border);
  border-radius: 16px;
  background: var(--rating-fill);
  box-shadow: 0 2px 6px rgb(15 23 42 / 6%);
}

.rating-card[data-tone='positive'] {
  --rating-accent: #16634b;
  --rating-border: #aed9c3;
  --rating-soft: #e1f3e8;
  --rating-fill: #f7fcf9;
}

.rating-card[data-tone='negative'] {
  --rating-accent: #a13737;
  --rating-border: #edc1bf;
  --rating-soft: #fbe7e7;
  --rating-fill: #fffafa;
}

.statement {
  margin: 0;
  color: #0f172a;
  font-weight: 650;
  line-height: 1.4;
}

.rating-summary {
  margin: 0.25rem 0 0;
  color: var(--rating-accent);
  font-size: 0.9375rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.weight-options {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.125rem;
}

.weight-option {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.125rem 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
}

.weight-option:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}

.smiley-stack {
  --face-size: 3rem;
  --peek: 0.875rem;

  position: relative;
  isolation: isolate;
  width: calc(var(--face-size) + var(--peek));
  max-width: 100%;
  height: 2.125rem;
  pointer-events: none;
}

.smiley-layer {
  box-sizing: border-box;
  position: absolute;
  inset: 0 auto 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.125rem;
  width: calc(100% - var(--peek));
  border: 1px solid var(--face-border);
  border-radius: 999px;
  background: var(--face-fill);
  color: var(--face-ink);
  transform-origin: right center;
  transition:
    transform 280ms cubic-bezier(0.22, 0.9, 0.25, 1),
    opacity 210ms ease;
}

.smiley-layer[data-tone='neutral'] {
  --face-fill: #eceef2;
  --face-border: #c5cad3;
  --face-ink: #475569;
}

.smiley-layer[data-tone='positive'] {
  --face-fill: #dff4e6;
  --face-border: #8fc9a4;
  --face-ink: #16634b;
}

.smiley-layer[data-tone='negative'] {
  --face-fill: #fbe3e1;
  --face-border: #dfa39e;
  --face-ink: #a13737;
}

.smiley-face {
  display: grid;
  place-items: center;
  flex: 0 0 1.375rem;
  height: 1.625rem;
  color: inherit;
  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.375rem;
  line-height: 1;
  transition: transform 280ms ease;
}

.smiley-face > span {
  color: inherit;
}

.smiley-face img {
  display: block;
  width: 1.375rem;
  height: 1.875rem;
  object-fit: contain;
}

.smiley-layer.is-single {
  border-color: transparent;
  background: transparent;
  transform: translateX(calc(var(--peek) / 2));
  filter: grayscale(1);
  opacity: 0.55;
}

.smiley-layer.is-front {
  z-index: 2;
  transform: translateX(0) scale(1);
  box-shadow: 3px 1px 5px -2px rgb(15 23 42 / 24%);
}

.smiley-layer.is-peek {
  z-index: 1;
  transform: translateX(var(--peek)) scale(0.88);
}

.smiley-layer.is-peek .smiley-face {
  transform: translateX(1.5rem) scale(0.53);
  filter: grayscale(1);
}

.smiley-layer.is-peek .weight-number {
  visibility: hidden;
}

.smiley-layer.is-parked {
  visibility: hidden;
  opacity: 0;
  transform: translateX(var(--peek)) scale(0.7);
  transition: none;
}

.weight-number {
  color: inherit;
  font-size: 0.8125rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .smiley-layer,
  .smiley-face {
    transition: none;
  }
}
</style>
