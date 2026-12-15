# Plano de estudos — TRT4 (RS) 2026 — Analista e Técnico Judiciário · TI

**Para:** candidato(a) — Eng. de Software, atuação em TI
**Janela:** 15/12/2026 → 22/01/2027 — **39 dias · ~92 horas** planejadas
**Prova:** domingo, **31/01/2027** — Porto Alegre/RS — **Técnico pela manhã · Analista à tarde**
**Edital:** nº 01/2026 (DOU de 22/10/2026) — banca **Fundação Carlos Chagas (FCC)**
**Arquivos de apoio:** [mapeamento Analista TI](analista-judiciario-ti.md) · [mapeamento Técnico TI](tecnico-judiciario-ti.md) · [pontos-chave](pontos-chave.md)

> **Como ler:** seção 1 = o jogo; 2–3 = premissas e método; 4–5 = prioridades e módulos; 6 = calendário dia a dia; 7 = redação; 8 = simulados; 9 = contingência; 10–11 = reta final e fontes. Hoje (15/12) é o Dia 1 do calendário.

## 1. O jogo em 10 linhas

1. Você fará **duas provas no mesmo dia**: **Técnico** (código 22) de manhã e **Analista** (código 14) à tarde. Cada uma tem **60 questões objetivas (30 Gerais + 30 Específicos) + 1 Redação, em 4h**.
2. Nas objetivas, **Conhecimentos Específicos têm peso 2** e **Conhecimentos Gerais peso 1** (média ponderada). Na prática: **uma questão de Específico vale o dobro de uma de Geral**. A nota mínima de habilitação na ampla concorrência é **6,00**.
3. **Conhecimentos Gerais é exatamente o mesmo programa nos dois cargos**: Língua Portuguesa; Matemática e Raciocínio Lógico; Noções de Legislação; Noções de Direitos Humanos. (O bloco de TI **não** inclui "Noções de Informática".)
4. **A Redação é eliminatória** (mínimo 6,00): 0–10, **20 a 30 linhas**, texto dissertativo-argumentativo sobre tema de interesse geral. Também entra na nota final, somada às notas ponderadas das objetivas.
5. **A grade da Redação é pública** (item 14.5): Tema — 7,00 (recorte temático 2,00; interpretação crítica dos textos de apoio 2,00; progressão textual 3,00) + Domínio da norma-padrão — 3,00 (propriedade vocabular 0,80; coesão textual 1,60; morfossintaxe 0,60).
6. **A maior parte dos Específicos é comum**: stack PDPJ-Br/Java/Spring, persistência, OAuth2/Keycloak, DevOps/Git, segurança, engenharia de software, arquitetura/nuvem e normativos. Mais "só Analista": programação, banco a fundo, web/mobile, SO, redes, governança de TI, IA. Mais "só Técnico": testes (JUnit 6/Mockito), manutenção de sistemas, ambientes/linguagens, desenvolvimento seguro (SDL/CLASP), infraestrutura de TI e nuvem computacional.
7. **Alocação do tempo:** ~60% Específicos (peso 2 + volume), ~20% Gerais, ~20% redação/simulados/revisão. **Específicos não perdoa**: 70% nos Específicos + 60% nos Gerais = 6,67; o inverso (60% E, 70% G) = 6,33.
8. **Você parte com vantagem real**: Eng. de Software + TI cobre boa parte de programação, banco, engenharia, DevOps, segurança e redes. Na sua trilha esses módulos entram em **modo revisão + questões**; o tempo "extra" vai para **Gerais (LP, Legislação, DH), Redação e a camada de decoreba dos específicos** (normativos, versões, governança, SO/Windows Server, Oracle).
9. **Duas provas, duas redações diferentes.** O edital dá **nota zero** à redação "idêntica (em todo ou em parte) à produzida pelo(a) mesmo(a) candidato(a), ainda que em cargos diferentes" (item 14.9-k). Nunca reaproveite o mesmo texto — nem trechos entre as duas provas.
10. **Meta de segurança para 31/01:** ≥ 70% em cada bloco objetivo (nota ponderada ≥ 7,0) e Redação ≥ 7,0. O plano chega ao Simulado #2 (16/01) mirando ≥ 70% e fecha em ≥ 75%.

## 2. Premissas de carga horária (e como adaptar)

| Período | Rotina assumida | Horas |
|---|---|---:|
| Dias úteis | 2h/dia à noite. 25 dias × 2h + 24/12 e 31/12 × 1h | 52h |
| Sábados e domingos | 4h/dia (à noite/madrugada) | 40h |
| 25/12 (Natal) e 01/01 (Ano Novo) | off | 0h |
| **Total** | **39 dias** | **92h** |

