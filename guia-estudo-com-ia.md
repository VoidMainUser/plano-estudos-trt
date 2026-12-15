# Guia de estudo com IA — Hermes Agent

**Como usar o Hermes Agent como tutor durante o plano de estudos do TRT4 2026 (Analista e Técnico Judiciário · TI).**
O **Estratégia** continua sendo a fonte de PDF e banco de questões; o **Hermes** é o plantão de explicação, diagnóstico e recuperação ativa. Este protocolo é do Hermes Agent e **independe do modelo** configurado nele: o que vale é o contrato de interação descrito aqui, não o LLM da vez.

> **Arquivos relacionados:** [plano-de-estudos.md](plano-de-estudos.md) (o que estudar e quando) · [pontos-chave.md](pontos-chave.md) (o mínimo de cada módulo) · [mapeamento Analista](analista-judiciario-ti.md) · [mapeamento Técnico](tecnico-judiciario-ti.md) · [edital](edital_TRT4_2026_FCC.pdf).

---

## 1. O contrato

| Quem | Faz |
|---|---|
| **Você** | Lê o PDF do Estratégia, faz as questões, traz prints/transcrições, testa a explicação com as próprias palavras e diz onde travou. |
| **Hermes** | Dá o briefing do módulo, explica o conceito, diagnostica o erro, cria questões originais no estilo FCC, faz a recuperação ativa e mantém o `caderno-de-erros.md`. |
| **Ninguém** | O Hermes não vê sua conta do Estratégia, não acompanha sua tela e não reproduz questões do Estratégia em série; você precisa trazer o material (print ou texto). Em caso de divergência, vale o **edital**. |

**Por que funciona:** explicação sob demanda ataca exatamente o ponto que você errou; classificar a causa do erro separa "não sei o conceito" de "sabia e marquei errado"; e a recuperação ativa (responder sem consultar e explicar com suas palavras) é o teste mais honesto de que o conceito foi entendido — não apenas reconhecido.

---

## 2. O ciclo de quatro loops

### 2.1 Briefing — antes do bloco (2–3 min)

**Quando:** antes de ler o PDF do módulo do dia.
**Você pede:** "Briefing M08: 5 conceitos que estruturam o módulo + 3 pegadinhas, em até 1 tela."
**O Hermes entrega:** o esqueleto do módulo (para grifar o PDF com critério), as confusões clássicas e 1 pergunta para você levar para a leitura.
**Objetivo:** encurtar a leitura e chegar nas questões já com o mapa do terreno.

### 2.2 Plantão de questão — durante o bloco

**Quando:** travou numa questão (mesmo que acerte por chute).
**Você manda:** o módulo (`Mxx`), o print ou o texto da questão, o que marcou, o gabarito e — se possível — uma linha de "por que marquei".
**O Hermes devolve:**
1. o conceito em uma explicação curta (do zero, se precisar);
2. por que a alternativa correta é correta;
3. por que **cada** distrator é distrator;
4. uma regra de bolso para memorizar;
5. 1–2 miniperguntas de verificação — **você responde sem consultar** antes de seguir.

**Sobre questões:** o Hermes explica o conceito e, quando for o caso, cria questões **originais** no estilo FCC para fixar; não copia as questões do Estratégia.

### 2.3 Diagnóstico por lote — depois do bloco ou no fim de semana

**Quando:** terminou um bloco de questões ou a semana.
**Você manda:** "Errei 4 de 20 em M04. Segue print." (ou a lista transcrita).
**O Hermes faz:**
- agrupa os erros por causa — **conceito** (não sabia), **detalhe** (sabia a regra, esqueceu o detalhe), **interpretação** (não entendeu o comando) ou **chute** (acertou/errou por sorte);
- mostra o padrão ("seus erros em M04 são todos de tempo de compilação × execução");
- gera 5 questões novas para reter;
- atualiza o `caderno-de-erros.md` e o status do módulo.

### 2.4 Fechamento — recuperação ativa

**Quando:** ao fim de um módulo, ou nos checkpoints de sábado/domingo.
**Você pede:** "Fechamento M12: me faz 10 perguntas de recuperação, uma por vez, sem mostrar a resposta."
**O Hermes pergunta; você responde sem consultar e explica com suas palavras.**
Só então o módulo é marcado como **dominado**. O critério de "entendi":

- [ ] explico o conceito em **2–3 frases**, sem consultar;
- [ ] dou **um exemplo e um contraexemplo**;
- [ ] aponto **por que os distratores** estão errados;
- [ ] acerto **≥ 80%** em 10 questões do módulo sem consultar;
- [ ] o erro correspondente do caderno foi revisado em **D+3 e D+10**.

**O truque de explicação:** consiga dizer, para cada conceito, **o que é, para que serve, como se aplica e onde se confunde**. Se travar em um dos quatro, o conceito ainda não está dominado — volta ao PDF daquele subtema e repete o loop.

