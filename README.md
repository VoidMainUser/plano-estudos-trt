# Plano de estudos — TRT4 2026 — Analista e Técnico Judiciário · TI

Material de estudo para os cargos de **Analista Judiciário (código 14)** e **Técnico Judiciário (código 22)** — Área Apoio Especializado, Especialidade Tecnologia da Informação — do concurso do **TRT4 (RS)**, Edital nº 01/2026, banca **FCC**.

**Site:** <https://voidmainuser.github.io/plano-estudos-trt/>

## Arquivos

- `plano-de-estudos.md` — roteiro completo: o jogo, método, prioridades, 24 módulos, calendário dia a dia (15/12/2026 → 22/01/2027), redação, simulados, contingências e logística.
- `pontos-chave.md` — revisão de alto rendimento por módulo, com pegadinhas, versões para memorizar e erros clássicos.
- `guia-estudo-com-ia.md` — protocolo para usar o Hermes Agent como tutor durante o plano: briefing do módulo, plantão de questões, diagnóstico de erros por lote, recuperação ativa e caderno de erros.
- `analista-judiciario-ti.md` / `tecnico-judiciario-ti.md` — mapeamento fiel do Anexo II (Conteúdos Programáticos) de cada cargo.
- `edital_TRT4_2026_FCC.pdf` — Edital nº 01/2026 (DOU de 22/10/2026).
- `site/` — site estático do plano e dos pontos-chave (HTML/CSS/JS, sem build step).
- `.github/workflows/deploy-pages.yml` — workflow que publica `site/` no GitHub Pages a cada push.

## Rodar o site localmente

```bash
python -m http.server 8000 --directory site
```

Depois abra <http://localhost:8000>.

## Deploy

O GitHub Pages está configurado com origem **GitHub Actions**. A cada push para o remoto, o workflow `Deploy do site para GitHub Pages` empacota a pasta `site/` e publica em <https://voidmainuser.github.io/plano-estudos-trt/>.

O progresso do calendário e a preferência de tema ficam salvos apenas no navegador (`localStorage`).
