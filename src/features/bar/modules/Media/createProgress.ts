import type AstalMpris from "gi://AstalMpris?version=0.1";
import { clamp, debounce } from "es-toolkit";
import { computed, createState, subscribe } from "gnim";
import { createBindings } from "@/lib/binding";
import { SEEK_DELAY } from "./constants";

export const createProgress = (player: AstalMpris.Player) => {
  const { canSeek, length, position } = createBindings(player, {
    canSeek: true,
    length: true,
    position: true,
  });

  const [target, setTarget] = createState<number | null>(null);
  let dragging = false;

  const elapsed = computed(() => clamp(target() ?? position(), 0, length()));

  const commit = (seconds: number) => {
    player.position = seconds;
  };

  const commitLater = debounce(commit, SEEK_DELAY);

  subscribe(position, () => {
    if (!dragging) setTarget(null);
  });

  const seek = (seconds: number) => {
    setTarget(seconds);
    if (!dragging) commitLater(elapsed.peek());
  };

  const drag = (active: boolean) => {
    if (active === dragging) return;
    dragging = active;
    if (!active && target.peek() !== null) commit(elapsed.peek());
  };

  return {
    canSeek,
    elapsed,
    length,
    seek,
    drag,
    remaining: computed(() => length() - elapsed()),
    supported: computed(() => length() > 0 && position() >= 0),
  };
};
