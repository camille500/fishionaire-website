<template>
  <div class="glow-separator">
    <div class="glow-separator__line" />
  </div>
</template>

<style scoped>
.glow-separator {
  display: flex;
  justify-content: center;
  padding: 8px 0;
}

.glow-separator__line {
  width: 120px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  border-radius: 1px;
  animation: glow-line 3s ease-in-out infinite;
}
</style>
