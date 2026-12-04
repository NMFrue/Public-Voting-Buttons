<script setup>
import { computed } from 'vue'
import BackToOverview from '@/components/BackToOverview.vue'
import CompactSmileyWeights from '@/components/VotingElements/CompactSmileyWeights.vue'
import SmileyScaleRatingCard from '@/components/VotingElements/SmileyScaleRatingCard.vue'
import { exampleQuestions } from '@/data/exampleQuestions'

const props = defineProps({
  questionId: {
    type: String,
    required: true,
  },
  compact: Boolean,
})

const question = computed(() =>
  exampleQuestions.find((entry) => entry.id === props.questionId),
)
</script>

<template>
  <div v-if="question" class="smiley-page" lang="de">
    <header class="question-header">
      <h1>{{ question.question }}</h1>
      <p>
        Tippe auf den Knopf neben der Antwort, um die Bewertung zu wechseln.
        Mit den Smileys wählst du die Stärke.
      </p>
    </header>

    <section :key="compact" class="rating-list" aria-label="Antworten bewerten">
      <SmileyScaleRatingCard
        v-for="statement in question.statements"
        :key="statement.answer"
        :answer="statement.answer"
      >
        <template v-if="compact" #weighting="{ tone, weightIndex, scale, selectWeight }">
          <CompactSmileyWeights
            :answer="statement.answer"
            :tone="tone"
            :weight-index="weightIndex"
            :scale="scale"
            @select="selectWeight"
          />
        </template>
      </SmileyScaleRatingCard>
    </section>

    <BackToOverview />
  </div>
</template>

<style scoped>
.smiley-page {
  /* Grundfarben der Frageansicht aus politic-project. */
  --page-text: #0f172a;
  --page-muted: #475569;
  --page-background: #f1f5f9;

  position: relative;
  isolation: isolate;
  color-scheme: light;
  width: min(100% - 2rem, 32rem);
  margin-inline: auto;
  padding: clamp(1.25rem, 5vw, 2.5rem) 0 3rem;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.smiley-page::before {
  position: fixed;
  z-index: -1;
  inset: 0;
  background: var(--page-background);
  content: '';
}

.question-header {
  margin-bottom: 1.25rem;
}

.question-header h1 {
  margin: 0;
  color: var(--page-text);
  font-size: clamp(1.5rem, 5vw, 2rem);
  line-height: 1.15;
  text-wrap: balance;
}

.question-header p {
  margin: 0.625rem 0 0;
  color: var(--page-muted);
  line-height: 1.5;
}

.rating-list {
  display: grid;
  gap: 0.75rem;
}
</style>
