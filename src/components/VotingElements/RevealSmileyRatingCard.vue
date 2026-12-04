<script setup>
import { ref } from 'vue'
import RevealRatingCarousel from './RevealRatingCarousel.vue'
import { useStatementRating, weights } from '@/composables/useStatementRating'

defineProps({
  answer: { type: String, required: true },
})

const hasRated = ref(false)
const hasDismissedUnratedLabel = ref(false)
const { tone, weightIndex, scale, feeling, formattedScore, triggerLabel, cycleDirection, selectWeight } =
  useStatementRating()

function advance() {
  cycleDirection()
  hasRated.value = true
}
</script>

<template>
  <article class="rating-card" :data-tone="tone" :data-rated="hasRated">
    <div class="rating-header">
      <span class="answer">{{ answer }}</span>
      <RevealRatingCarousel
        :tone="tone"
        :score="formattedScore"
        :rated="hasRated"
        :aria-label="hasRated ? `${answer} ${triggerLabel}` : `${answer} Unbewertet. Anklicken schaltet weiter zu Zustimmung.`"
        @advance="advance"
      />
    </div>

    <div class="weight-area">
      <Transition name="unrated" @after-leave="hasDismissedUnratedLabel = true">
        <span v-if="!hasRated" class="rating-label" aria-hidden="true">unbewertet</span>
      </Transition>
      <div
        v-if="hasDismissedUnratedLabel && tone !== 'neutral'"
        class="weight-scale"
        role="group"
        :aria-label="`Gewichtung für „${answer}“`"
      >
        <button
          v-for="(weight, index) in weights"
          :key="weight"
          class="weight-choice"
          type="button"
          :aria-label="scale[weight][1]"
          :aria-pressed="weightIndex === index"
          @click="selectWeight(index)"
        >
          <span class="smiley" aria-hidden="true">{{ scale[weight][0] }}</span>
        </button>
      </div>
      <span v-else-if="hasDismissedUnratedLabel" class="rating-label" aria-hidden="true">
        neutral bewertet 0
      </span>
    </div>

    <span class="visually-hidden" role="status">
      {{ hasRated ? `${feeling[1]}, ${formattedScore} Punkte` : 'Unbewertet' }}
    </span>
  </article>
</template>

<style scoped>
.rating-card {
  --rating-border: #e2e8f0;
  --rating-fill: #fff;

  padding: 0.75rem;
  border: 1px solid var(--rating-border);
  border-radius: 16px;
  background: var(--rating-fill);
  box-shadow: 0 2px 6px rgb(15 23 42 / 6%);
}

.rating-card[data-tone='positive'] {
  --rating-border: #aed9c3;
  --rating-fill: #f7fcf9;
}

.rating-card[data-tone='negative'] {
  --rating-border: #edc1bf;
  --rating-fill: #fffafa;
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

.weight-area {
  display: grid;
  min-height: 3rem;
  padding: 0.375rem 0.25rem 0.125rem;
  border-top: 1px solid var(--rating-border);
}

.rating-label {
  place-self: center;
  color: #64748b;
  font-size: 0.875rem;
}

.unrated-leave-active {
  transition: opacity 650ms 160ms ease-in-out;
}

.unrated-leave-to {
  opacity: 0;
}

.weight-scale {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.25rem;
  animation: reveal-weights 1.75s 120ms ease-in-out both;
}

@keyframes reveal-weights {
  from {
    opacity: 0;
    transform: translateY(-0.3125rem);
  }
}

.weight-choice {
  display: grid;
  place-items: center;
  min-height: 3rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.weight-choice[aria-pressed='false'] .smiley {
  filter: grayscale(1);
  opacity: 0.55;
}

.weight-choice[aria-pressed='true'] .smiley {
  transform: scale(1.6);
}

.weight-choice:focus-visible {
  outline: none;
}

.weight-choice:focus-visible .smiley {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}

.smiley {
  border-radius: 50%;
  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.25rem;
  line-height: 1;
  transition: transform 140ms ease;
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
  .weight-scale {
    animation: none;
  }

  .smiley,
  .unrated-leave-active {
    transition: none;
  }
}
</style>
