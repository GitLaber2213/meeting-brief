import { useState } from 'react';
import type { MeetingSummary } from '../../../entities/meeting';
import { MeetingForm } from '../../../features/summarize-meeting';
import { Card, Header, Layout, Result, TaskList } from './styles';

export function MeetingPage() {
  const [meetingSummary, setMeetingSummary] = useState<MeetingSummary | null>(null);

  return (
    <Layout>
      <Header>
        <h1>Итоги встречи</h1>
        <p>Вставьте расшифровку, чтобы получить краткое резюме и список задач.</p>
      </Header>
      <Card>
        <MeetingForm onResult={setMeetingSummary} />
      </Card>
      <Result aria-live="polite">
        {meetingSummary && (
          <>
            <Card as="section" aria-labelledby="summary-heading">
              <h2 id="summary-heading">Резюме встречи</h2>
              <p>{meetingSummary.summary}</p>
            </Card>
            <Card as="section" aria-labelledby="tasks-heading">
              <h2 id="tasks-heading">Задачи</h2>
              {meetingSummary.tasks.length === 0 ? (
                <p>На встрече не зафиксировали задач.</p>
              ) : (
                <TaskList>
                  {meetingSummary.tasks.map(({ description, assignee, dueDate }, index) => (
                    <li key={index}>
                      <strong>{description}</strong>
                      {assignee && <span>Ответственный: {assignee}</span>}
                      {dueDate && <span>Срок: {dueDate}</span>}
                    </li>
                  ))}
                </TaskList>
              )}
            </Card>
          </>
        )}
      </Result>
    </Layout>
  );
}