**Horário:** o plano assume estudo **à noite/madrugada** (após o expediente) — nenhuma sessão depende de manhã.

**Se sua realidade for diferente:**
- **Só 1h por dia útil:** faça o bloco de Específicos (sem culpa) + 10 questões; o bloco de Gerais do dia vira leitura de resumo no sábado. O que cortar primeiro: revisão de leitura e módulos ★ (seção 4).
- **Mais tempo (3h/dia):** adiante o Simulado #1 para 02/01 e jogue as horas extras nos 3 módulos com pior % no banco de questões.
- **Imprevisto de uma semana:** siga a "ordem de corte" da seção 9; nunca corte redação semanal, questões e simulados.

## 3. Rotina diária e método

### 3.1 Dia útil (2h, à noite) — estrutura padrão
- **10 min** — revisão rápida do dia anterior (flashcards/resumo de 1 página).
- **50–55 min** — teoria do módulo do dia (PDF do Estratégia; grife; faça um resumo de 1 página).
- **40–45 min** — questões do tópico (Sistema de Questões, filtro FCC; 15–25 questões; leia o comentário de toda questão errada e de toda "chutada").
- **10 min** — caderno de erros (ver 3.4).

### 3.2 Sábado/domingo (4h, à noite/madrugada) — estrutura padrão
- Dois ciclos de ~1h50 com 10 min de pausa.
- Em semana de simulado: **sábado = simulado** (60q, cronometrado) + correção inicial; **domingo = redação + revisão dos erros**.
- Em semana sem simulado: um ciclo de teoria nova, um de questões + redação.

### 3.3 Como usar o Estratégia (PDF + questões, sem assistir tudo)
1. **PDF primeiro**: leia a aula do tópico, grife e faça o resumo de 1 página **só com o que é decoreba** (definições, versões, normas, listas).
2. **Questões na sequência**: 15–30 questões do tópico, filtro "Fundação Carlos Chagas". Use provas anteriores do TRT-4 (2022) e de outros TRT/TRE/TRF da FCC para calibrar o estilo.
3. **Videoaula só quando necessário**: acerto abaixo de ~60% no banco ou tópico totalmente novo (ex.: COBIT, Direitos Humanos).
4. **Regra dos 3 erros**: 3 erros no mesmo subtema → pare as questões, volte ao PDF, refaça o resumo do subtema e só então retome.
5. **Estatística do banco > intuição**: todo domingo, olhe o % de acerto por módulo; as horas extras vão para os 3 piores.

### 3.4 Caderno de erros (o item mais importante do método)
Para cada questão errada (ou "chutada"), registre:

| Data | Módulo | Qtd | Causa do erro | Regra/observação | Revisar em |
|---|---|---:|---|---|---|
| 16/12 | M01 · Spring | 3 | conceito | Eureka = registro/descoberta; Zuul = gateway | D+3 · 19/12 |

- **Causa** (uma palavra): conceito · detalhe · interpretação · chute.
- **Revisar em**: D+3 e D+10. Na revisão, refaça **só as questões erradas** (não releia tudo).
- Todo domingo: 20 min de leitura do caderno de erros.

### 3.5 Revisão espaçada
- **D+1** — 10 min no início do dia útil.
- **D+7** — 15–20 questões do módulo (entram nas sextas de revisão).
- **D+21** — reler os resumos de 1 página.

## 4. Prioridades: onde o tempo rende mais

| Prioridade | Módulos | Por quê |
|---|---|---|
| ★★★ | M01–M05, M07, M08, M13, M20–M22, M24 | base dos dois cargos, peso 2 ou eliminatório; muito volume e alta incidência em provas de TI/FCC |
| ★★ | M06, M09, M12, M14, M15, M23 | conteúdo extenso, mas com boa parte já dominada por você; aprofundar só nos pontos fracos |
| ★ | M10, M11, M16, M17, M18, M19 | você domina a parte conceitual (Eng. Software); revisão rápida + questões; otimização de nota |

A tabela é uma bússola de alocação — **não** é "só isso vai cair". O edital é a fronteira; as estrelas dizem onde investir primeiro se algo escapar.

## 5. Mapa dos módulos (IDs usados no calendário)

