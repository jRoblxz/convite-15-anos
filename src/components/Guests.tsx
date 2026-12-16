import { useEffect, useState } from "react";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import type { User } from "firebase/auth";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { app, db } from "../lib/firebase";

const auth = getAuth(app);
type Guest = { id: string; name: string; at?: Date };

// Página da aniversariante: abra o site com ?lista no final do endereço.
export default function Guests() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [list, setList] = useState<Guest[] | null>(null);
  const [err, setErr] = useState("");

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
                </li>
              ))}
            </ol>
            <button className="btn ghost" onClick={() => { setList(null); signOut(auth); }}>Sair</button>
          </>
        )}
        <p role="alert" className="err">{err}</p>
      </section>
    </main>
  );
}