---

## 3. O caderno de erros (o que o Hermes mantém)

Arquivo na pasta: `caderno-de-erros.md` (criado na primeira sessão de diagnóstico).

Cada linha do caderno:

| Data | Módulo | Questão / fonte | Marquei | Gabarito | Causa | Regra em 1 linha | Revisar em | Status |
|---|---|---|---|---|---|---|---|---|

- **Causa:** conceito · detalhe · interpretação · chute.
- **Revisar em:** D+3 e D+10 (marque na sua agenda; refaça só as questões erradas na revisão).
- **Status por módulo:** `dominado` · `em dúvida` · `revisar` — o Hermes atualiza quando você manda o lote.

**Divisão de trabalho:** o [plano de estudos](plano-de-estudos.md) continua sendo a fonte de "o que estudar amanhã"; o caderno é a fonte de "o que eu ainda errei e preciso revisar".

---

## 4. Como chamar o Hermes — modelos de pedido

Copie, troque o módulo e cole:

- **Briefing:** `Briefing M08: 5 conceitos-chave + 3 pegadinhas, em até 1 tela.`
- **Plantão:** `M01 — print da questão [anexo]. Marquei B, gabarito D. Explica do zero e me dá 2 perguntas de verificação.`
- **Lote:** `M04 — errei estas 4 (prints). Classifica a causa, mostra o padrão e gera 5 questões estilo FCC.`
- **Fechamento:** `Fechamento M12: 10 perguntas de recuperação, uma por vez, sem mostrar a resposta.`
- **Explicação didática:** `Me explica [conceito] como se eu nunca tivesse estudado; depois me faz 3 perguntas.`
- **Revisão espaçada:** `Quais erros do caderno vencem em D+3/D+10 hoje? Me aplica 5 questões só desses.`
- **Sessão nova:** `Leia guia-estudo-com-ia.md e siga o protocolo. Hoje é o dia X do plano: Mxx.`

**Começando uma sessão nova:** o histórico não é lembrado entre conversas, mas tudo está na pasta. Basta dizer: "Leia `guia-estudo-com-ia.md` e o `plano-de-estudos.md`; hoje toca Mxx. Vamos pelo loop 2." (ou anexar o arquivo, se preferir).

---

## 5. Regras de ouro

1. **Um módulo (ou um lote de um módulo) por vez.** Misturar M03 com M12 na mesma mensagem piora a explicação e o registro.
2. **Sempre o código `Mxx`.** Ele liga a dúvida ao plano, ao `pontos-chave.md` e ao caderno.
3. **Traga o seu raciocínio** ("marquei B porque...") — é o que permite classificar a causa do erro.
4. **Não peça só a resposta.** Peça "explica e depois me pergunta" — o objetivo é entender, não acumular gabarito.
5. **Recuperação ativa em todo loop:** feche cada interação respondendo 1–2 perguntas sem consultar.
6. **Se discordar do gabarito ou do comentário, traga.** Discutimos com base no conceito, no edital e no `pontos-chave.md`.
7. **Se não entender a primeira explicação, diga "não entendi"** e peça outro ângulo, com exemplo, analogia ou do pré-requisito. O Hermes não sabe que você não entendeu até você dizer.
8. **Segurança:** nunca mande senha, token ou dados de login do Estratégia/FCC. Print de questão é suficiente.
9. **Privacidade da prova:** o edital dá zero à redação idêntica nos dois cargos e à cópia de textos de apoio — o estudo com IA vale para entender conceitos, mas a redação é **autoral** e as duas provas exigem textos diferentes (item 14.9-k).
10. **O edital é a autoridade máxima.** Se algo no material do Estratégia divergir dele, avise e nos guiamos pelo edital.

---

## 6. Rotina diária acoplada ao plano

- **Antes do bloco:** briefing do módulo do dia (2–3 min).
- **Durante o bloco:** PDF + questões do Estratégia; plantão só quando travar ou acertar por chute.
- **Depois do bloco:** 10–15 min — mande o lote de erros/duas dúvidas para diagnóstico; eu atualizo o caderno.
- **Sábado/domingo:** fechamento com recuperação ativa dos módulos da semana + redação/simulado.
- **Domingo:** revisar o status por módulo e usar os 3 piores para escolher as horas extras da semana (seção 4 do plano).

---

## 7. Começo rápido — Dia 1

1. Leia este guia uma vez.
2. Faça o **diagnóstico de 30 questões específicas** do Dia 1 (plano, 15/12).
3. Mande: `Diagnóstico do Dia 1: 30 questões — prints das erradas [anexos]. Classifica causa e abre o caderno-de-erros.md.`
4. O Hermes cria o `caderno-de-erros.md`, preenche a primeira entrada e sai do diagnóstico com a lista de lacunas por módulo para ajustar a semana.
5. A partir do Dia 2, siga o ciclo: **briefing → PDF + questões → plantão/lote → caderno**.