| ID | Módulo | Cargo | Cobertura no edital (resumo) | Prio. |
|---|---|---|---|---|
| M01 | Stack PDPJ-Br — Java, Spring e APIs | A+T | Java; microsserviços; API RESTful; JSON; Spring, Spring Cloud, Spring Boot, Spring Eureka, Zuul, MapStruct, Swagger/OpenAPI, Service Discovery, API Gateway | ★★★ |
| M02 | Persistência e bancos | A+T | JPA 2.0, Hibernate 5+, Envers, Flyway, PostgreSQL 15–18 (migração da 14), H2; SQL DML/DDL/DCL, transações, PL/SQL, Oracle 19c, normalização (A) | ★★★ |
| M03 | Identidade, OAuth2 e mensageria | A+T | SSO, Keycloak, OAuth2 (RFC 6749), boas práticas (RFC 9700); RabbitMQ, webhooks, evento negocial, APIs reversas; proxy reverso, SSL offloading, balanceamento (T) | ★★★ |
| M04 | DevOps e Git | A+T | Git/GitLab/Gitflow, CI/CD, Jenkins, Maven, CircleCI, GitHub, GitLab CI/CD, Docker, Kubernetes, Rancher, deploy, Selenium/testes automatizados (A) | ★★★ |
| M05 | Engenharia de Software e processos | A+T | CMMI v3.0 Development, ISO/IEC/IEEE 12207:2021, MR-MPS-SW 2024, requisitos, ciclos de vida, metodologias ágeis/tradicionais, BPMN, UML 2.5.1, OO, low-code/no-code, assistentes de IA | ★★★ |
| M06 | Testes e manutenção | T | JUnit 6 (Jupiter, migração do JUnit 5), Mockito, cobertura, testes unitários/integração/funcionais; manutenção, diagnóstico, depuração | ★★ |
| M07 | Normativos PDPJ-Br/CNJ e governança TRT4 | A+T | MoReq-Jus 2ª ed.; Res. CNJ 574/2024, 522/2023, 443/2022, 396/2021; Portarias CNJ 284/2021, 162/2021, 131/2021, 253/2020; Governança de TIC e PDTIC 2024–2026 do TRT4; inglês técnico | ★★★ |
| M08 | Segurança da Informação | A+T | ISO/IEC 27001:2024, 27002:2022, 27701 (2026/2019), 27005:2023; LGPD; OWASP Top 10:2025; criptografia/TLS/PKI; controle de acesso; proteções de rede; VPN/ZTNA; Wi-Fi; malwares; DDoS; backup; CIS Controls v8; SDL/CLASP | ★★★ |
| M09 | Arquitetura e nuvem | A+T | multicamadas, cliente-servidor, objetos distribuídos, SOA, padrões de projeto, serverless, cloud; IaaS/PaaS/SaaS, nuvem pública/privada, containers, Kubernetes, Docker, Serverless Framework | ★★ |
| M10 | Programação | A | VB, Delphi, PHP, Python, C, Java, C#, .NET; fundamentos de linguagem; OO; exceções; acesso a banco | ★ |
| M11 | Web e mobile | A | HTML5, CSS3, Bootstrap 5, REST, JavaScript, TypeScript, React/React Native/Angular/jQuery/Node/Vue, JSP, JSF, ASP.NET Core, XML/XSD, servidores de aplicação/web, ambientes web | ★★ |
| M12 | Sistemas Operacionais | A | processos/threads, deadlock, memória, E/S; Linux RHEL/Oracle Linux; Windows 10/11/Server 2019–2025; AD; PowerShell; WSUS | ★★ |
| M13 | Redes de computadores | A | fundamentos, comutação, PAN–WWAN, protocolos, TCP/IP IPv4/IPv6, DNS/DHCP, NBR 14565:2019, fibras, 802.1Q/1X/802.3, STP/RSTP, 802.11ac/ax/be, serviços de rede, JBoss/WildFly, Apache/IIS, SNMP/QoS, Zabbix/ELK/Grafana/Prometheus/Fluentd | ★★★ |
| M14 | Infraestrutura de TI | T | OSI, TCP/IP, IPv4/IPv6/CIDR, equipamentos, cabeamento, Wi-Fi 6/6E, WPA/WPA2/WPA3, VLAN, topologias, fibras, AAA, NAT, IPSEC | ★★ |
| M15 | Governança de TI | A | PMBOK 8ª edição, ITIL Version 5, COBIT 2019 | ★★ |
| M16 | Inteligência Artificial | A | aprendizado de máquina, redes neurais, IA generativa, LLMs | ★ |
| M17 | Serviços de aplicação e busca | T | JBoss/WildFly; Elasticsearch, Logstash, Kibana | ★ |
| M18 | Ambientes e linguagens | T | Java, Python, JS, TS, Angular, Hibernate, Spring Boot, Eclipse, VS Code, XML/XSD, HTML5/CSS3/JSF/jQuery/Node/React/Vue, PWAs, Bootstrap, Angular Material | ★ |
| M19 | Desenvolvimento de Software Seguro | T | SDL, CLASP, codificação segura, programação defensiva, OWASP Top 10:2025 | ★★ |
| M20 | Língua Portuguesa | G | interpretação, redação oficial, ortografia, crase, pontuação, pronomes, concordância, regência, coesão, reescrita | ★★★ |
| M21 | Matemática e Raciocínio Lógico | G | lógica de relações, sequências, números, frações, porcentagem, regra de três, estatística descritiva, gráficos e tabelas | ★★★ |
| M22 | Noções de Legislação | G | CNJ 400/2021; Código de Conduta TRT4; Regimento Interno TRT4; CSJT 360/2023; CNJ 351/2020 | ★★★ |
| M23 | Noções de Direitos Humanos | G | teoria, tratados, sistemas internacional e interamericano, grupos vulneráveis, gênero, TPI, ONU/CIJ | ★★ |
| M24 | Redação | G (ambos) | dissertativo-argumentativo, 20–30 linhas, critérios do item 14.5 | ★★★ |

