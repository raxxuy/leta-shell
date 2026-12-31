import { readFile, writeFile } from "@gnim-js/io/fs";
import { cloneDeep, isEqual, mapValues } from "es-toolkit";
import { createState } from "gnim";
import type z from "zod";
import { buildPath, fileExists } from "@/lib/fs";

type Schemas = Record<string, z.ZodType>;
type Values<S extends Schemas> = { [K in keyof S]: z.output<S[K]> };

const load = (path: string, schema: z.ZodType, fallback: unknown): unknown => {
  try {
    const input = fileExists(path) ? JSON.parse(readFile(path)) : undefined;
    return schema.parse(input);
  } catch (error) {
    console.error(`Ignoring invalid ${path}:`, error);
    return fallback;
  }
};

const save = (path: string, value: unknown): void =>
  void writeFile(path, `${JSON.stringify(value, null, 2)}\n`);

export const createFileStore = <S extends Schemas>(dir: string, schemas: S) => {
  const keys = Object.keys(schemas);
  const fileFor = (key: PropertyKey) => buildPath(dir, `${String(key)}.json`);

  const validate = (input?: Values<S>) =>
    mapValues(schemas, (schema, key) =>
      schema.parse(input?.[key]),
    ) as Values<S>;

  const loadAll = (fallback: Values<S>) =>
    mapValues(schemas, (schema, key) =>
      load(fileFor(key), schema, fallback[key]),
    ) as Values<S>;

  const [value, setValue] = createState<Readonly<Values<S>>>(
    loadAll(validate()),
    { equals: isEqual },
  );

  keys.forEach((key) => {
    if (!fileExists(fileFor(key))) save(fileFor(key), value.peek()[key]);
  });

  return {
    path: dir,
    value,
    reload: () => setValue(loadAll),
    update: (edit: (draft: Values<S>) => void) => {
      const current = value.peek();
      const draft = cloneDeep(current);
      edit(draft);

      const next = validate(draft);
      keys.forEach((key) => {
        if (!isEqual(next[key], current[key])) save(fileFor(key), next[key]);
      });
      setValue(() => next);
    },
  };
};
