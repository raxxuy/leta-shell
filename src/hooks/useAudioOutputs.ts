import { createBindings } from "@/lib/binding";
import AudioService from "@/services/audio";

export const useAudioOutputs = () => {
  const { audio } = AudioService.get_default();
  const { speakers } = createBindings(audio, { speakers: true });

  return { outputs: speakers.as((outputs) => outputs ?? []) };
};
