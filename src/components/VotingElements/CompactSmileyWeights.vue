<script setup>
import { computed } from 'vue'
import veryAngry from '@/assets/smiley-very-angry.png'
import veryHappy from '@/assets/smiley-very-happy.png'
import { weights } from '@/composables/useStatementRating'

const props = defineProps({
  answer: { type: String, required: true },
  tone: { type: String, required: true },
  weightIndex: { type: Number, required: true },
  scale: { type: Object, required: true },
})

const emit = defineEmits(['select'])

// Emotionen und Bilder der entsprechenden Slider-Stufen aus politic-project.
const ratingOptions = {
  positive: [
    { emotion: 'ok' },
    { emotion: 'gut' },
    { emotion: 'sehr gut' },
    { emotion: 'must have', image: veryHappy },
  ],
  negative: [
    { emotion: 'nicht ok' },
    { emotion: 'schlecht' },
    { emotion: 'sehr schlecht' },
    { emotion: 'no go', image: veryAngry },
  ],
}

const isNeutral = computed(() => props.tone === 'neutral')
const options = computed(() => ratingOptions[props.tone === 'negative' ? 'negative' : 'positive'])
const emotion = computed(() => isNeutral.value ? 'neutral' : options.value[props.weightIndex].emotion)
</script>

<template>
  <div class="compact-weights" :class="{ 'is-neutral': isNeutral }">
    <p class="rating-emotion" role="status">{{ emotion }}</p>
    <div class="weight-options" role="group" :aria-label="`Gewichtung für „${answer}“`">
      <button
        v-for="(weight, index) in weights"
        :key="weight"
        class="weight-option"
        type="button"
        :aria-label="`Gewichtung ${weight}${isNeutral ? ', Zustimmung' : ''}, ${options[index].emotion}`"
        :aria-pressed="!isNeutral && weightIndex === index"
        @click="emit('select', index)"
      >
        <span class="weight-icon" aria-hidden="true">
          <img
            v-if="options[index].image"
            :src="options[index].image"
            alt=""
            width="28"
            height="36"
          />
          <span v-else>{{ scale[weight][0] }}</span>
        </span>
        <span class="weight-number">{{ weight }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.compact-weights {
  padding-top: 0.125rem;
  border-top: 1px solid var(--rating-border);
}

.rating-emotion {
  margin: 0;
  color: var(--rating-accent);
  font-size: 0.8125rem;
  font-weight: 650;
  line-height: 1.15;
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
  gap: 0.3125rem;
  min-height: 2.375rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}

.is-neutral :is(.weight-icon, .weight-number) {
  opacity: 0.55;
}

.is-neutral .weight-icon {
  filter: grayscale(1);
}

.weight-option[aria-pressed='true'] {
  border-color: var(--rating-accent);
  background: var(--rating-soft);
}

.weight-option:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}

.weight-icon {
  display: flex;
  flex: 0 0 1.75rem;
  align-items: center;
  justify-content: center;
  height: 1.75rem;
  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;
  font-size: 1.625rem;
  line-height: 1;
  transition: transform 140ms ease;
}

.weight-icon img {
  display: block;
  width: 1.75rem;
  height: 2.25rem;
  object-fit: contain;
}

.weight-option[aria-pressed='true'] .weight-icon {
  transform: scale(1.25);
}

.weight-number {
  color: var(--rating-accent);
  font-size: 0.8125rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}

@media (hover: hover) {
  .weight-option:hover {
    background: var(--rating-soft);
  }
}

@media (prefers-reduced-motion: reduce) {
  .weight-icon {
    transition: none;
  }
}
</style>
