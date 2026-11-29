import { invitees } from "@/data/invitees";
import { sanitizeInviteeName } from "@/lib/invitation";

/**
 * Short personal link: /invite?id=101 looks the name up in src/data/invitees.ts.
 * The older /invite?to=Name still works. An unknown id shows the generic greeting.
 */
export function resolveInviteeName(search: Record<string, unknown>): string | undefined {
  const id = search["id"];
  if (typeof id === "string" || typeof id === "number") {
    const key = String(id).trim();
    if (Object.prototype.hasOwnProperty.call(invitees, key)) return sanitizeInviteeName(invitees[key]);
  }
  return sanitizeInviteeName(search["to"]);
}