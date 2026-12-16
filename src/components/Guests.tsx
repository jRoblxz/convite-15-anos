import { useEffect, useState } from "react";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import type { User } from "firebase/auth";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import { app, db } from "../lib/firebase";
import { event } from "../config/event";

const auth = getAuth(app);
type Guest = { id: string; name: string; at?: Date };

// Texto pronto para colar no WhatsApp/notas: nomes únicos em ordem alfabética.
export function report(list: Guest[]) {
  const names = [...new Map(list.map((g) => [g.name.trim().toLowerCase(), g.name.trim()])).values()]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
  return [`Confirmados · 15 anos de ${event.celebrantName}`, `Total: ${names.length}`, "", ...names.map((n, i) => `${i + 1}. ${n}`)].join("\n");
}

// Página da aniversariante: abra o site com ?lista no final do endereço.
export default function Guests() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [list, setList] = useState<Guest[] | null>(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => onAuthStateChanged(auth, setUser), []);
  useEffect(() => {
    if (!user) return;
    setErr("");
    return onSnapshot(
      query(collection(db, "rsvps"), orderBy("createdAt", "desc")),
      (s) => setList(s.docs.map((d) => ({ id: d.id, name: d.data().name, at: d.data().createdAt?.toDate() }))),
      () => setErr(`A conta ${user.email} não tem acesso à lista.`)
    );
  }, [user]);

  const copy = () => navigator.clipboard.writeText(report(list ?? []))
    .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
    .catch(() => setErr("Não foi possível copiar. Selecione a lista e copie manualmente."));
  const remove = (g: Guest) => {
    if (!confirm(`Excluir ${g.name} da lista?`)) return;
    deleteDoc(doc(db, "rsvps", g.id)).catch(() => setErr(`Não foi possível excluir ${g.name}.`));
  };
  const login = () => signInWithPopup(auth, new GoogleAuthProvider()).catch((e) => setErr(`Não foi possível entrar (${e.code ?? e.message}).`));

  return (
    <main>
      <section className="scene in">
        <h2>Lista de confirmados</h2>
        {user === undefined ? <p>Carregando…</p> : !user ? (
          <button className="btn" onClick={login}>Entrar com Google</button>
        ) : (
          <>
            {list && !err && <p role="status">{list.length} {list.length === 1 ? "pessoa confirmou" : "pessoas confirmaram"}</p>}
            <ol style={{ textAlign: "left", width: "100%", display: "grid", gap: ".5rem" }}>
              {list?.map((g) => (
                <li key={g.id}>
                  {g.name}
                  {g.at && <small className="note"> · {g.at.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small>}
                  <button className="del" aria-label={`Excluir ${g.name}`} onClick={() => remove(g)}>Excluir</button>
                </li>
              ))}
            </ol>
            {!!list?.length && <button className="btn" onClick={copy}>{copied ? "Copiado!" : "Copiar lista"}</button>}
            <button className="btn ghost" onClick={() => { setList(null); signOut(auth); }}>Sair</button>
          </>
        )}
        <p role="alert" className="err">{err}</p>
      </section>
    </main>
  );
}
