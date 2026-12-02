# LimPeira — Landing Page

Landing page do **LimPeira**, aplicativo de zeladoria urbana colaborativa de Limeira – SP. Moradores registram problemas como mato alto em calçadas, praças e terrenos públicos (com foto, localização por GPS e nível de urgência) e acompanham a solução pelo protocolo.

## Tecnologias

- [Next.js](https://nextjs.org) 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- [lucide-react](https://lucide.dev) (ícones)

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Outros comandos:

```bash
npm run build   # build de produção
npm run start   # servidor de produção
npm run lint    # verificação de código
```

## Estrutura

```
src/
├── app/                 # layout, página principal, estilos globais e favicon
├── assets/fotos/        # fotos reais usadas na página
├── components/
│   ├── sections/        # seções da landing (Hero, Carrossel, Fotos, FAQ…)
│   ├── Header.tsx       # faixa de aviso, menu e menu mobile
│   ├── Logo.tsx         # logo "Pino-laranja"
│   ├── Mascot.tsx       # mascote "Fatia" e a família cítrica
│   └── Reveal.tsx       # animação de entrada ao rolar
└── lib/site.ts          # configurações (e-mail, links das lojas)
```

## Antes de publicar

Preencha em `src/lib/site.ts`:

- `contactEmail`: e-mail de contato do projeto
- `playStoreUrl` / `appStoreUrl`: links do app nas lojas (enquanto vazios, os botões mostram "Em breve")
