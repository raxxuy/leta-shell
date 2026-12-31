import z from "zod";
import { STATE_DIR } from "@/constants";
import { createFileStore } from "@/lib/createFileStore";

export const state = createFileStore(STATE_DIR, {
  launches: z.record(z.string(), z.number()).prefault({}),
});
