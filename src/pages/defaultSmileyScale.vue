<script setup>
import { computed, ref } from 'vue'
import BackToOverview from '@/components/BackToOverview.vue'
import DefaultSmileyRatingCard from '@/components/VotingElements/DefaultSmileyRatingCard.vue'
import { exampleQuestions } from '@/data/exampleQuestions'

const props = defineProps({
  questionId: { type: String, required: true },
})

const question = computed(() =>
  exampleQuestions.find((entry) => entry.id === props.questionId),
)

const infoDialog = ref(null)

function showDefaultInfo() {
  infoDialog.value?.showModal()
}
</script>

<template>
  <div v-if="question" class="default-smiley-page" lang="de">
    <header class="question-header">
      <h1>{{ question.question }}</h1>
      <p>Tippe auf den Knopf neben einer Antwort. Mit den Smileys wählst du die Stärke der Bewertung.</p>
    </header>

    <section class="rating-list" aria-label="Antworten bewerten">
      <DefaultSmileyRatingCard
        v-for="statement in question.statements"
        :key="statement.answer"
        :answer="statement.answer"
        @show-info="showDefaultInfo"
      />
    </section>

    <BackToOverview />

    <dialog
      ref="infoDialog"
      class="default-info-dialog"
      aria-labelledby="default-info-title"
    >
      <h2 id="default-info-title">Standardbewertung</h2>
      <p>Der Default mit einer Bewertung von -1 wird bei der Bewertung der ersten Aussage dieser Frage automatisch übernommen.</p>
      <p><strong>Warum?</strong> Damit Parteien bestraft werden, die widersprüchliche Aussagen treffen oder einfach alles sagen.</p>
      <form method="dialog">
        <button type="submit" autofocus>Schließen</button>
      </form>
    </dialog>
  </div>
</template>

<style scoped>
.default-smiley-page {
  position: relative;
  isolation: isolate;
  color-scheme: light;
  width: min(100% - 2rem, 32rem);
  margin-inline: auto;
  padding: clamp(1.25rem, 5vw, 2.5rem) 0 3rem;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.default-smiley-page::before {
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

.default-info-dialog {
  box-sizing: border-box;
  width: min(100% - 2rem, 26rem);
  padding: clamp(1rem, 5vw, 1.5rem);
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 16px 48px rgb(15 23 42 / 18%);
}

.default-info-dialog::backdrop {
  background: rgb(15 23 42 / 55%);
}

.default-info-dialog :is(h2, p, strong) {
  color: #0f172a;
}

.default-info-dialog h2 {
  margin: 0;
  font-size: 1.25rem;
}

.default-info-dialog p {
  margin: 0.75rem 0 0;
  line-height: 1.5;
}

.default-info-dialog form {
  display: flex;
  justify-content: flex-end;
  margin-top: 1rem;
}

.default-info-dialog button {
  min-height: 2.75rem;
  padding: 0.375rem 0.875rem;
  border: 1px solid #cbd5e1;
  background: #f1f5f9;
  color: #1e3a8a !important;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}

.default-info-dialog button:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}
</style>
