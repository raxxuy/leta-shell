import AstalWp from "gi://AstalWp?version=0.1";
import { clamp } from "es-toolkit";
import { register } from "gnim/gobject";
import { BaseService } from "./base";

@register
export default class AudioService extends BaseService {
  get audio(): AstalWp.Audio {
    return AstalWp.get_default().audio;
  }

  get speaker(): AstalWp.Endpoint {
    return this.audio.defaultSpeaker;
  }

  setVolume(volume: number): void {
    this.speaker.set_volume(clamp(volume, 0, 1));
    this.speaker.set_mute(false);
  }

  toggleMute(): void {
    this.speaker.set_mute(!this.speaker.mute);
  }
}
