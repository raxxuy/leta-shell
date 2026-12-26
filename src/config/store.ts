import { cloneDeep, isEqual, mapValues } from "es-toolkit";
import { createState } from "gnim";
import { CONFIG_DIR } from "@/constants";
import { createMissing, load, save } from "./files";
import { type Config, configSchemas } from "./schemas";

const validate = (input?: Config): Config =>
  mapValues(configSchemas, (schema, key) =>
    schema.parse(input?.[key]),
  ) as Config;

const [value, setValue] = createState<Readonly<Config>>(load(validate()), {
  equals: isEqual,
});

createMissing(value.peek());

export const config = {
  path: CONFIG_DIR,
  value,
  reload: () => setValue(load),
  update: (edit: (draft: Config) => void) => {
    const current = value.peek();
    const draft = cloneDeep(current);
    edit(draft);

    const next = validate(draft);
    save(next, current);
    setValue(next);
  },
};
