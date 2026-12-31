import Gdk from "gi://Gdk?version=4.0";

export const EASE_TIME = 45_000;
export const ENTER_KEYS: number[] = [Gdk.KEY_Return, Gdk.KEY_KP_Enter];
export const NEW_WINDOW_ACTION = /^new-?(window|workspace)$/i;
export const ROW_HEIGHT = 40;
export const VISIBLE_ROWS = 8;
export const WINDOW_NAME = "launcher";
