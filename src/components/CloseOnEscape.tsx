import Gdk from "gi://Gdk?version=4.0";

export default function CloseOnEscape() {
  return (
    <eventcontrollerkey
      onKeyPressed={({ widget }, key) => {
        if (key !== Gdk.KEY_Escape) return false;
        widget?.set_visible(false);
        return true;
      }}
    />
  );
}
