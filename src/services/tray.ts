import AstalTray from "gi://AstalTray?version=0.1";
import { type Accessor, bind, mapList, runScope } from "gnim";
import { callSync, createInterfaceInfo, method } from "gnim/dbus";
import { register } from "gnim/gobject";
import { BaseService } from "./base";

interface TrayEntry {
  item: AstalTray.TrayItem;
  pid: number | null;
}

const sessionBus = createInterfaceInfo("org.freedesktop.DBus", {
  GetConnectionUnixProcessID: method(["s"], ["u"]),
});

@register
export default class TrayService extends BaseService {
  readonly entries: Accessor<TrayEntry[]>;

  constructor() {
    super();

    this.entries = runScope(this.scope, () => {
      const items = bind(AstalTray.get_default(), "items");
      return mapList(items, (item) => ({ item, pid: this.findPid(item) }));
    });
  }

  private findPid({ itemId }: AstalTray.TrayItem): number | null {
    const [busName = ""] = itemId.split("/");

    try {
      const [pid] = callSync(sessionBus, "GetConnectionUnixProcessID", [
        busName,
      ]);
      return pid;
    } catch {
      return null;
    }
  }
}
