import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/api/client';
import type { WhisperModelSize } from '@/api/types';
import type { LanguageCode } from '@/constants/languages';

export function useTranscription() {
  return useMutation({
    mutationFn: ({
      file,
      language,
      model,
    }: {
      file: File;
      language?: LanguageCode;
      model?: WhisperModelSize;
    }) => apiClient.transcribeAudio(file, language, model),
  });
}
