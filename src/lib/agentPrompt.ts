import { scrollToIdWhenReady } from "@/lib/scrollToHash";

/** sessionStorage key for DeepEdge Agent → contact form handoff */
export const AGENT_PROMPT_KEY = "de-agent-prompt";

/** Store the prompt and move the visitor to the contact form. */
export function handOffAgentPrompt(prompt: string): boolean {
  const trimmed = prompt.trim();
  if (trimmed.length < 10) return false;

  const message = `DeepEdge Agent scope request\n\n${trimmed}`;
  try {
    sessionStorage.setItem(AGENT_PROMPT_KEY, message);
  } catch {
    /* private mode */
  }

  window.dispatchEvent(
    new CustomEvent("de-agent-prompt", { detail: { message } })
  );
  scrollToIdWhenReady("contact-form");
  return true;
}
