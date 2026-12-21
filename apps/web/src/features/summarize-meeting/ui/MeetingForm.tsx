import { useRef, useState, type FormEvent } from 'react';
import type { MeetingSummary } from '../../../entities/meeting';
import { ApiError, postJson } from '../../../shared/api';
import { Actions, Button, Example, Feedback, Label, Meta, Text } from './styles';

const MAX_TRANSCRIPT_LENGTH = 20_000;
const EXAMPLE_TRANSCRIPT = 'Договорились выпустить первую версию в пятницу. Аня подготовит макет, Борис проверит форму.';

function getSubmissionErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 422) return 'Модель не смогла обработать эту расшифровку. Проверьте текст и повторите.';
    if (error.status === 429 || error.status === 503) return 'Обработка временно недоступна. Попробуйте чуть позже.';
    if (error.status === 504) return 'Обработка заняла слишком много времени. Попробуйте ещё раз.';
  }
  return 'Не удалось обработать встречу. Попробуйте ещё раз.';
}

export function MeetingForm({ onResult }: { onResult: (result: MeetingSummary | null) => void }) {
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [isTranscriptInvalid, setTranscriptInvalid] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);
  const transcriptField = useRef<HTMLTextAreaElement>(null);
  const submissionInProgress = useRef(false);

  function updateTranscript(value: string) {
    setTranscript(value);
    setError('');
    setTranscriptInvalid(false);
    onResult(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const trimmedTranscript = transcript.trim();
    if (!trimmedTranscript || trimmedTranscript.length > MAX_TRANSCRIPT_LENGTH) {
      setTranscriptInvalid(true);
      setError(trimmedTranscript
        ? 'Сократите расшифровку до 20 000 символов.'
        : 'Вставьте текст встречи.');
      transcriptField.current?.focus();
      return;
    }

    submissionInProgress.current = true;
    setError('');
    setSubmitting(true);
    onResult(null);
    try {
      const summary = await postJson<MeetingSummary>('/api/meetings/summarize', {
        transcript: trimmedTranscript,
      });
      onResult(summary);
    } catch (failure) {
      setError(getSubmissionErrorMessage(failure));
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Label htmlFor="transcript">Расшифровка встречи</Label>
      <Text
        id="transcript"
        ref={transcriptField}
        value={transcript}
        readOnly={isSubmitting}
        aria-invalid={isTranscriptInvalid}
        aria-describedby={isTranscriptInvalid ? 'transcript-error transcript-meta' : 'transcript-meta'}
        placeholder="Вставьте сюда текст разговора…"
        onChange={event => updateTranscript(event.target.value)}
      />
      <Meta id="transcript-meta">{transcript.length.toLocaleString('ru-RU')} / 20 000</Meta>
      {error && <Feedback id="transcript-error" role="alert">{error}</Feedback>}
      <Actions>
        <Button type="submit" disabled={isSubmitting}>Сформировать резюме</Button>
        <Example type="button" disabled={isSubmitting} onClick={() => updateTranscript(EXAMPLE_TRANSCRIPT)}>
          Вставить пример
        </Example>
      </Actions>
      {isSubmitting && <p role="status">Анализируем встречу…</p>}
    </form>
  );
}
