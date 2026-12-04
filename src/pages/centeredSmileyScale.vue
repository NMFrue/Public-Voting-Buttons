<script setup>
import { computed } from 'vue'
import BackToOverview from '@/components/BackToOverview.vue'
import CenteredSmileyRatingCard from '@/components/VotingElements/CenteredSmileyRatingCard.vue'
import { exampleQuestions } from '@/data/exampleQuestions'

const props = defineProps({
  questionId: { type: String, required: true },
})

const question = computed(() =>
  exampleQuestions.find((entry) => entry.id === props.questionId),
)
</script>

<template>
  <div v-if="question" class="centered-smiley-page" lang="de">
    <header class="question-header">
      <h1>{{ question.question }}</h1>
      <p>
        Tippe auf den Knopf unter der Antwort, um die Bewertung zu wechseln.
        Mit den Smileys wählst du die Stärke.
      </p>
    </header>

    <section class="rating-list" aria-label="Antworten bewerten">
      <CenteredSmileyRatingCard
        v-for="statement in question.statements"
        :key="statement.answer"
        :answer="statement.answer"
      />
    </section>

    <BackToOverview />
  </div>
</template>

<style scoped>
.centered-smiley-page {
  position: relative;
  isolation: isolate;
  color-scheme: light;
  width: min(100% - 2rem, 32rem);
  margin-inline: auto;
  padding: clamp(1.25rem, 5vw, 2.5rem) 0 3rem;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.centered-smiley-page::before {
  position: fixed;
  z-index: -1;
  inset: 0;
  background: #f1f5f9;
  content: '';
}

.question-header {
  margin-bottom: 1.25rem;
}

.question-header h1 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(1.5rem, 5vw, 2rem);
  line-height: 1.15;
  text-wrap: balance;
}

.question-header p {
  margin: 0.625rem 0 0;
  color: #475569;
  line-height: 1.5;
}

.rating-list {
  display: grid;
  gap: 0.75rem;
}
</style>
