import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { RsvpPayload } from "../types";

export async function saveRsvp({ name }: RsvpPayload): Promise<void> {
  // Firestore retries writes forever when it can't reach the server; give up so the UI shows an error.
  const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000));
  await Promise.race([addDoc(collection(db, "rsvps"), { name: name.trim(), createdAt: serverTimestamp() }), timeout]);
}
