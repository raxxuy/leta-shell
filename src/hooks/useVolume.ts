import { createBindings } from "@/lib/binding";
import AudioService from "@/services/audio";

export const useVolume = () => {
  const service = AudioService.get_default();

  return {
    ...createBindings(service.speaker, {
      mute: true,
      volume: true,
    }),
    setVolume: (volume: number) => service.setVolume(volume),
    toggleMute: () => service.toggleMute(),
  };
};
