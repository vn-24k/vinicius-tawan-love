# Vinicius Silva & Tawan Kannika — Transcontinental Love

Uma celebração viva do amor transcontinental unindo São Paulo (Brasil) e Bangkok (Tailândia).

## Destaques da Experiência

- **Relógios Globais & Telemetria em Tempo Real:** Sincronização exata dos horários de São Paulo (UTC-3) e Bangkok (UTC+7) segundo a segundo, com identificação das fases solares e noturnas.
- **Estações Meteorológicas ao Vivo:** Conexão com sensores meteorológicos em tempo real, informando temperatura, condições do céu, umidade e velocidade do vento em ambas as capitais.
- **Simulador de Rota Transcontinental:** Visualização dinâmica da trajetória geodésica entre Guarulhos (GRU) e Suvarnabhumi (BKK) através de 16.540 km.
- **Alquimia Cultural:** Integração entre gastronomia, costumes, língua e harmonia espiritual do Brasil e da Tailândia.
- **Motor de Áudio Procedural:** Paisagem sonora cinematográfica com acordes orquestrados via Web Audio API e micro-sons táteis.
- **Mural de Votos & Celebração:** Espaço interativo para registro de votos com celebração visual festiva.
- **Cápsula de Instrumentos Táteis:** Gaveta retrátil de instrumentos de conexão com comutadores de fuso, selos de promessa e passaportes afetivos.

## Desenvolvimento

```bash
npm install
npm run dev      # servidor local em http://localhost:3000
npm run build    # checagem de tipos (tsc) + build de produção
```

- **Imagens:** as fotos importadas com query (ex.: `foto.jpg?w=480;960&format=webp&as=srcset`) são convertidas para WebP em várias larguras no build pelo `vite-imagetools` (veja `src/data/images.ts`). Os originais em JPG continuam no repositório como fonte.
- **Conteúdo:** pratos (`src/data/dishes.json`), recados iniciais do mural (`src/data/guestbook.json`) e frases do letreiro (`src/data/marquee.json`) ficam separados do código. Os textos bilíngues estão em `src/context/LanguageContext.tsx`.
- **Mural de recados:** as mensagens novas ficam salvas no `localStorage` do navegador de quem escreveu (até 50 mensagens).
- **Acessibilidade:** as animações respeitam `prefers-reduced-motion` e pausam quando a aba fica oculta.
- `build_uiverse_components.py` é um gerador (com caminhos da máquina original) que cria `src/components/uiverse-elements.tsx`, usado apenas pela gaveta `ConnectionDrawer.tsx` (atualmente não montada na página).

---
© 2026 Vinicius Silva & Tawan Kannika. Todos os direitos reservados.
