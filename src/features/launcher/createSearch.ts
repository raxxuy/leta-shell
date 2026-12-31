import { batch, computed, createState } from "gnim";
import { findApps } from "./findApps";

export const createSearch = () => {
  const [query, setQuery] = createState("");
  const [index, setIndex] = createState(0);

  const results = computed(() => findApps(query()));
  const selected = computed(() => results()[index()]);

  return {
    index,
    query,
    results,
    selected,
    select: setIndex,
    search: (text: string) =>
      batch(() => {
        setQuery(text);
        setIndex(0);
      }),
  };
};
