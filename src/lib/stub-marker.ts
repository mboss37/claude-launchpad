/**
 * LP-STUB markers wrap AI-recommended boilerplate injected by `doctor --fix`.
 * The intent analyzer treats a marked section as "not satisfied" so the user
 * sees the flag until they replace the stub with real content (or delete the markers).
 */

export const LP_STUB_OPEN = "<!-- LP-STUB: ai-recommended -->";
export const LP_STUB_CLOSE = "<!-- /LP-STUB -->";

export function wrapStub(content: string): string {
  return `${LP_STUB_OPEN}\n${content}\n${LP_STUB_CLOSE}`;
}
