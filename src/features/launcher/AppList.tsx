import type GioUnix from "gi://GioUnix?version=2.0";
import Gtk from "gi://Gtk?version=4.0";
import { type Accessor, computed, effect, For } from "gnim";
import EmptyState from "@/components/EmptyState";
import { Align, Orientation, PolicyType } from "@/enums";
import { createEased } from "@/lib/createEased";
import AppRow from "./AppRow";
import { EASE_TIME, ROW_HEIGHT, VISIBLE_ROWS } from "./constants";

interface AppListProps {
  apps: Accessor<GioUnix.DesktopAppInfo[]>;
  index: Accessor<number>;
  onOpen: (app: GioUnix.DesktopAppInfo) => void;
  onOpenNew: (app: GioUnix.DesktopAppInfo) => void;
  onSelect: (index: number) => void;
}

export default function AppList({
  apps,
  index,
  onOpen,
  onOpenNew,
  onSelect,
}: AppListProps) {
  const { animate, value: position } = createEased(index, EASE_TIME);

  const adjustment = new Gtk.Adjustment();

  const offset = computed(() =>
    Math.max(0, Math.round(position() * ROW_HEIGHT)),
  );

  effect(() => {
    apps();
    adjustment.clamp_page(offset(), offset() + ROW_HEIGHT);
  });

  return (
    <overlay>
      <scrolledwindow
        heightRequest={VISIBLE_ROWS * ROW_HEIGHT}
        hscrollbarPolicy={PolicyType.NEVER}
        onMap={() => adjustment.set_value(0)}
        vadjustment={adjustment}
        vscrollbarPolicy={PolicyType.EXTERNAL}
      >
        <overlay valign={Align.START}>
          <box
            heightRequest={apps.as(({ length }) => length * ROW_HEIGHT)}
            ref={animate}
          >
            <box
              class="bg-primary/25 rounded-xl"
              heightRequest={ROW_HEIGHT}
              hexpand
              marginTop={offset}
              valign={Align.START}
              visible={apps.as(({ length }) => length > 0)}
            />
          </box>
          <box orientation={Orientation.VERTICAL} slot="overlay">
            <For each={apps}>
              {(app, row) => (
                <AppRow
                  app={app}
                  onClicked={() => onOpen(app)}
                  onFocus={() => onSelect(row.peek())}
                  onOpenNew={() => onOpenNew(app)}
                  selected={computed(() => row() === index())}
                />
              )}
            </For>
          </box>
        </overlay>
      </scrolledwindow>
      <box slot="overlay" visible={apps.as(({ length }) => !length)}>
        <EmptyState
          hint="Try another name, or a word like music"
          icon="search"
          title="No apps found"
        />
      </box>
    </overlay>
  );
}
