import { execAsync } from "@gnim-js/io/process";

export const exec = (command: string | string[], shell = "bash") =>
  execAsync(typeof command === "string" ? [shell, "-c", command] : command);
