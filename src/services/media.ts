import AstalMpris from "gi://AstalMpris?version=0.1";
import { union, without } from "es-toolkit";
import {
  bind,
  createState,
  mapList,
  onCleanup,
  renderEffect,
  runScope,
} from "gnim";
import { register } from "gnim/gobject";
import { BaseService } from "./base";

@register
export default class MediaService extends BaseService {
  private readonly state = createState<AstalMpris.Player[]>([]);
  readonly players = this.state[0];

  constructor() {
    super();

    runScope(this.scope, () => {
      const available = bind(AstalMpris.get_default(), "players");
      const tracked = mapList(available, (player) => this.track(player));
      renderEffect(() => void tracked());
    });
  }

  private track(player: AstalMpris.Player): void {
    const [, setPlayers] = this.state;
    const status = bind(player, "playback-status");

    setPlayers((players) => union(players, [player]));
    onCleanup(() => setPlayers((players) => without(players, player)));

    renderEffect(() => {
      if (status() !== AstalMpris.PlaybackStatus.PLAYING) return;
      setPlayers((players) => union([player], players));
    });
  }
}