Legenda de cargo: **A+T** = cai nos dois; **A** = só Analista; **T** = só Técnico; **G** = Conhecimentos Gerais (iguais nos dois).

## 6. Calendário dia a dia

**Legenda das células:** [A+T] cai nos dois · [A] só Analista · [T] só Técnico · **G-LP** Língua Portuguesa · **G-RL** Matemática e Raciocínio Lógico · **G-LEG** Noções de Legislação · **G-DH** Noções de Direitos Humanos · **R** Redação · **Q** meta de questões objetivas do dia (inclui as dos blocos de teoria e as dos simulados).

### Semana 1 — 15 a 20/12 — Kick-off, stack PDPJ-Br, DevOps e Segurança I

**Objetivo:** fazer o diagnóstico, montar o caderno de erros e fechar o primeiro corte de M01–M04 e M08 (parte I).
**Checkpoint:** diagnóstico concluído; ≥ 165 questões na semana; Redação #1 escrita e corrigida pela grade; caderno de erros em uso.

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 15/12 | ter | 2h | Kick-off: ler o plano e as regras do edital (30 min) + diagnóstico: 30 questões específicas FCC (60 min) + correção e lista de lacunas (30 min) | Configurar caderno de erros e filtros do Estratégia (Sistema de Questões: banca FCC, ano recente) | 30 | ☐ |
| 16/12 | qua | 2h | M01 · Stack PDPJ-Br I: Java, Spring Boot/Cloud, Eureka, Zuul, MapStruct, OpenAPI/Swagger, REST/JSON [A+T] | G-LP · Interpretação de texto e redação oficial | 25 | ☐ |
| 17/12 | qui | 2h | M02 · Persistência I: JPA 2.0, Hibernate 5+, Envers, Flyway, PostgreSQL/H2 [A+T] | G-RL · Lógica de relações, raciocínio verbal e sequencial | 25 | ☐ |
| 18/12 | sex | 2h | M03 · OAuth2 (RFC 6749 e RFC 9700), Keycloak/SSO, JWT, RabbitMQ, webhooks e eventos [A+T] | G-LP · Ortografia, acentuação e crase | 25 | ☐ |
| 19/12 | sáb | 4h | M04 · DevOps e Git: Git, GitLab, Gitflow, CI/CD, Jenkins, Maven, CircleCI, Docker, Kubernetes, Rancher, deploy [A+T] (2h) | R · Redação #1 — diagnóstica, 20–30 linhas (1h) + leitura da grade de correção; 1h revisão da semana e caderno de erros | 30 | ☐ |
| 20/12 | dom | 4h | M08 · Segurança I: ISO/IEC 27001/27002, LGPD, OWASP Top 10:2025, criptografia, TLS/PKI, MFA/RBAC [A+T] (2h) | G-LP · Pontuação e pronomes (1h); 1h questões mistas + caderno de erros | 30 | ☐ |

### Semana 2 — 21 a 27/12 — Engenharia de Software, testes, persistência II, segurança II e redes I

