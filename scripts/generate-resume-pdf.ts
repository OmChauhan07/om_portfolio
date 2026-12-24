import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";

const publicDir = path.resolve(process.cwd(), "public");
const canonicalResume = path.join(publicDir, "Om_Chauhan_Resume.pdf");
const resumeAlias = path.join(publicDir, "Om.pdf");

if (!existsSync(canonicalResume)) {
  throw new Error(`Current resume not found: ${canonicalResume}`);
}

copyFileSync(canonicalResume, resumeAlias);
console.log(`Synced ${resumeAlias} from ${canonicalResume}`);
