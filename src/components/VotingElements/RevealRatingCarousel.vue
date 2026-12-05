<script setup>
import { computed } from 'vue'
import { ratingTones } from '@/composables/useStatementRating'

const props = defineProps({
  tone: { type: String, required: true },
  score: { type: String, required: true },
  rated: Boolean,
  useCheckmark: Boolean,
})

const emit = defineEmits(['advance'])

const layers = ['unrated', ...ratingTones]
const labels = { neutral: 'Neutral', positive: 'Zustimmung', negative: 'Ablehnung' }
const iconPaths = {
  checkmark: 'M5 12l4 4L19 6',
  up: 'M7 11v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3zm0 0 4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.6a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.8 21H7',
  down: 'M17 13V3h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-3zm0 0-4 8a2.5 2.5 0 0 1-2.5-2.5V15H4.9a2 2 0 0 1-2-2.3l1.3-8A2 2 0 0 1 6.2 3H17',
}
const current = computed(() => props.rated ? props.tone : 'unrated')
const next = computed(() => ratingTones[(ratingTones.indexOf(props.tone) + 1) % ratingTones.length])
const iconPath = computed(() => {
  if (current.value === 'negative') return iconPaths.down
  return props.useCheckmark ? iconPaths.checkmark : iconPaths.up
})

function layerPosition(state) {
  if (state === current.value) return 'is-front'
  if (state === next.value) return 'is-peek'
  return 'is-parked'
}
</script>

<template>
  <button
    type="button"
    class="reveal-carousel"
    :title="`Weiter zu ${labels[next]}`"
    @click="emit('advance')"
  >
    <span
      v-for="state in layers"
      :key="state"
      class="carousel-layer"
      :class="layerPosition(state)"
      :data-state="state"
      aria-hidden="true"
    >
      <template v-if="state === current">
        <svg
          v-if="state !== 'neutral'"
          class="thumb"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path :d="iconPath" />
        </svg>
        <span v-if="state !== 'unrated'" class="carousel-score">{{ score }}</span>
      </template>
    </span>
  </button>
</template>

<style scoped>
.reveal-carousel {
  --pill-width: 4.375rem;
  --peek-width: 1rem;
  --height: 2.75rem;

  position: relative;
  isolation: isolate;
  width: calc(var(--pill-width) + var(--peek-width));
  height: var(--height);
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  cursor: pointer;
  touch-action: manipulation;
}

.reveal-carousel:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 3px;
}

.carousel-layer {
  position: absolute;
  inset: 0 auto 0 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  width: var(--pill-width);
  border: 1px solid var(--pill-border);
  border-radius: 999px;
  background: var(--pill-fill);
  color: var(--pill-ink);
  pointer-events: none;
  transform-origin: right center;
  transition:
    transform 320ms cubic-bezier(0.22, 0.9, 0.25, 1),
    opacity 240ms ease;
}

.carousel-layer[data-state='neutral'],
.carousel-layer[data-state='unrated'] {
  --pill-border: #b7c1d0;
  --pill-fill: #f1f5f9;
  --pill-ink: #475569;
}

.carousel-layer[data-state='unrated'] {
  border-style: dashed;
}

.carousel-layer[data-state='positive'] {
  --pill-border: #8fc9a4;
  --pill-fill: #dff4e6;
  --pill-ink: #16634b;
}

.carousel-layer[data-state='negative'] {
  --pill-border: #dfa39e;
  --pill-fill: #fbe3e1;
  --pill-ink: #a13737;
}

.carousel-layer.is-front {
  z-index: 2;
  transform: translateX(0) scale(1);
  box-shadow: 4px 1px 6px -4px rgb(15 23 42 / 25%);
}

.carousel-layer.is-peek {
  z-index: 1;
  transform: translateX(var(--peek-width)) scale(0.87);
}

.carousel-layer.is-parked {
  visibility: hidden;
  opacity: 0;
  transform: translateX(var(--peek-width)) scale(0.72);
  transition: none;
}

.thumb {
  width: 1.0625rem;
  height: 1.0625rem;
}

.thumb,
.thumb path,
.carousel-score {
  color: inherit;
}

.carousel-score {
  font-size: 0.875rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

[data-state='unrated'] .thumb {
  animation: invite-rating 1.4s 400ms ease-in-out 2;
}

@keyframes invite-rating {
  50% {
    transform: scale(1.16);
    opacity: 0.7;
  }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-layer {
    transition: none;
  }

  [data-state='unrated'] .thumb {
    animation: none;
  }
}
</style>
