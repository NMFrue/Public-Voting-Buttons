<script setup>
import { ref } from 'vue'
import RevealRatingCarousel from './RevealRatingCarousel.vue'
import infoIcon from '@/assets/info-circle.svg'
import { useStatementRating, weights } from '@/composables/useStatementRating'

defineProps({
  answer: { type: String, required: true },
})

const emit = defineEmits(['show-info'])

const emotions = {
  positive: ['ok', 'gut', 'sehr gut', 'must have'],
  negative: ['nicht ok', 'schlecht', 'sehr schlecht', 'no go'],
}

const { tone, weightIndex, scale, formattedScore, triggerLabel, cycleDirection, selectWeight } =
  useStatementRating()

const rated = ref(false)
const hasDismissedDefaultLabel = ref(false)
const feedback = ref(null)
let nextFeedbackId = 0
let heldPointerId = null

function advance() {
  heldPointerId = null
  feedback.value = null
  cycleDirection()
  rated.value = true
}

function showFeedback(index, held = false) {
  const sign = tone.value === 'negative' ? '−' : '+'
  const points = String(weights[index]).replace('.', ',')

  feedback.value = {
    id: ++nextFeedbackId,
    index,
    text: `${emotions[tone.value][index]} ${sign}${points}`,
    phase: 'is-rising',
    held,
  }
}

function startHold(index, event) {
  if (!event.isPrimary || event.button !== 0) return
  heldPointerId = event.pointerId
  showFeedback(index, true)
}

function endHold(event) {
  if (heldPointerId !== event.pointerId) return
  heldPointerId = null

  if (event.type === 'pointercancel') {
    feedback.value = null
    return
  }

  const active = feedback.value
  if (!active) return
  active.held = false
  if (active.phase === 'is-held') active.phase = 'is-fading'
}

function chooseWeight(index, event) {
  selectWeight(index)
  // Tastatur-Klicks haben keinen vorherigen Pointerdown.
  if (event.detail === 0) showFeedback(index)
}

function finishFeedbackStep(event) {
  const active = feedback.value
  if (!active || active.id !== Number(event.currentTarget.dataset.feedbackId)) return

  if (active.phase === 'is-rising') {
    active.phase = active.held ? 'is-held' : 'is-fading'
  } else {
    feedback.value = null
  }
}
</script>

<template>
  <article class="rating-card" :data-tone="tone">
    <div class="rating-header">
      <span class="answer">{{ answer }}</span>
      <RevealRatingCarousel
        :tone="tone"
        :score="formattedScore"
        :rated="rated"
        use-checkmark
        :aria-label="rated ? `${answer} ${triggerLabel}` : `${answer} Unbewertet, Standardwert minus eins. Anklicken schaltet weiter zu Zustimmung.`"
        @advance="advance"
      />
    </div>

    <div class="weight-area">
      <Transition name="unrated" @after-leave="hasDismissedDefaultLabel = true">
        <div v-if="!rated" class="rating-label default-label">
          <span>unbewertet -1</span>
          <button
            type="button"
            class="info-button"
            aria-label="Standardbewertung minus eins erklären"
            aria-haspopup="dialog"
            @click="emit('show-info')"
          >
            <img :src="infoIcon" alt="" width="15" height="15" />
          </button>
        </div>
      </Transition>

      <div
        v-if="hasDismissedDefaultLabel && tone !== 'neutral'"
        class="weight-scale"
        role="group"
        :aria-label="`Gewichtung für „${answer}“`"
      >
        <button
          v-for="(weight, index) in weights"
          :key="weight"
          class="weight-choice"
          type="button"
          :aria-label="`Gewichtung ${weight}, ${emotions[tone][index]}`"
          :aria-pressed="weightIndex === index"
          @pointerdown="startHold(index, $event)"
          @pointerup="endHold"
          @pointerleave="endHold"
          @pointercancel="endHold"
          @lostpointercapture="endHold"
          @click="chooseWeight(index, $event)"
        >
          <span class="smiley" aria-hidden="true">{{ scale[weight][0] }}</span>
          <span
            v-if="feedback?.index === index"
            :key="feedback.id"
            class="emotion-feedback"
            :class="feedback.phase"
            :data-feedback-id="feedback.id"
            aria-hidden="true"
            @animationend.self="finishFeedbackStep"
          >
            {{ feedback.text }}
          </span>
        </button>
      </div>
      <span v-else-if="hasDismissedDefaultLabel" class="rating-label" aria-hidden="true">
        neutral bewertet 0
      </span>
    </div>

    <span v-if="rated" class="visually-hidden" role="status">
      {{ tone === 'neutral' ? 'Neutral bewertet 0' : `${emotions[tone][weightIndex]}, ${formattedScore} Punkte` }}
    </span>
  </article>
</template>

<style scoped>
.rating-card {
  --rating-border: #e2e8f0;
  --rating-fill: #fff;
  --emotion-ink: #475569;

  padding: 0.75rem;
  border: 1px solid var(--rating-border);
  border-radius: 16px;
  background: var(--rating-fill);
  box-shadow: 0 2px 6px rgb(15 23 42 / 6%);
}

.rating-card[data-tone='positive'] {
  --rating-border: #aed9c3;
  --rating-fill: #f7fcf9;
  --emotion-ink: #16634b;
}

.rating-card[data-tone='negative'] {
  --rating-border: #edc1bf;
  --rating-fill: #fffafa;
  --emotion-ink: #a13737;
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
}

.rating-label {
  place-self: center;
  color: #64748b;
  font-size: 0.875rem;
}

.default-label {
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;
}

.default-label > span {
  color: inherit;
}

.info-button {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}

.info-button img {
  opacity: 0.65;
}

.info-button:focus-visible,
.weight-choice:focus-visible .smiley {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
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
  position: relative;
  display: grid;
  place-items: center;
  min-height: 3rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-touch-callout: none;
}

.weight-choice[aria-pressed='false'] .smiley {
  filter: grayscale(1);
  opacity: 0.55;
}

.weight-choice[aria-pressed='true'] .smiley {
  transform: scale(1.8);
}

.weight-choice:focus-visible {
  outline: none;
}

.smiley {
  border-radius: 50%;
  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.25rem;
  line-height: 1;
  transition: transform 140ms ease;
}

.emotion-feedback {
  --rise-offset: 0.5rem;
  --fade-offset: -0.5rem;
  --start-scale: 0.78;
  --end-scale: 1.13;

  position: absolute;
  z-index: 1;
  bottom: calc(100% - 0.25rem);
  left: 50%;
  color: var(--emotion-ink);
  font-size: 0.9375rem;
  font-weight: 750;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
  transform: translateX(-50%);
}

.emotion-feedback.is-rising {
  animation: emotion-rise 300ms ease-out both;
}

.emotion-feedback.is-fading {
  animation: emotion-fade 2200ms ease-in-out both;
}

@keyframes emotion-rise {
  from {
    opacity: 0;
    transform: translate(-50%, var(--rise-offset)) scale(var(--start-scale));
  }
}

/* Der Text bleibt gut 1,5 Sekunden in der gut lesbaren Mittelposition. */
@keyframes emotion-fade {
  0%, 70% {
    opacity: 1;
    transform: translateX(-50%);
  }

  to {
    opacity: 0;
    transform: translate(-50%, var(--fade-offset)) scale(var(--end-scale));
  }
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

  .emotion-feedback {
    --rise-offset: 0px;
    --fade-offset: 0px;
    --start-scale: 1;
    --end-scale: 1;
  }
}
</style>
