<script setup>
import RatingCarousel from './RatingCarousel.vue'
import { useStatementRating, weights } from '@/composables/useStatementRating'

defineProps({
  answer: {
    type: String,
    required: true,
  },
})

const {
  weightIndex,
  tone,
  scale,
  feeling,
  formattedScore,
  triggerLabel,
  selectWeight,
} = useStatementRating()

function selectWeightAndActivate(index) {
  if (tone.value === 'neutral') tone.value = 'positive'
  selectWeight(index)
}
</script>

<template>
  <article class="rating-card" :data-tone="tone">
    <div class="rating-header">
      <span class="answer">{{ answer }}</span>
      <RatingCarousel
        v-model="tone"
        :score="formattedScore"
        :aria-label="`${answer} ${triggerLabel}`"
      />
    </div>

    <slot
      name="weighting"
      :tone="tone"
      :weight-index="weightIndex"
      :scale="scale"
      :select-weight="selectWeightAndActivate"
    >
      <div class="weight-scale" role="group" :aria-label="`Gewichtung für: ${answer}`">
        <button
          v-for="(weight, index) in weights"
          :key="weight"
          class="weight-choice"
          type="button"
          :disabled="tone === 'neutral'"
          :aria-label="scale[weight][1]"
          :aria-pressed="tone !== 'neutral' && weightIndex === index"
          @click="selectWeight(index)"
        >
          <span class="smiley" aria-hidden="true">{{ scale[weight][0] }}</span>
        </button>
      </div>

      <span class="visually-hidden" role="status">
        {{ feeling[1] }}, {{ formattedScore }} Punkte
      </span>
    </slot>
  </article>
</template>

<style scoped>
.rating-card {
  --rating-accent: #475569;
  --rating-border: #e2e8f0;
  --rating-fill: #fff;
  --rating-soft: #f1f5f9;

  padding: 0.75rem;
  border: 1px solid var(--rating-border);
  border-radius: 16px;
  background: var(--rating-fill);
  box-shadow: 0 2px 6px rgb(15 23 42 / 6%);
  transition: background-color 140ms ease, border-color 140ms ease;
}

.rating-card[data-tone='positive'] {
  --rating-accent: #16634b;
  --rating-border: #aed9c3;
  --rating-fill: #f7fcf9;
  --rating-soft: #e1f3e8;
}

.rating-card[data-tone='negative'] {
  --rating-accent: #a13737;
  --rating-border: #edc1bf;
  --rating-fill: #fffafa;
  --rating-soft: #fbe7e7;
}

.rating-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.625rem;
  padding: 0.375rem 0.25rem 0.5rem;
}

.answer {
  color: #0f172a;
  font-weight: 650;
  line-height: 1.4;
}

.weight-scale {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.25rem;
  padding: 0.375rem 0.25rem 0.125rem;
  border-top: 1px solid var(--rating-border);
}

.weight-choice {
  display: grid;
  place-items: center;
  min-height: 3rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
}

.weight-choice:disabled {
  opacity: 0.55;
  cursor: default;
}

.smiley {
  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.25rem;
  line-height: 1;
  transition: transform 140ms ease;
}

.weight-choice:disabled .smiley {
  filter: grayscale(1);
}

.weight-choice[aria-pressed='true'] {
  border-color: var(--rating-accent);
  background: var(--rating-soft);
}

.weight-choice[aria-pressed='true'] .smiley {
  transform: scale(1.6);
}

@media (hover: hover) {
  .weight-choice:enabled:hover {
    background: var(--rating-soft);
    box-shadow: inset 0 0 0 1px var(--rating-border);
  }
}

.weight-choice:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .rating-card,
  .smiley {
    transition: none;
  }
}
</style>
