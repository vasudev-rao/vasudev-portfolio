import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

/** True only if /public/resume.pdf exists at build/render time, so the Download Resume button never points at a missing file. */
export function hasResume(): boolean {
  return existsSync(join(process.cwd(), "public", "resume.pdf"));
}
