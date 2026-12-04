<!--
  RatingCarousel.vue
  Bewertungs-Button im Karussell-Stil: neutral → positiv → negativ → neutral.
  Der nächste Zustand lugt rechts hinter dem aktuellen hervor.

  Verwendung:
    <RatingCarousel v-model="rating" />          // 'neutral' | 'positive' | 'negative'
    <RatingCarousel v-model="rating" compact />  // nur Symbol
    <RatingCarousel v-model="rating" :score="points" />
-->
<script setup>
import { computed } from 'vue'
import { ratingTones } from '@/composables/useStatementRating'

const props = defineProps({
  modelValue: { type: String, default: 'neutral' },
  score: String,
  compact: Boolean,
})
const emit = defineEmits(['update:modelValue'])

const LABELS = { neutral: 'Neutral', positive: 'Zustimmung', negative: 'Ablehnung' }
const PATHS = {
  neutral: 'M6 12h12',
  positive: 'M7 11v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3zm0 0 4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.6a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.8 21H7',
  negative: 'M17 13V3h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-3zm0 0-4 8a2.5 2.5 0 0 1-2.5-2.5V15H4.9a2 2 0 0 1-2-2.3l1.3-8A2 2 0 0 1 6.2 3H17',
}

const currentIndex = computed(() => Math.max(0, ratingTones.indexOf(props.modelValue)))
const current = computed(() => ratingTones[currentIndex.value])
const next = computed(() => ratingTones[(currentIndex.value + 1) % ratingTones.length])

function position(tone) {
  if (tone === current.value) return 'is-front'
  if (tone === next.value) return 'is-peek'
  return 'is-waiting'
}
</script>

<template>
  <button
    type="button"
    class="rc"
    :class="{ compact, 'has-score': score !== undefined }"
    :aria-label="`${LABELS[current]}. Anklicken schaltet weiter zu ${LABELS[next]}.`"
    :title="`Weiter zu ${LABELS[next]}`"
    @click="emit('update:modelValue', next)"
  >
    <span
      v-for="tone in ratingTones"
      :key="tone"
      aria-hidden="true"
      class="rc-slot"
      :class="[position(tone), 'tone-' + tone]"
    >
      <span class="rc-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
             stroke-linecap="round" stroke-linejoin="round"><path :d="PATHS[tone]" /></svg>
      </span>
      <span class="rc-label">{{ score ?? LABELS[tone] }}</span>
      <svg class="rc-preview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path :d="PATHS[tone]" /></svg>
    </span>
  </button>
</template>

<style scoped>
.rc {
  --rc-neutral-bg: #eceef2; --rc-neutral-fg: #4a515e; --rc-neutral-bd: #cfd3db;
  --rc-pos-bg: #dff4e6;     --rc-pos-fg: #18723d;     --rc-pos-bd: #8fd3a8;
  --rc-neg-bg: #fbe3e1;     --rc-neg-fg: #b23127;     --rc-neg-bd: #eea59e;
  --rc-shadow: rgba(20, 26, 38, .16);

  --w: 8rem; --h: 2.75rem; --peek: 1.375rem; --dur: 320ms;
  position: relative;
  isolation: isolate;
  width: calc(var(--w) + var(--peek));
  height: var(--h);
  padding: 0; border: 0; background: none; cursor: pointer;
  font: inherit; color: inherit; border-radius: 999px;
  -webkit-tap-highlight-color: transparent;
}
.rc.has-score { --w: 4.375rem; }
.rc.compact { --w: var(--h); }
.rc:focus-visible { outline: 2px solid #1e3a8a; outline-offset: 3px; }

.rc-slot {
  box-sizing: border-box;
  position: absolute; top: 0; left: 0;
  width: var(--w); height: var(--h);
  display: flex; align-items: center; justify-content: center; gap: 7px;
  border-radius: 999px; border: 1.5px solid;
  font-weight: 600; font-size: .9rem;
  transform-origin: right center;
  transition:
    transform var(--dur) cubic-bezier(.22, .9, .25, 1),
    opacity var(--dur) ease,
    box-shadow var(--dur) ease;
  pointer-events: none;
}

.rc-icon svg { width: 1.0625rem; height: 1.0625rem; }
.rc-slot :is(svg, path, .rc-icon, .rc-label) { color: inherit; }
.rc.compact .rc-label { display: none; }
.rc-icon, .rc-label, .rc-preview-icon {
  display: inline-flex;
  transition: opacity calc(var(--dur) * .6) ease;
}
.rc-label { font-variant-numeric: tabular-nums; white-space: nowrap; }

.rc-preview-icon {
  position: absolute;
  inset-inline-end: 0.1875rem;
  width: 0.875rem;
  height: 0.875rem;
  opacity: 0;
}

.tone-neutral  { background: var(--rc-neutral-bg); color: var(--rc-neutral-fg); border-color: var(--rc-neutral-bd); }
.tone-positive { background: var(--rc-pos-bg);     color: var(--rc-pos-fg);     border-color: var(--rc-pos-bd); }
.tone-negative { background: var(--rc-neg-bg);     color: var(--rc-neg-fg);     border-color: var(--rc-neg-bd); }

.is-front   { z-index: 3; transform: translateX(0) scale(1); opacity: 1; box-shadow: 4px 0 8px -3px var(--rc-shadow); }
.is-peek    { z-index: 2; transform: translateX(var(--peek)) scale(.86); opacity: 1; }
.is-peek .rc-icon, .is-peek .rc-label { opacity: 0; }
.is-peek .rc-preview-icon { opacity: 1; }
.is-waiting {
  /* Die vorige Karte wird sofort ausgeblendet und startet beim nächsten Einsatz rechts. */
  z-index: 0;
  transform: translateX(var(--peek)) scale(.72);
  visibility: hidden;
  opacity: 0;
  transition: none;
}

@media (hover: hover) {
  .rc:hover .is-peek { transform: translateX(calc(var(--peek) + 3px)) scale(.86); }
}
.rc:active .is-front { transform: scale(.96); }

@media (prefers-reduced-motion: reduce) {
  .rc-slot, .rc-icon, .rc-label, .rc-preview-icon { transition: none; }
}
</style>
