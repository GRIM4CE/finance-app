<script setup lang="ts">
  const props = defineProps<{
    label: string
    segments: { key: string; label: string; fraction: number; series: number | string }[]
  }>()

  const GAP = 0.7
  const arcs = computed(() => {
    let start = 0
    return props.segments.map((segment) => {
      const length = segment.fraction * 100
      const arc = { ...segment, dash: `${Math.max(length - GAP, 0.2)} 100`, offset: -start }
      start += length
      return arc
    })
  })
</script>

<template>
  <div class="donut">
    <svg viewBox="0 0 120 120" role="img" :aria-label="label">
      <circle
        v-for="arc in arcs"
        :key="arc.key"
        class="arc"
        :style="{ stroke: `var(--series-${arc.series})` }"
        cx="60"
        cy="60"
        r="50"
        pathLength="100"
        :stroke-dasharray="arc.dash"
        :stroke-dashoffset="arc.offset"
      >
        <title>{{ arc.label }}</title>
      </circle>
    </svg>
    <div class="hole"><slot /></div>
  </div>
</template>

<style scoped lang="scss">
  .donut {
    position: relative;
    width: 11rem;
    aspect-ratio: 1;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .arc {
    fill: none;
    stroke-width: 14;
  }

  .hole {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    pointer-events: none;
  }
</style>