**Objetivo:** fechar M05, M06, M02-II e M08-II; começar M13; fechar Legislação (4 normas).
**Checkpoint:** 135 questões; Redação #2; uma ficha de 1 página por norma; 24/12 e 25/12 sem culpa.

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 21/12 | seg | 2h | M05 · Eng. de Software: CMMI v3.0, ISO/IEC/IEEE 12207:2021, MR-MPS-SW 2024, requisitos, BPMN, UML 2.5.1, OO, low-code, assistentes de IA [A+T] | G-LEG · Resolução CNJ 400/2021 + Código de Conduta e Valores Éticos do TRT4 | 20 | ☐ |
| 22/12 | ter | 2h | M06 · Testes (JUnit 6/Jupiter, migração do JUnit 5, Mockito, cobertura, níveis) + manutenção/depuração [T]; M18 · ambientes e linguagens [T] | G-LEG · Regimento Interno do TRT4 | 20 | ☐ |
| 23/12 | qua | 2h | M02 · Persistência II: SQL DML/DDL/DCL, transações, PL/SQL, Oracle 19c, PostgreSQL 15–18 (migração da 14), H2 [A] | G-LEG · Resolução CSJT 360/2023 + Resolução CNJ 351/2020 | 20 | ☐ |
| 24/12 | qui | 1h | Revisão leve: flashcards de M01–M04 (30 min) | 15 questões do caderno de erros (30 min) | 15 | ☐ |
| 25/12 | sex | 0h | OFF — Natal | — | 0 | ☐ |
| 26/12 | sáb | 4h | M08 · Segurança II: firewall/WAF/UTM/IDS/IPS/SIEM/DMZ, VPN/ZTNA, Wi-Fi (EAP/WPA2/WPA3), malwares, DoS/DDoS, backup, hardening, CIS Controls v8, SDL/CLASP [A+T] (2h) | R · Redação #2 (1h) + 1h de questões de segurança | 30 | ☐ |
| 27/12 | dom | 4h | M13 · Redes I: tipos/meios, comutação, PAN–WWAN, protocolos, TCP/IP (IPv4/IPv6), DNS/DHCP, NBR 14565:2019, fibras, IEEE 802.x, STP/RSTP, Wi-Fi 802.11ac/ax/be [A] (2h) | G-RL · Porcentagem, regra de três, estatística descritiva, gráficos e tabelas (1h); 1h revisão e caderno | 30 | ☐ |

### Semana 3 — 28/12 a 03/01 — Redes II, SO, infraestrutura, programação/web, nuvem e Direitos Humanos

