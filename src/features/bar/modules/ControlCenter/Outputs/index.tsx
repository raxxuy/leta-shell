import type AstalWp from "gi://AstalWp?version=0.1";
import { type Accessor, For } from "gnim";
import { Orientation } from "@/enums";
import OutputRow from "./OutputRow";

interface OutputsProps {
  onSelect: () => void;
  outputs: Accessor<AstalWp.Endpoint[]>;
  revealed: Accessor<boolean>;
}

export default function Outputs({ onSelect, outputs, revealed }: OutputsProps) {
  return (
    <revealer revealChild={revealed}>
      <box class="pt-2" orientation={Orientation.VERTICAL}>
        <For each={outputs}>
          {(output) => <OutputRow onSelect={onSelect} output={output} />}
        </For>
      </box>
    </revealer>
  );
}
