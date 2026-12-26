import GLib from "gi://GLib?version=2.0";
import { exit, programArgs, programInvocationName } from "system";
import { App } from "./App";
import { APP_NAME } from "./constants";

GLib.set_prgname(APP_NAME);
GLib.set_application_name(APP_NAME);
GLib.setenv("LD_PRELOAD", "", true);

const app = new App();
app
  .runAsync([programInvocationName, ...programArgs])
  .then(exit)
  .catch(console.error);
