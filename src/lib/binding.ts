import type GObject from "gi://GObject?version=2.0";
import { mapValues } from "es-toolkit";
import { type Accessor, bind } from "gnim";

type Spec<T> = {
  [K in Exclude<keyof T & string, "$signals">]?:
    | true
    | (NonNullable<T[K]> extends GObject.Object
        ? Spec<NonNullable<T[K]>>
        : never);
};

type Bindings<T, S, Missing = never> = {
  [K in keyof S & keyof T]: S[K] extends true
    ? Accessor<T[K] | Missing>
    : Bindings<NonNullable<T[K]>, S[K], null>;
};

type Tree = { [key: string]: true | Tree };

const bindPath = bind as (
  object: GObject.Object,
  ...path: string[]
) => Accessor<unknown>;

const walk = (
  object: GObject.Object,
  spec: Tree,
  path: string[] = [],
): object =>
  mapValues(spec, (value, key) =>
    value === true
      ? bindPath(object, ...path, String(key))
      : walk(object, value, [...path, String(key)]),
  );

export const createBindings = <
  T extends GObject.Object,
  const S extends Spec<T>,
>(
  object: T,
  spec: S,
) => walk(object, spec as Tree) as Bindings<T, S>;

export const bindFields = <T extends object>(source: Accessor<T>) =>
  mapValues(source.peek(), (_, key) => source.as((value) => value[key])) as {
    [K in keyof T]: Accessor<T[K]>;
  };
