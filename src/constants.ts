import Gdk from "gi://Gdk?version=4.0";
import GLib from "gi://GLib?version=2.0";
import { buildPath } from "@/lib/fs";

export const APP_ID = "dev.raxxuy.leta-shell";
export const APP_NAME = "leta-shell";

export const SRC = GLib.getenv("LETA_SHELL_ASSETS") || GLib.get_current_dir();
export const CACHE_DIR = buildPath(GLib.get_user_cache_dir(), APP_NAME);
export const CONFIG_DIR = buildPath(GLib.get_user_config_dir(), APP_NAME);
export const STATE_DIR = buildPath(GLib.get_user_state_dir(), APP_NAME);

export const POINTER = Gdk.Cursor.new_from_name("pointer", null) as Gdk.Cursor;
