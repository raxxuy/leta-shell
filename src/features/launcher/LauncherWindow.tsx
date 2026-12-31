import Gdk from "gi://Gdk?version=4.0";
import type GioUnix from "gi://GioUnix?version=2.0";
import { computed } from "gnim";
import CloseOnEscape from "@/components/CloseOnEscape";
import Icon from "@/components/Icon";
import type { WindowProps } from "@/components/types";
import {
  Align,
  InputHints,
  Orientation,
  Overflow,
  PropagationPhase,
} from "@/enums";
import { useApps } from "@/hooks/useApps";
import { useTheme } from "@/hooks/useTheme";
import { toggle } from "@/lib/requests";
import AppList from "./AppList";
import { ENTER_KEYS, WINDOW_NAME } from "./constants";
import { createEntry } from "./createEntry";
import { createOpener } from "./createOpener";
import { createSearch } from "./createSearch";
import Footer from "./Footer";

export default function LauncherWindow({
  application,
}: Pick<WindowProps, "application">) {
  const { spacing } = useTheme();
  const { countLaunch } = useApps();

  const { index, query, results, selected, search, select } = createSearch();
  const { setEntry, blockMenu, focusEntry, leaveEntry, typeInEntry } =
    createEntry();
  const { findWindow, findNewWindowAction, openApp, openNew } = createOpener();

  const heading = query.as((text) =>
    text.trim() ? "Results" : "Applications",
  );

  const running = computed(() => !!findWindow(selected()));
  const canOpenNew = computed(
    () => running() && !!findNewWindowAction(selected()),
  );

  const open = (app?: GioUnix.DesktopAppInfo, launch = openApp) => {
    if (!app) return;
    toggle(WINDOW_NAME, application);
    launch(app);
    countLaunch(app);
  };

  const openNewOnCtrlEnter = (key: number, state: Gdk.ModifierType) => {
    if (!(state & Gdk.ModifierType.CONTROL_MASK)) return false;
    if (!ENTER_KEYS.includes(key)) return false;

    open(selected.peek(), openNew);
    return true;
  };

  return (
    <layerwindow
      anchor={["top", "bottom", "left", "right"]}
      application={application}
      hideOnClose
      keyboardMode="on-demand"
      name={WINDOW_NAME}
      namespace="leta-shell"
      onShow={() => {
        search("");
        focusEntry();
      }}
    >
      <CloseOnEscape />
      <overlay>
        <button actionName="window.close" focusable={false} />
        <box
          class="glass mt-50 min-w-150 rounded-[20px] border shadow-xl"
          halign={Align.CENTER}
          orientation={Orientation.VERTICAL}
          overflow={Overflow.HIDDEN}
          slot="overlay"
          valign={Align.START}
        >
          <eventcontrollerkey
            onKeyPressed={(_, key, _code, state) =>
              openNewOnCtrlEnter(key, state)
            }
          />
          <box class="text-foreground px-5" spacing={spacing.md}>
            <Icon class="text-muted" name="search" size="lg" />
            <entry
              class="caret-primary min-h-13 pl-0.5 text-base"
              hexpand
              inputHints={InputHints.NO_EMOJI}
              onActivate={() => open(selected.peek())}
              onNotifyText={({ text }) => search(text)}
              placeholderText="Search apps"
              ref={setEntry}
              text={query}
            >
              <eventcontrollerfocus onEnter={() => select(0)} />
              <gestureclick
                button={Gdk.BUTTON_SECONDARY}
                onPressed={blockMenu}
                propagationPhase={PropagationPhase.CAPTURE}
              />
              <eventcontrollerkey onKeyPressed={(_, key) => leaveEntry(key)} />
            </entry>
          </box>
          <box
            class="border-foreground/10 border-t p-2"
            orientation={Orientation.VERTICAL}
          >
            <eventcontrollerkey onKeyPressed={typeInEntry} />
            <label
              class="text-muted px-2.5 pt-1 pb-2 text-xs font-semibold"
              label={heading}
              xalign={0}
            />
            <AppList
              apps={results}
              index={index}
              onOpen={open}
              onOpenNew={(app) => open(app, openNew)}
              onSelect={select}
            />
          </box>
          <Footer
            canOpenNew={canOpenNew}
            count={results.as(({ length }) => length)}
            running={running}
          />
        </box>
      </overlay>
    </layerwindow>
  );
}
