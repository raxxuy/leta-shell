import { readFile, writeFile } from "@gnim-js/io/fs";
import { isEqual, mapValues } from "es-toolkit";
import { CONFIG_DIR } from "@/constants";
import { buildPath, fileExists } from "@/lib/fs";
import { type Config, type ConfigKey, configSchemas } from "./schemas";

const keys = Object.keys(configSchemas) as ConfigKey[];

const fileFor = (key: ConfigKey): string =>
  buildPath(CONFIG_DIR, `${key}.json`);

const loadKey = (key: ConfigKey, fallback: unknown): unknown => {
  const path = fileFor(key);

  try {
    const input = fileExists(path) ? JSON.parse(readFile(path)) : undefined;
    return configSchemas[key].parse(input);
  } catch (error) {
    console.error(`Ignoring invalid ${path}:`, error);
    return fallback;
  }
};

const saveKey = (key: ConfigKey, config: Config): void =>
  void writeFile(fileFor(key), `${JSON.stringify(config[key], null, 2)}\n`);

export const load = (fallback: Config): Config =>
  mapValues(configSchemas, (_, key) => loadKey(key, fallback[key])) as Config;

export const save = (next: Config, current: Config): void =>
  keys.forEach((key) => {
    if (!isEqual(next[key], current[key])) saveKey(key, next);
  });

export const createMissing = (config: Config): void =>
  keys.forEach((key) => {
    if (!fileExists(fileFor(key))) saveKey(key, config);
  });
