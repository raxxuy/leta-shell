import Gio from "gi://Gio?version=2.0";
import type GObject from "gi://GObject?version=2.0";
import { monitorFile } from "@gnim-js/io/fs";
import { connectSignal, onCleanup, renderEffect } from "gnim";

type Method = (...args: never[]) => unknown;
type Setup = (instance: object) => void;

const SETTLED = [
  Gio.FileMonitorEvent.CHANGES_DONE_HINT,
  Gio.FileMonitorEvent.DELETED,
  Gio.FileMonitorEvent.RENAMED,
  Gio.FileMonitorEvent.MOVED_IN,
  Gio.FileMonitorEvent.MOVED_OUT,
];

const setups = new Map<object, Setup[]>();

const defineDecorator =
  <F extends Method>(setup: (method: F) => void) =>
  <T extends F>(
    prototype: object,
    name: string | symbol,
    _descriptor: TypedPropertyDescriptor<T>,
  ): void => {
    const setupInstance: Setup = (instance) =>
      setup(Reflect.get(instance, name).bind(instance));

    setups.set(prototype, [...(setups.get(prototype) ?? []), setupInstance]);
  };

export const activateDecorators = (instance: object): void => {
  let prototype = Object.getPrototypeOf(instance);

  while (prototype) {
    setups.get(prototype)?.forEach((setup) => void setup(instance));
    prototype = Object.getPrototypeOf(prototype);
  }
};

export const connect = (signal: string, getEmitter: () => GObject.Object) =>
  defineDecorator((method) => {
    connectSignal(getEmitter(), signal as never, method as never);
  });

export const watchFile = (
  getPaths: () => string | readonly string[],
  ...events: Gio.FileMonitorEvent[]
) =>
  defineDecorator<(path: string, event: Gio.FileMonitorEvent) => void>(
    (method) => {
      const watched = events.length ? events : SETTLED;

      renderEffect(() => {
        [getPaths()].flat().forEach((path) => {
          const monitor = monitorFile(path, (changed, event) => {
            if (watched.includes(event)) method(changed, event);
          });

          onCleanup(() => monitor.cancel());
        });
      });
    },
  );
