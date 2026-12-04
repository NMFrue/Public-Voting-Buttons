<script setup>
import { computed } from 'vue'
import CompactSmileyWeights from './CompactSmileyWeights.vue'
import RatingCarousel from './RatingCarousel.vue'
import { useStatementRating } from '@/composables/useStatementRating'

defineProps({
  answer: { type: String, required: true },
})

// Dieselben Emotionsstufen wie im ursprünglichen Schieberegler.
const emotions = {
  positive: ['ok', 'gut', 'sehr gut', 'must have'],
  negative: ['nicht ok', 'schlecht', 'sehr schlecht', 'no go'],
}

const { tone, weightIndex, scale, formattedScore, triggerLabel, selectWeight } = useStatementRating()

const emotion = computed(() => tone.value === 'neutral' ? 'neutral' : emotions[tone.value][weightIndex.value])

function chooseWeight(index) {
  if (tone.value === 'neutral') tone.value = 'positive'
  selectWeight(index)
}
</script>

<template>
  <article class="centered-rating-card" :data-tone="tone">
    <p class="statement">{{ answer }}</p>
    <RatingCarousel
      v-model="tone"
      class="centered-carousel"
      :score="`${emotion} · ${formattedScore}`"
      :aria-label="`${answer} ${emotion}. ${triggerLabel}`"
    />
    <CompactSmileyWeights
      class="centered-weights"
      :answer="answer"
      :tone="tone"
      :weight-index="weightIndex"
      :scale="scale"
      @select="chooseWeight"
    />
  </article>
</template>

<style scoped>
.centered-rating-card {
  --rating-accent: #475569;
  --rating-border: #e2e8f0;
  --rating-soft: #f1f5f9;
  --rating-fill: #fff;

  display: grid;
  gap: 0.625rem;
  padding: 0.875rem;
  border: 1px solid var(--rating-border);
  border-radius: 16px;
  background: var(--rating-fill);
  box-shadow: 0 2px 6px rgb(15 23 42 / 6%);
}

.centered-rating-card[data-tone='positive'] {
  --rating-accent: #16634b;
  --rating-border: #aed9c3;
  --rating-soft: #e1f3e8;
  --rating-fill: #f7fcf9;
}

.centered-rating-card[data-tone='negative'] {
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

.centered-carousel.rc.has-score {
  --w: 11rem;
  max-width: 100%;
  justify-self: center;
}

.centered-carousel :deep(.rc-slot) {
  width: calc(100% - var(--peek));
}

.centered-carousel :deep(.rc-label) {
  line-height: 1.2;
  white-space: normal;
}

/* Die Emotionszeile bleibt als Live-Region für Screenreader verfügbar. */
.centered-weights :deep(.rating-emotion) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.centered-weights :deep(.weight-option[aria-pressed='false'] .weight-icon) {
  filter: grayscale(1);
}
</style>
