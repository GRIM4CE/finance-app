<script setup lang="ts">
  /**
   * A ring split into parts, for one whole seen at a glance. Fractions should sum to 1.
   * Give it a legend: the ring alone carries no names. The default slot sits in the hole.
   */
  const props = defineProps<{
    label: string
    /** `series` names a `--series-*` colour of the theme. */
    segments: { key: string; label: string; fraction: number; series: number | string }[]
  }>()

  // The ring's length is 100 units (pathLength), so a fraction maps straight onto it.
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
    // Start at twelve o'clock and run clockwise.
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
