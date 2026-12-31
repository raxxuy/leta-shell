import Gtk from "gi://Gtk?version=4.0";
import type { CCProps, FC, JSX } from "gnim";
import { LayerWindow, Svg } from "gnim-kit";

export const intrinsics = {
  box: Gtk.Box,
  button: Gtk.Button,
  centerbox: Gtk.CenterBox,
  entry: Gtk.Entry,
  eventcontrollerfocus: Gtk.EventControllerFocus,
  eventcontrollerkey: Gtk.EventControllerKey,
  eventcontrollermotion: Gtk.EventControllerMotion,
  eventcontrollerscroll: Gtk.EventControllerScroll,
  gestureclick: Gtk.GestureClick,
  image: Gtk.Image,
  label: Gtk.Label,
  layerwindow: LayerWindow,
  overlay: Gtk.Overlay,
  picture: Gtk.Picture,
  revealer: Gtk.Revealer,
  scrolledwindow: Gtk.ScrolledWindow,
  scale: Gtk.Scale,
  svg: Svg,
};

type Intrinsics = typeof intrinsics;

type PropsOf<T> = T extends new (
  ...args: never[]
) => infer Widget
  ? CCProps<Widget> & JSX.IntrinsicClassAttributes<Widget>
  : T extends FC<infer Props>
    ? Props
    : never;

type IntrinsicProps = { [Tag in keyof Intrinsics]: PropsOf<Intrinsics[Tag]> };

declare module "gnim" {
  namespace JSX {
    interface IntrinsicElements extends IntrinsicProps {}
  }
}
