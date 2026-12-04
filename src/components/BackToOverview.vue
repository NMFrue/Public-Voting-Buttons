<template>
  <footer class="overview-footer">
    <router-link class="overview-link" :to="{ name: 'Overview' }">
      Zurück zur Übersicht
    </router-link>
  </footer>
</template>

<style scoped>
.overview-footer {
  display: flex;
  justify-content: center;
  margin-block-start: 200px;
}

.overview-link {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.5rem 0.875rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #fff;
  color: #1e3a8a !important;
  font-size: 0.9375rem;
  font-weight: 650;
  text-align: center;
}

.overview-link:hover {
  border-color: #1e3a8a;
  background: #eff6ff;
}

.overview-link:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}
</style>
