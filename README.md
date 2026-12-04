# Angel — 365 dias, uma eternidade ❤️

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## Rodar localmente
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # teste de produção
```

## Publicar (GitHub → Vercel)
1. Crie um repositório no GitHub e suba esta pasta (`git init`, `git add .`, `git commit`, `git push`).
2. Em vercel.com → **Add New → Project** → importe o repositório. A Vercel detecta Next.js sozinha
   (nenhuma configuração extra, sem `vercel.json`, sem Cloudflare).
3. **Deploy**. Você recebe o link público para enviar à Angel.
O site já sai com `noindex` (não aparece no Google).

## Onde editar tudo (`src/config/`)
| Arquivo | Conteúdo |
|---|---|
| `site.ts` | data do namoro, frases da abertura, carta, música, museu, sonhos |
| `photos.ts` | fotos da galeria e legendas |
| `quiz.ts` | perguntas, respostas e mensagens do quiz |
| `reasons.ts` | os 365 motivos (uma linha por motivo) |

### Adicionar fotos
1. Coloque o arquivo em `public/photos/`
2. `pip install pillow && python3 scripts/gen_photo_meta.py`
3. Adicione uma linha em `photos.ts`.

### Música
Coloque o MP3 em `public/music/nossa-musica.mp3`. Sem o arquivo, aparece o player do Spotify.

### Data do namoro
`site.startDate` em `src/config/site.ts` (já com fuso `-03:00` = America/Sao_Paulo).
