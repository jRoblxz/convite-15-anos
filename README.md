# Convite de 15 anos

React + TypeScript (Vite) + Firebase Firestore.

## Rodando

1. `npm install`
2. Copie `.env.example` para `.env.local` e preencha com os dados do Firebase.
3. `npm run dev`

## Firebase (uma vez só)

1. Crie um projeto em https://console.firebase.google.com
2. Adicione um app Web (ícone `</>`) e copie as chaves para o `.env.local`.
3. Em **Firestore Database**, crie o banco (modo produção).
4. Na aba **Regras**, cole o conteúdo de `firestore.rules` e publique.
5. As confirmações aparecem na coleção `rsvps`, no próprio console.

## Onde editar

- Dados do evento (nome, data, local): `src/config/event.ts`
- Seções da página: `src/components/`
- Acesso ao Firebase: `src/lib/firebase.ts` e `src/services/rsvp.ts`

## Vercel

O `.env.local` não vai para o GitHub, então o Vercel não tem as chaves do Firebase.
Em **Vercel > projeto > Settings > Environment Variables**, crie as 6 variáveis `VITE_FIREBASE_*`
(mesmos valores do `.env.local`) e faça **Redeploy**. Sem isso o "Confirmar presença" não salva.

## Lista de confirmados (para a aniversariante)

Abra o site com `?lista` no final (ex.: `https://seu-site.vercel.app/?lista`) e entre com o Google.

Uma vez só, no console do Firebase:
1. **Authentication > Sign-in method**: ative o **Google**.
2. **Authentication > Settings > Authorized domains**: adicione o domínio do Vercel.
3. Em `firestore.rules`, troque `EMAIL_DA_DONA@gmail.com` pelo e-mail Google dela e publique as regras.
