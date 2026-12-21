export interface MeetingSummary {
  summary: string;
  tasks: Array<{ description: string; assignee: string | null; dueDate: string | null }>;
}
