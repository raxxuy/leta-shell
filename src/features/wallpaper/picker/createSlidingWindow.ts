import { clamp } from "es-toolkit";
import { type Accessor, computed, createState } from "gnim";

export const createSlidingWindow = <T>(items: Accessor<T[]>, size: number) => {
  const [offset, setOffset] = createState(0);

  const last = computed(() => Math.max(0, items().length - size));
  const start = computed(() => clamp(offset(), 0, last()));

  return {
    start,
    visible: computed(() => items().slice(start(), start() + size)),
    hasPrevious: computed(() => start() > 0),
    hasNext: computed(() => start() < last()),
    slide: (by: number) => setOffset(start.peek() + by),
    center: (index: number) => setOffset(index - Math.floor(size / 2)),
  };
};
