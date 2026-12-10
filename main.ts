// Your Mom's Most Repeated Line — the dinner-table sentence, word for word:
// cold rice, the phone, ruined eyes, and the cook-once rule, in one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Makan dulu, nasinya keburu dingin! HP taruh, mata kamu rusak nanti; Ibu masak cuma sekali—kalau lapar tengah malam, goreng telur sendiri, jangan bangunkan Ibu!";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("entry.txt", entry, "utf8");
}
