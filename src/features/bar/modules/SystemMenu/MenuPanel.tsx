import BarPanel, { type BarPanelProps } from "@/features/bar/BarPanel";

export default function MenuPanel(props: Omit<BarPanelProps, "class">) {
  return <BarPanel {...props} class="min-w-48 rounded-2xl p-3" />;
}
