<script setup>
import { useStatementRating, weights } from '@/composables/useStatementRating'

defineProps({
  answer: {
    type: String,
    required: true,
  },
})

const toneLabels = {
  neutral: 'Neutral',
  positive: 'Zustimmung',
  negative: 'Ablehnung',
}

const {
  weightIndex,
  tone,
  scale,
  feeling,
  formattedScore,
  triggerLabel,
  cycleDirection,
  selectWeight,
} = useStatementRating()
</script>

<template>
  <article class="rating-card" :data-tone="tone">
    <button
      class="rating-trigger"
      type="button"
      :aria-label="`${answer} ${triggerLabel}`"
      @click="cycleDirection"
    >
      <span class="answer">{{ answer }}</span>
      <span class="rating-status">
        <span>{{ toneLabels[tone] }}</span>
        <span class="score">{{ formattedScore }}</span>
      </span>
    </button>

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

.rating-trigger {
  display: grid;
  gap: 0.625rem;
  width: 100%;
  padding: 0.375rem 0.25rem 0.5rem;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.answer {
  color: #0f172a;
  font-weight: 650;
  line-height: 1.4;
}

.rating-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--rating-accent);
  font-size: 0.875rem;
  font-weight: 650;
  line-height: 1.25;
}

.rating-status > span {
  color: inherit;
}

.score {
  min-width: 3rem;
  padding: 0.25rem 0.375rem;
  border-radius: 999px;
  background: var(--rating-soft);
  font-variant-numeric: tabular-nums;
  text-align: center;
  white-space: nowrap;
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
  .rating-trigger:hover .score,
  .weight-choice:enabled:hover {
    background: var(--rating-soft);
    box-shadow: inset 0 0 0 1px var(--rating-border);
  }
}

.rating-trigger:focus-visible,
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
