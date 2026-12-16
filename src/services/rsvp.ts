import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { RsvpPayload } from "../types";

// Cada pessoa (inclusive familiares) vira um documento: a lista conta certo e as regras do Firestore não mudam.
export async function saveRsvp({ name, members = [] }: RsvpPayload): Promise<void> {
  const batch = writeBatch(db);
  [name, ...members]
    .map((n) => n.trim())
    .filter((n) => n.length > 1) // as regras recusam nomes com menos de 2 letras
    .forEach((n) => batch.set(doc(collection(db, "rsvps")), { name: n.slice(0, 80), createdAt: serverTimestamp() }));
  // Firestore retries writes forever when it can't reach the server; give up so the UI shows an error.
  const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000));
  await Promise.race([batch.commit(), timeout]);
}