**Objetivo:** fechar M13, M14, M12, M10, M11, M09, M17 e M19; fechar os 4 blocos de Direitos Humanos.
**Checkpoint:** 135 questões; Redação #3; resumo de 1 página por módulo; 01/01 off.

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 28/12 | seg | 2h | M13 · Redes II: serviços de rede (JBoss/WildFly, Apache/IIS), SNMP/QoS, Zabbix, ELK, Grafana, Prometheus, Fluentd [A] | G-DH · Evolução histórica, fundamentos, fontes, gerações e tratados | 20 | ☐ |
| 29/12 | ter | 2h | M14 · Infraestrutura de TI: OSI, TCP/IP, IPv4/IPv6/CIDR, equipamentos, cabeamento, Wi-Fi 6/6E, VLAN, NAT, IPSEC, AAA [T] | G-DH · Sistema interamericano, grupos vulneráveis, gênero | 20 | ☐ |
| 30/12 | qua | 2h | M12 · Sistemas Operacionais: threads/processos, deadlock, memória, E/S; Linux RHEL/Oracle Linux; Windows 10/11/Server 2019–2025; AD, PowerShell, WSUS [A] | G-DH · DUDH, PIDCP, PIDESC, convenções, TPI, Carta da ONU/CIJ | 20 | ☐ |
| 31/12 | qui | 1h | Revisão leve: flashcards de Redes/SO (30 min) | 15 questões do caderno de erros (30 min) | 15 | ☐ |
| 01/01 | sex | 0h | OFF — Ano Novo | — | 0 | ☐ |
| 02/01 | sáb | 4h | M10 · Programação (VB, Delphi, PHP, Python, C, Java, C#, .NET, fundamentos) + M11 · Web/mobile (HTML5, CSS3, Bootstrap 5, JS/TS, frameworks, JSP/JSF, ASP.NET Core, XML/XSD) [A] (2h) | R · Redação #3 (1h) + 1h de questões | 30 | ☐ |
| 03/01 | dom | 4h | M09 · Arquitetura e nuvem (multicamadas, cliente-servidor, SOA, IaaS/PaaS/SaaS, Serverless, K8s, Docker, Serverless Framework) + M17 · JBoss/WildFly e ELK + M19 · Dev Seguro (SDL, CLASP) [T/A+T] (2h) | G-RL · Revisão + 20 questões (30 min); 30 min de resumo/caderno | 30 | ☐ |

### Semana 4 — 04 a 10/01 — Governança, IA, normativos PDPJ, revisão dirigida e Simulado #1

**Objetivo:** fechar conteúdo novo (M07, M15, M16); primeiro simulado completo; primeira revisão dirigida.
**Checkpoint:** Simulado #1 ≥ 60% (nota objetiva ≥ 6,0); 205 questões; Redação #4; erros do simulado no caderno.

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 04/01 | seg | 2h | M15 · Governança de TI: PMBOK 8ª edição, ITIL Version 5, COBIT 2019 [A] + M16 · IA: ML, redes neurais, IA generativa, LLMs [A] | G-LP · Morfossintaxe e figuras de linguagem | 20 | ☐ |
| 05/01 | ter | 2h | Arquiteturas de sistemas: multicamadas, cliente-servidor, objetos distribuídos, SOA [A] + revisão de M11 [A] | G-LP · Concordância verbal/nominal e regência | 25 | ☐ |
| 06/01 | qua | 2h | M07 · Normativos PDPJ-Br/CNJ (MoReq-Jus 2ª ed.; Res. 574/2024, 522/2023, 443/2022, 396/2021; Portarias 284/2021, 162/2021, 131/2021, 253/2020) + Governança de TIC do TRT4/PDTIC 2024–2026 + inglês técnico [A+T] | G-LP · Coesão, coerência e reescrita de frases | 20 | ☐ |
| 07/01 | qui | 2h | M06 rev · Testes (JUnit/Mockito) + M19 · Dev Seguro + revisão flash de M08; Selenium [A] | G-LEG e G-DH · 30 questões + correção | 30 | ☐ |
| 08/01 | sex | 2h | Revisão dirigida pelo caderno de erros: 2–3 subtemas mais fracos (M01–M19) + questões | G-RL · 30 questões variadas + revisão | 30 | ☐ |
| 09/01 | sáb | 4h | SIMULADO #1: 60 questões objetivas (30 G + 30 E), 2h15–2h30, em condições de prova | 45–60 min: correção, gabarito comentado e caderno de erros; 30 min: esqueleto de redação | 60 | ☐ |
| 10/01 | dom | 4h | Revisão do Simulado #1: 1h30 de comentários das 60 questões | R · Redação #4 (1h) + G-LP/G-RL dos pontos fracos do simulado (1h) + 20 questões (30 min) | 20 | ☐ |

### Semana 5 — 11 a 17/01 — Segunda passada por módulos + Simulado #2

**Objetivo:** revisar todos os módulos em ordem de pior desempenho; segundo simulado; redações #5 e #6.
**Checkpoint:** Simulado #2 ≥ 70% (nota objetiva ≥ 7,0); 220 questões; pelo menos 3 módulos acima de 80% no banco.

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 11/01 | seg | 2h | Revisão M13/M14/M12 (Redes, Infra, SO): resumos + flashcards + questões | 30 questões mistas de Gerais + 20 min de caderno | 30 | ☐ |
| 12/01 | ter | 2h | Revisão M01/M02/M10/M11 (stack, persistência, programação, web) + questões | 20 min de revisão de resumos | 30 | ☐ |
| 13/01 | qua | 2h | Revisão M05/M06/M07 (eng. software, testes, normativos) + questões | G-LEG/G-DH · 20 questões | 20 | ☐ |
| 14/01 | qui | 2h | Revisão M04/M03/M08/M15/M16/M09 (DevOps, identidade, segurança, governança, IA, nuvem) + questões | 20 min de revisão de resumos | 30 | ☐ |
| 15/01 | sex | 2h | Caderno de erros: subtemas com < 70% de acerto (questões + revisão da regra) | G-LP 15 questões + G-RL 15 questões; R · Redação #5: planejamento + esqueleto (30 min) | 30 | ☐ |
| 16/01 | sáb | 4h | SIMULADO #2: 60 questões objetivas (30 G + 30 E), 2h15–2h30 | 45–60 min: correção + caderno de erros; leitura dos resumos dos erros | 60 | ☐ |
| 17/01 | dom | 4h | Revisão dirigida dos erros do Simulado #2 (1h30) | R · Redação #6 cronometrada (60 min) + G-LP/G-RL 20 questões + revisão de normas (30 min) | 20 | ☐ |

### Semana 6 — 18 a 22/01 — Reta final: revisão, simulado curto e resumo de véspera

**Objetivo:** consolidar M07, M08, M02, M10, M12, M13 e Gerais; simulado curto; fechar os resumos.
**Checkpoint:** Simulado #3 ≥ 75%; 140 questões no total; 1 página de resumo por módulo; Redação #7 (2 planejamentos).

| Data | Dia | Carga | Conhecimentos Específicos (teoria + questões) | Gerais · Redação · Revisão | Q | ✓ |
|---|---|---:|---|---|---:|---|
| 18/01 | seg | 2h | Revisão final M07 · normativos PDPJ/CNJ + governança TIC TRT4/PDTIC | G-LEG e G-DH · flashcards + 30 questões | 30 | ☐ |
| 19/01 | ter | 2h | Revisão final M08 · Segurança da Informação (normas, cripto, OWASP, LGPD) + questões | G-LP · 15 questões | 30 | ☐ |
| 20/01 | qua | 2h | Revisão final M02/M10/M12/M13 (banco, programação, SO, redes) + questões | G-RL · 15 questões | 30 | ☐ |
| 21/01 | qui | 2h | SIMULADO #3 (curto): 30 questões mistas em 60 min + correção em 60 min | — | 30 | ☐ |
| 22/01 | sex | 2h | Fechamento: caderno de erros + 1 página de 'resumo de véspera' por módulo | R · Redação #7: planejamento de 2 temas diferentes (um para cada prova) | 20 | ☐ |

**Fechamento do calendário:** 39 dias · 92h · 1.000 questões objetivas de meta (30 diagnósticas + 2 simulados de 60 + 1 simulado curto de 30 + 820 distribuídas nos dias). Se um dia atrasar, não "recupere" dobrando a carga: use a ordem de corte da seção 9.

## 7. Redação: como sair de 6 para 7+

**O que o edital pede (item 14.5):** texto dissertativo-argumentativo **autoral**, coeso e coerente, na norma-padrão, a partir de **proposta única** sobre assunto de interesse geral (não necessariamente ligado ao conteúdo específico). **20 a 30 linhas** (item 14.11). Nota mínima **6,00** (eliminatória, item 14.12.1).

**Grade de correção (0–10):**

| Critério | Pontos | O que o avaliador olha |
|---|---:|---|
| **TEMA** | **7,00** | |
| · Recorte temático | 2,00 | consistência do recorte; projeto de texto claro e coerente; abordagem tangencial/diluída prejudica todos os critérios |
| · Interpretação crítica do(s) texto(s) de apoio | 2,00 | discutir as ideias dos textos de apoio de forma crítica e original; paráfrase e compreensão superficial são penalizadas |
| · Progressão textual | 3,00 | introdução com as ideias que serão desenvolvidas; avanço coerente; nexos de sentido; conclusão ligada aos argumentos (sem propostas desarticuladas) |
| **DOMÍNIO DA NORMA-PADRÃO FORMAL** | **3,00** | |
| · Propriedade vocabular | 0,80 | seleção lexical a serviço da clareza e objetividade |
| · Coesão textual | 1,60 | conectivos, retomadas (pronomes, artigos, substituições, elipses) |
| · Morfossintaxe | 0,60 | ortografia, acentuação, concordância, regência, flexão, tempos/modos verbais, crase |

**O que zera (ou quase zera) a redação — itens 14.6.1 e 14.9:** fuga ao tema; fuga ao gênero; texto em branco; ≤ 7 linhas escritas; texto não articulado verbalmente; cópia (total ou parcial) dos textos de apoio; **texto idêntico, em todo ou em parte, ao de outro candidato**; **texto idêntico ao seu próprio texto do outro cargo**; rasura predominante; letra ilegível; assinatura fora do local; qualquer identificação; letra fora do espaço reservado; fuga às regras de 14.5.
**Detalhe contraintuitivo (14.8):** **não** faça sinais para indicar recuo de parágrafo — perde ponto em "norma-padrão".
**Observação da banca (14.5):** o texto pode ser prejudicado se se detiver predominantemente na citação de autores consagrados e produtos culturais.

**Estrutura sugerida (20–30 linhas):**
- **Introdução (4–5 linhas):** contextualização (1–2 linhas) + recorte e tese (1–2 linhas) + roteiro do desenvolvimento (1 linha).
- **Desenvolvimento 1 (6–8 linhas):** tópico frasal → argumento → repertório legítimo (dado, legislação, fato histórico, repertório sociocultural) → fechamento.
- **Desenvolvimento 2 (6–8 linhas):** tópico frasal diferente; argumento em progressão (causa/consequência, outro ator, outro contexto) — nunca paráfrase do D1.
- **Conclusão (4–5 linhas):** retomada da tese e fechamento coerente com os argumentos. Se propuser solução, que ela nasça do que foi discutido.
- **Tempo (60 min):** 5 planejar · 10 esboçar (tese + 2 tópicos + repertório) · 35 escrever · 10 revisar (crase, concordância, pontuação, coesão).
- **Transcrever limpo:** sem rasuras; sem "sinais de recuo"; dentro das linhas.

**Treino:** 7 práticas no plano — #1 (19/12, diagnóstica), #2 (26/12), #3 (02/01), #4 (10/01), #5 (15/01, planejamento), #6 (17/01, cronometrada), #7 (22/01, 2 planejamentos — um por prova). Depois de cada uma: autocorrecão com a grade (dê pontos por critério) e reescreva **um parágrafo** que ficou fraco.
**Temas sugeridos para treinar** (não é previsão): inclusão digital; saúde mental e mundo do trabalho; desinformação e educação midiática; envelhecimento populacional; segurança alimentar; mobilidade urbana; trabalho em plataformas digitais; ética, integridade e serviço público; sustentabilidade e consumo.

## 8. Simulados e checkpoints

- **Agenda:** Simulado #1 — sáb 09/01; Simulado #2 — sáb 16/01; Simulado #3 (30q, curto) — qui 21/01; redações #4 e #6 nos domingos.
- **Formato:** 60 questões (30 G + 30 E), **2h15–2h30** (≈ 2min15/q), sem consulta, sentado como em prova. Use o simulado do Estratégia ou monte a partir de provas FCC do TRT-4 (2022) e outros TRT/TRE/TRF.
- **Nota objetiva:** `N = (acertos_G/30 × 10 + 2 × acertos_E/30 × 10) / 3`. Registre também acertos **por módulo/subtema** para dirigir a revisão.
- **Correção:** 45–60 min; ler todos os comentários dos erros; alimentar o caderno de erros com "por que errei".
- **Metas:** #1 ≥ 60% (N ≥ 6,0) · #2 ≥ 70% (N ≥ 7,0) · #3 ≥ 75%. Abaixo da meta → o fim de semana seguinte prioriza o pior módulo.
- **Tempo de prova real:** 4h para 60q + redação. Meta: objetivas em 2h15–2h30; redação em 60–70 min; 20–30 min para revisão e transcrição. **Ensaiado nos simulados.**
- **Se não der tempo de simular tudo:** faça o #2 inteiro e o #3 curto; o #1 vira um bloco de 30 questões cronometradas.

## 9. Contingências (se o dia ou a semana escapar)

**Ordem de corte** — do primeiro que sai ao último que sai:
1. revisão de leitura / reler PDF inteiro;
2. módulos ★ (M10, M11, M16, M17, M18): resumo + 10 questões;
3. M15 Governança, M12 SO e M14 Infra: resumo + questões (sem PDF completo);
4. metade das questões de Gerais da semana;
5. **nunca corte:** M01–M05, M07, M08, M13, M20–M22, M24 (redação) e os simulados.

- **Dia perdido:** mantenha o bloco de Específicos dentro de um fim de semana; o bloco de Gerais daquele dia vira 10 questões avulsas.
- **Semana perdida:** priorize os ★★★ da semana e o simulado seguinte; use os resumos de 1 página.
- **"Só tenho 30 min hoje":** 15–20 questões do módulo do dia + 10 min de caderno de erros. Não avance teoria sem questões.
- **Quase 100% de acerto no banco:** não releia a teoria; faça questões de outra banca e passe ao módulo seguinte.

## 10. Depois de 22/01 (opcional) e logística do 31/01

Você disse que vai estudar até 22/01. Se quiser usar os 9 dias até a prova sem se desgastar:
- **23–25/01:** descanso. 20–30 min/dia só relendo os resumos de 1 página e o `pontos-chave.md`.
- **26–29/01:** 60 min/dia — 20 questões do caderno de erros; um tema de redação completo (27/01); revisão de M07 (normativos) e M22 (legislação).
- **30/01:** nada de conteúdo novo; 30 min de revisão geral; separar documento de identidade, **caneta esferográfica transparente preta ou azul**, lanche/água; conferir rota e horário no cartão informativo da FCC.
- **31/01:** **Técnico de manhã, Analista à tarde.** Chegue com antecedência; leve os dois comprovantes de inscrição; alimente-se entre as provas; **faça duas redações diferentes** (nunca reaproveite o texto — item 14.9-k) e confira o quantitativo de linhas (20–30).
- **Antes:** confira no site da FCC a situação das suas inscrições/opções. O edital só permite concorrer a **um cargo por período de aplicação das provas** — é por isso que Técnico é de manhã e Analista à tarde.

## 11. Materiais e fontes

- **Edital:** `edital_TRT4_2026_FCC.pdf` (nesta pasta) — Anexo II (conteúdos), Cap. 11 (provas), Cap. 12 (notas), Cap. 14 (redação), Cap. 16 (nota final).
- **Estratégia Concursos:** PDFs do curso TRT-4 (RS) — Analista/Técnico TI; Sistema de Questões (filtro FCC); temas de redação; videoaulas pontuais.
- **Provas anteriores FCC (TI):** TRT-4 2022 e outros TRT/TRE/TRF da FCC — usar como banco extra e para calibrar o estilo de cobrança.
- **Fontes normativas:** texto das Resoluções CNJ/CSJT e do MoReq-Jus (links nos PDFs do Estratégia). Para cada norma, leia o suficiente para reconhecer **objetivo, alcance e conceitos-chave** — não o inteiro teor.
- **Nesta pasta:** `analista-judiciario-ti.md`, `tecnico-judiciario-ti.md` (mapeamento completo do Anexo II) e `pontos-chave.md` (resumo de alto rendimento para revisão e véspera).

---

*Plano gerado em 15/12/2026. Se mudar o ritmo, mude o calendário — não a lógica: questões, revisão espaçada, redação semanal e simulados valem mais do que ler mais um PDF.*
