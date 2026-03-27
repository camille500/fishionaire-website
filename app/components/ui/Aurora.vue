<template>
  <div class="aurora" aria-hidden="true">
    <div class="aurora__orb aurora__orb--1" />
    <div class="aurora__orb aurora__orb--2" />
    <div class="aurora__orb aurora__orb--3" />
    <div class="aurora__grid" />
  </div>
</template>

<style scoped>
.aurora {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.aurora__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.15;
}

.aurora__orb--1 {
  width: 600px;
  height: 600px;
  background: var(--accent);
  top: -200px;
  right: -100px;
  animation: aurora-shift 15s ease-in-out infinite;
}

.aurora__orb--2 {
  width: 500px;
  height: 500px;
  background: var(--accent-violet);
  bottom: -150px;
  left: -100px;
  animation: aurora-shift-2 18s ease-in-out infinite;
}

.aurora__orb--3 {
  width: 400px;
  height: 400px;
  background: var(--accent-gold);
  top: 40%;
  left: 40%;
  animation: aurora-shift 20s ease-in-out infinite reverse;
  opacity: 0.08;
}

.aurora__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--border-glass) 1px, transparent 1px),
    linear-gradient(90deg, var(--border-glass) 1px, transparent 1px);
  background-size: 80px 80px;
  opacity: 0.3;
}

[data-theme='light'] .aurora__orb {
  opacity: 0.07;
}

[data-theme='light'] .aurora__grid {
  opacity: 0.15;
}
</style>
