import { CONFIG_DIR } from "@/constants";
import { createFileStore } from "@/lib/createFileStore";
import { configSchemas } from "./schemas";

export const config = createFileStore(CONFIG_DIR, configSchemas);
