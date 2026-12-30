import type Gio from "gi://Gio?version=2.0";
import type GLib from "gi://GLib?version=2.0";
import { connectSignal, createState } from "gnim";
import { bindFields } from "@/lib/binding";
import type { MenuItem } from "./createMenuItems";

export const createMenuAction = (
  group: Gio.ActionGroup,
  { action, target }: MenuItem,
) => {
  const isChecked = (state: GLib.Variant | null) =>
    (target ? state?.equal(target) : state?.get_boolean()) ?? false;

  const readState = () => ({
    checked: isChecked(group.get_action_state(action)),
    enabled: group.get_action_enabled(action),
  });

  const [state, setState] = createState(readState());
  const update = () => setState(readState());

  connectSignal(group, `action-enabled-changed::${action}`, update);
  connectSignal(group, `action-state-changed::${action}`, update);

  return {
    ...bindFields(state),
    activate: () => group.activate_action(action, target),
  };
};
