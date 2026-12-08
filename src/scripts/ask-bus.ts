// Lets any part of the page open the tutor panel with a quote and/or a question.
export interface AskRequest {
  quote?: string;
  prompt?: string;
  /** Send immediately instead of just filling the input. */
  send?: boolean;
}

export function askTutor(req: AskRequest) {
  window.dispatchEvent(new CustomEvent<AskRequest>('sts-ask', { detail: req }));
}
