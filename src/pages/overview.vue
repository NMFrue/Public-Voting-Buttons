<template>
  <div class="overview">
    <h1>Übersicht</h1>
    <nav aria-label="Bewertungsmechanismen">
      <router-link :to="{ name: 'buttons1' }">Buttons 1</router-link>
      <router-link :to="{ name: 'hookRailBroadcast' }">
        M32.7.2 – Haken-Schiene: Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'hookRailWind' }">
        M32.7.2 – Haken-Schiene: Windkraftanlagen
      </router-link>
      <router-link :to="{ name: 'hookRailBroadcastExclusive' }">
        M32.7.2.1 – Haken-Schiene: Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'hookRailWindExclusive' }">
        M32.7.2.1 – Haken-Schiene: Windkraftanlagen
      </router-link>
      <router-link :to="{ name: 'smileyScaleBroadcast' }">
        Smiley-Skala – Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'smileyScaleWind' }">
        Smiley-Skala – Windkraftanlagen
      </router-link>
      <router-link :to="{ name: 'compactSmileyScale' }">
        Smiley-Skala kompakt – Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'centeredSmileyScale' }">
        Smiley-Skala mittig – Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'smileyCarousel' }">
        Smiley-Karussell – Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'revealedSmileyScale' }">
        Smiley-Skala mit Einblendung – Rundfunkgebühren
      </router-link>
      <router-link :to="{ name: 'defaultSmileyScale' }">
        Smiley-Skala mit Standardwert −1 – Rundfunkgebühren
      </router-link>
    </nav>
  </div>
</template>

<style scoped>
.overview {
  width: min(100% - 2rem, 800px);
  margin: 0 auto;
}

nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
</style>
