# Pontos-chave — TRT4 2026 — Analista e Técnico TI

**Revisão de alto rendimento — derivada do Anexo II do Edital nº 01/2026.**
Não substitui o edital nem o PDF do Estratégia: é o **mínimo que você deve conseguir explicar de cabeça** antes de ir para a prova. A ordem segue os módulos do [plano de estudos](plano-de-estudos.md).

**Legenda de cargo:** `[A+T]` cai nos dois · `[A]` só Analista · `[T]` só Técnico · `[G]` Conhecimentos Gerais (iguais nos dois).

---

## M01 · Stack PDPJ-Br — Java, Spring e APIs `[A+T]`

- **Papel de cada peça:** Spring Boot (aplicação), Spring Cloud (infraestrutura de microsserviços), **Eureka** (registro/descoberta de serviços), **Zuul** (gateway de borda/roteamento), **MapStruct** (mapeamento entre DTO e entidade), **OpenAPI/Swagger** (contrato/documentação da API), **Service Discovery** (cliente encontra o serviço pelo nome), **API Gateway** (ponto de entrada único).
- **Arquitetura distribuída de microsserviços:** serviços autônomos, comunicação por APIs, escalabilidade independente, resiliência; API **RESTful** e **JSON** como padrão de troca.
- **REST:** recursos, verbos (GET/POST/PUT/PATCH/DELETE), códigos de status, idempotência (GET/PUT/DELETE idempotentes; POST não).
- **PDPJ-Br:** é a Plataforma Digital do Poder Judiciário — guarda-chuva dos sistemas do Judiciário; a arquitetura de desenvolvimento prevê Java, microsserviços, Spring, Keycloak etc. (ver M07).

**Pegadinhas:** Eureka × Zuul; Spring Cloud Gateway (gateway reativo) × Zuul (gateway legado); JPA (especificação) × Hibernate (implementação).

## M02 · Persistência e bancos de dados `[A+T]` / aprofundamento `[A]`

- **JPA 2.0** (especificação de persistência Java; anotações `@Entity`, `@Id`, relacionamentos) · **Hibernate 5 ou superior** (implementação ORM) · **Hibernate Envers** (auditoria/versionamento de entidades) · **Flyway** (migração versionada de schema por scripts SQL).
- **Noções de evolução:** Jakarta Persistence 3.2 e Hibernate ORM 7.x — preservadas as versões previstas nos normativos da PDPJ-Br.
- **PostgreSQL 15, 16, 17 e 18** (e migração/compatibilidade com a versão 14 em ambientes legados) · **Oracle 19c** · **H2 Database** (banco Java embarcado, comum em testes e na PDPJ-Br).
- **SQL:** **DML** (SELECT, INSERT, UPDATE, DELETE), **DDL** (CREATE, ALTER, DROP), **DCL** (GRANT, REVOKE); transações (ACID); **PL/SQL** (Oracle); modelo Entidade-Relacionamento; normalização (1FN, 2FN, 3FN, BCNF); chaves; junções.

**Pegadinhas:** DDL × DML × DCL; PL/SQL é do Oracle (PostgreSQL usa PL/pgSQL); normalização reduz redundância e anomalias.

## M03 · Identidade, OAuth2 e mensageria `[A+T]`

- **SSO (Single Sign-On):** uma autenticação, vários sistemas. **Keycloak:** solução open-source de IAM (realm, client, usuário, role), provedor de identidade compatível com OAuth2/OIDC.
- **OAuth 2.0 — RFC 6749:** protocolo de **autorização** (access token); papéis: resource owner, client, authorization server, resource server; fluxos: **authorization code** (recomendado; com PKCE), **client credentials**; implicit e password são legados/desencorajados.
- **RFC 9700:** *OAuth 2.0 Security Best Current Practice* — PKCE, validação de redirect_uri, evitar implicit/ROPC, proteção de tokens.
- **JWT:** `header.payload.signature`; base64url; assinatura garante integridade; **não é criptografia** (o conteúdo é legível).
- **Mensageria:** **RabbitMQ** (broker AMQP; produtor → exchange/fila → consumidor); **message broker**; **evento negocial**; **webhook** (callback HTTP); **APIs reversas**; (T) **proxy reverso**, **SSL offloading**, **balanceamento de carga**.

**Pegadinhas:** OAuth2 ≠ autenticação (é autorização); OIDC é a camada de identidade sobre o OAuth2; JWT não é sinônimo de OAuth2.

## M04 · DevOps e Git `[A+T]`

- **Git:** repositório, commit, branch, merge, remotes, staging; conflitos; modelo de versionamento (merge × branch × pipeline).
- **Gitflow:** `main`, `develop`, `feature/*`, `release/*`, `hotfix/*`. **GitLab:** repositórios, merge requests, Wiki, pipelines; **GitHub:** repositórios/PRs/Actions.
- **CI/CD:** integração contínua (commit → build + testes automáticos), entrega contínua (deploy automatizado até o ambiente pronto), implantação contínua (deploy automático em produção). **Pipeline** = etapas automatizadas.
- **Ferramentas:** **Jenkins** (automação), **Maven** (build/dependências Java), **CircleCI**, **GitLab CI/CD**, **GitHub**.
- **Contêineres/orquestração:** **Docker** (container), **Kubernetes** (orquestração: pods, deployments, services), **Rancher** (gerência de clusters Kubernetes),  **ambiente de clusters**; **deploy**.
- **Selenium** `[A]`: WebDriver, localizadores, esperas — automação de testes web. **Testes automatizados**.
- **DevSecOps:** segurança integrada ao pipeline (shift-left) junto com os controles de M08/M19.

**Pegadinhas:** CI × CD; Git (ferramenta) × GitHub/GitLab (plataforma); Kubernetes orquestra contêineres, quem os cria é o Docker (ou outro runtime); Rancher gerencia clusters K8s.

## M05 · Engenharia de Software e processos `[A+T]`

- **CMMI v3.0 — domínio Development:** níveis de maturidade 1–5 (inicial, gerenciado, definido, quantitativamente gerenciado, em otimização); áreas de prática.
- **ABNT NBR ISO/IEC/IEEE 12207:2021:** processos do ciclo de vida de software (acordo, organizacionais, técnicos).
- **MR-MPS-SW versão 2024:** modelo MPS.BR para software; sete níveis de maturidade (A–G; A = mais maduro).
- **UML 2.5.1:** estruturais (classes, componentes, objetos, implantação) e comportamentais (casos de uso, sequência, atividades, estados).
- **BPMN:** modelagem de processos de negócio — eventos, atividades, gateways, fluxos, raias; padroniza o desenho do processo.
- **Ágeis:** Scrum (3 papéis: PO, SM, devs; 5 eventos: sprint, planejamento, daily, review, retrospectiva; 3 artefatos: product backlog, sprint backlog, incremento) · Kanban (fluxo contínuo, limite de WIP) · XP (práticas: TDD, pair programming, entregas pequenas, refatoração).
- **Tradicionais:** cascata, iterativo/incremental (conceito); ciclo de vida e fases; análise, projeto e implementação; **engenharia de requisitos** (elicitação, análise, especificação, validação, gestão; funcionais × não funcionais).
- **Orientação a objetos:** classe, objeto, herança, polimorfismo, encapsulamento, abstração; interfaces; **sobrecarga** (mesma classe) × **sobrescrita** (subclasse); **padrões de projeto** (criacionais, estruturais, comportamentais).
- **Modernidades:** low-code/no-code; **uso de assistentes de IA no desenvolvimento de software**.

**Pegadinhas:** CMMI 3.0 × MPS.BR (níveis A–G); domínio *Development* do CMMI; requisito funcional (o quê) × não funcional (qualidade/restrição); sobrecarga × sobrescrita.

## M06 · Testes e manutenção de sistemas `[T]`

- **JUnit 6:** **JUnit Jupiter** (anotações `@Test`, `@BeforeEach`, `@AfterEach`, `@ParameterizedTest`, `@DisplayName`, assertions); conceitos de **migração a partir do JUnit 5** (pacotes/novidades da versão 6).
- **Mockito:** mocks/stubs, `when(...).thenReturn(...)`, `verify(...)`, captura de argumentos — isolar dependências.
- **Testes:** cobertura de código; unitários, integração, funcionais; **Selenium** (web) e **testes automatizados** (também no Analista).
- **Manutenção:** compreensão de rotinas, diagnóstico de problemas, depuração (breakpoints, logs), geração de relatórios, versionamento com Git/GitHub.

**Pegadinhas:** JUnit 6 usa Jupiter (não o estilo JUnit 4); Mockito não é framework de teste — é biblioteca de simulação; teste de integração exercita componentes juntos.

## M07 · Normativos PDPJ-Br/CNJ e governança do TRT4 `[A+T]`

**Uma linha por norma (decore o verbo):**
- **MoReq-Jus 2ª edição** — modelo de requisitos para sistemas informatizados de gestão de processos e documentos do Poder Judiciário.
- **Res. CNJ 574/2024** — acesso a dados judiciais públicos consolidados; possibilidade de depósito de serviços privados na PDPJ-Br; portal unificado para usuários internos.
- **Res. CNJ 522/2023** — institui o MoReq-Jus e disciplina a **obrigatoriedade** de sua utilização no desenvolvimento/manutenção de sistemas do Judiciário.
- **Res. CNJ 443/2022** — aplicação e disseminação dos conhecimentos sobre a PDPJ-Br nos editais de concursos e capacitações de TI do Judiciário.
- **Res. CNJ 396/2021** — institui a **ENSEC-PJ** (Estratégia Nacional de Segurança Cibernética do Poder Judiciário).
- **Portaria CNJ 284/2021** — altera a Portaria 252/2020 (Modelo de Governança e Gestão da PDPJ-Br).
- **Portaria CNJ 162/2021** — aprova protocolos e manuais criados pela Res. CNJ 396/2021 (ENSEC-PJ).
- **Portaria CNJ 131/2021** — institui o Grupo Revisor de Código-Fonte das soluções da PDPJ-Br e do PJe.
- **Portaria CNJ 253/2020** — critérios e diretrizes técnicas para desenvolvimento de módulos e serviços na PDPJ-Br.
- **TRT4:** Governança de TI; **PDTIC 2024–2026**; **inglês técnico**.

**Pegadinhas:** 574/2024 (dados públicos/portal) × 522/2023 (MoReq-Jus/obrigatoriedade); 396/2021 (cria a ENSEC-PJ) × Portaria 162/2021 (aprova seus manuais); 131/2021 (revisor de código) × 253/2020 (critérios de desenvolvimento).

## M08 · Segurança da Informação `[A+T]`

- **Tríade:** confidencialidade, integridade, disponibilidade.
- **Normas:** **ISO/IEC 27001:2024** (requisitos do SGSI), **27002:2022** (controles), **27701** (privacidade — 2026 no Analista; 2019 no Técnico), **27005:2023** (gestão de riscos — Técnico).
- **LGPD (Lei nº 13.709/2018):** princípios (finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação, responsabilização); bases legais; direitos do titular; dados sensíveis; ANPD; resposta a incidentes.
- **OWASP Top 10:2025:** principais riscos de aplicações web — estude a lista da edição 2025 no material; base comum: broken access control, falhas criptográficas, injection, insecure design, misconfiguration, componentes vulneráveis, falhas de autenticação, falhas de integridade, falhas de log/monitoramento, SSRF.
- **Criptografia:** simétrica (AES) × assimétrica (RSA); hash (integridade; não reversível); assinatura digital; certificados digitais/PKI/ICP; **TLS 1.2 e TLS 1.3** (SSL e versões antigas: legado).
- **IAM:** autenticação × autorização × auditoria; **RBAC**; **MFA**.
- **Proteção:** firewall, WAF, UTM, DMZ, proxy, NAC, antivírus/antispam; **IDS/IPS/SIEM**; sniffer/análise de pacotes; **VPN/VPN-SSL/ZTNA**; Wi-Fi (EAP; WEP/WPA legados; **WPA2/WPA3**).
- **Ameaças:** malwares (vírus, worms, trojans, spyware, ransomware, phishing, botnets, rootkits, backdoors, keyloggers); **DoS/DDoS**; spoofing; ataques em redes sem fio.
- **Gestão:** análise/gestão de riscos; continuidade de negócios; tratamento e resposta a incidentes; **backup e recuperação**; teste de intrusão/análise de vulnerabilidade; hardening; **CIS Controls v8** `[T]`; **SDL e CLASP** `[T]`.

**Pegadinhas:** 27001 (requisitos/certificação) × 27002 (catálogo de controles); autenticação × autorização; hash não é criptografia reversível; TLS substitui SSL; WPA3 > WPA2 > WPA (legado) > WEP (legado).

## M09 · Arquitetura e nuvem `[A+T]`

- **Arquitetura:** multicamadas; cliente-servidor; objetos distribuídos; **SOA** (serviços com contratos bem definidos); padrões de projeto; noções de serverless computing e cloud computing.
- **Nuvem `[T]`:** arquitetura em nuvem; nuvem pública × privada; **IaaS, PaaS e SaaS**; implantação e operação de aplicações em nuvem e contêineres; **Kubernetes, Docker, Serverless Framework**.
- **Conceitos:** elasticidade, escalabilidade, autosserviço, medição de uso; responsabilidade compartilhada; contêiner × máquina virtual.

**Pegadinhas:** IaaS (infraestrutura, ex.: VM) × PaaS (plataforma) × SaaS (software pronto); serverless (funções sob demanda) × contêiner (processo empacotado).

## M10 · Programação `[A]`

- **Linguagens do edital:** Visual Basic, Delphi, PHP, Python, C, Java, C# e arcabouço **.NET**.
- **Fundamentos:** sintaxe; palavras-chave; estrutura e construções básicas; compilação × interpretação; tipos primitivos; declaração/inicialização de variáveis; literais e strings; operadores e precedência; controle de fluxo e repetição; classes, interfaces, métodos e variáveis; encapsulamento, packages, sobrecarga e sobrescrita; bibliotecas/componentes; administração de exceções; acesso a banco de dados.
- **Revisão rápida por linguagem:** Java (tipos, `==` × `equals`, modificadores, exceções), C#/.NET (CLR, namespaces, tipos por valor/referência), Python (tipagem dinâmica, listas/dicionários), C (ponteiros, memória), PHP/Delphi/VB (sintaxe e paradigmas).

**Pegadinhas:** sobrecarga (em tempo de compilação, mesma classe) × sobrescrita (em tempo de execução, herança); valor × referência; exceções verificadas × não verificadas (Java).

## M11 · Desenvolvimento web e mobile `[A]`

- **Front-end:** HTML5, CSS3, Bootstrap 5; JavaScript e **TypeScript**; frameworks/bibliotecas: **React, React Native** (mobile), **Angular, Vue.js, jQuery**; **Node.js** (runtime server-side).
- **Back-end/web:** **REST** (web services), **JSP**, **JSF**, **ASP.NET Core**, **.NET**; Python.
- **Dados/marcação:** XML (declaração, elementos, atributos), **XML Schema (XSD)**.
- **Infra:** servidor de aplicações × servidor web; ambientes internet, extranet, intranet e portal.
- **`[T]` também:** Progressive Web Apps (PWA), Angular Material, Bootstrap, jQuery, React, Vue.js, Node.js, JSF, Java, Python, TypeScript, Angular.

**Pegadinhas:** Node.js é runtime de servidor; React Native é mobile; JSP/JSF são Java; ASP.NET Core é .NET; XML Schema valida/estrutura o XML.

## M12 · Sistemas Operacionais `[A]`

- **Processos/threads:** alocação de CPU, comunicação e sincronização, **deadlock**, **starvation**; thread × processo (thread compartilha memória do processo).
- **Memória:** alocação, segmentação, memória virtual, paginação.
- **E/S:** armazenamento secundário e terciário; desempenho e confiabilidade.
- **Linux (Red Hat e Oracle Linux):** instalação, configuração e administração; utilitários e comandos padrão (navegação, permissões, processos, serviços, discos — `ls`, `cp`, `mv`, `rm`, `chmod`, `chown`, `ps`, `kill`, `grep`, `df`, `du`, `systemctl`).
- **Microsoft Windows:** Windows 11; Windows 10 (contexto legado/suporte estendido); **Windows Server 2019, 2022 e 2025** — instalação, configuração e administração; **Active Directory**; **PowerShell**; **WSUS**.

**Pegadinhas:** paginação = memória virtual; deadlock (espera circular) × starvation (falta de recursos); WSUS = atualizações do Windows Server; AD = domínio, DC, OU, usuários/grupos, GPO.

## M13 · Redes de computadores `[A]`

- **Fundamentos:** tipos e meios de transmissão; comutação por circuitos, pacotes e células; tipos de rede (PAN, LAN, MAN, WAN, WPAN, WLAN, WMAN, WWAN); elementos de interconexão (gateway, hub, repetidor, bridge, switch, roteador).
- **TCP/IP:** IPv4 e IPv6 (segmentação e endereçamento; DNS e entidades de registro); protocolos **TCP, UDP, IPSec, ARP, SSH, SMTP, HTTP, FTP, LDAP, DNS, DHCP, POP, IMAP**; portas bem conhecidas.
- **Cabeamento:** ABNT NBR 14565:2019 (cabeamento estruturado); categorias; fibras **monomodo × multimodo**.
- **Padrões:** **IEEE 802.1Q** (VLAN), **802.1X** (controle de acesso), família **802.3** (Ethernet), **STP/RSTP**; **802.11** com ênfase em **802.11ac, 802.11ax e 802.11be**.
- **Serviços de rede:** e-mail, DNS, DHCP, Web Proxy; servidores de aplicação (**JBoss EAP/WildFly**) e servidores web (**Apache HTTP Server, IIS**).
- **Gerência:** **SNMP** (agente, gerente, MIB); QoS; métricas de desempenho; ferramentas: **Zabbix, Elasticsearch, Logstash, Kibana, Grafana, Prometheus, Fluentd**.

**Pegadinhas:** 802.1Q (VLAN) × 802.1X (autenticação de porta); STP evita loops; SNMP usa UDP (161/162); portas prováveis: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 389 LDAP, 443 HTTPS, 445 SMB, 993/995 IMAPS/POP3S, 3306 MySQL, 5432 PostgreSQL, 1521 Oracle.

## M14 · Infraestrutura de TI `[T]`

- **Modelo OSI (7 camadas) × arquitetura TCP/IP (4 camadas):** funções e protocolos de cada camada; **IPv4, IPv6, CIDR**; endereçamento.
- **Interconexão:** repetidores, hubs, bridges, switches, roteadores, gateways; tipos e topologias de redes; codificação de sinal; fibras multimodo/monomodo; cabeamento estruturado.
- **Wi-Fi:** padrão IEEE 802.11 Wireless LAN; **IEEE 802.11ax (Wi-Fi 6 e Wi-Fi 6E)**; WPA, WPA2, WPA3; **VLAN (802.1Q)**; **NAT**; **AAA** (authentication, authorization, accounting); **IPSec**.
- **Gerência:** noções de gerenciamento, monitoramento e diagnóstico de redes.

**Pegadinhas:** OSI (7) × TCP/IP (4); CIDR/sub-redes; NAT traduz endereços privados; IPSec = segurança na camada de rede (VPN).

## M15 · Governança de TI `[A]`

- **PMBOK 8ª edição:** gerenciamento de projetos — escopo, cronograma, custos, riscos, qualidade, partes interessadas, comunicações, aquisições; abordagens preditiva, ágil e híbrida.
- **ITIL Version 5:** gestão de serviços de TI — valor, serviços, práticas e ciclo de vida (siga o PDF do Estratégia para os detalhes da versão 5).
- **COBIT 2019:** governança e gestão de TI — domínios **EDM** (governança) e **APO, BAI, DSS, MEA** (gestão); sistema de governança; objetivos.

**Pegadinhas:** COBIT = governança de TI; ITIL = gestão de serviços; PMBOK = gerenciamento de projetos. Não troque os domínios.

## M16 · Inteligência Artificial `[A]`

- **Aprendizado de máquina:** supervisionado, não supervisionado, por reforço; treino/teste; generalização, overfitting.
- **Redes neurais:** neurônios, camadas, função de ativação, backpropagation (visão geral).
- **IA generativa e LLMs:** previsão de próximo token, prompt, contexto, alucinação, limites; **uso de assistentes de IA no desenvolvimento de software** (também em M05).

**Pegadinhas:** IA generativa × ML tradicional; LLM = modelo de linguagem grande; alucinação = resposta plausível e falsa.

## M17 · Serviços de aplicação e busca `[T]`

- **JBoss/WildFly:** servidor de aplicações Java EE/Jakarta EE (deploy de aplicações, datasources, administração básica).
- **Elasticsearch** (busca e indexação), **Logstash** (ingestão/transformação), **Kibana** (visualização) — a stack ELK.

**Pegadinhas:** os três papéis do ELK; Elasticsearch não é banco relacional.

## M18 · Ambientes e linguagens `[T]`

- Java, Python, JavaScript, TypeScript, Angular; Hibernate, Spring Boot; **Eclipse IDE, Visual Studio Code**; XML e XML Schema; HTML5, CSS3, JSF, jQuery, Node.js, React, Vue.js, Angular; **Progressive Web Apps**; Bootstrap, Angular Material, jQuery; Git e GitHub; depuração e manutenção.
- **Foco:** revisão rápida + questões — é o módulo mais "você já sabe" do edital (Eng. Software).

## M19 · Desenvolvimento de Software Seguro `[T]`

- **SDL** (Microsoft): *Security Development Lifecycle* — segurança em todas as fases do ciclo.
- **CLASP** (OWASP): processo leve de segurança de aplicações.
- Codificação segura; programação defensiva; **OWASP Top 10:2025**; validação de entrada.

**Pegadinhas:** SDL × CLASP (origem/escopo); desenvolvimento seguro é processo, não só ferramenta.

## M20 · Língua Portuguesa `[G]`

- **Blocos do edital:** redação oficial; ortografia e acentuação; crase; compreensão e interpretação; relação texto/contexto histórico; denotação e conotação; discurso direto/indireto/indireto livre; intertextualidade; figuras de linguagem; morfossintaxe; formação de palavras; sinonímia/antonímia; pontuação; pronomes; concordância nominal/verbal; flexão nominal/verbal; vozes do verbo; correlação de tempos e modos; regência nominal/verbal; coordenação e subordinação; conectivos; reescrita.
- **Prioridade prática:** interpretação de texto, crase, pontuação, concordância, regência, coesão e reescrita. Em **redação oficial**: clareza, concisão, formalidade, impessoalidade, pronomes de tratamento, estrutura de expedientes.

## M21 · Matemática e Raciocínio Lógico `[G]`

- **Raciocínio lógico:** estrutura lógica de relações arbitrárias; deduzir novas informações; avaliar condições; raciocínio verbal, matemático e sequencial; orientação espacial e temporal; formação de conceitos; discriminação de elementos; conjunto de hipóteses → conclusões válidas.
- **Matemática:** números inteiros e racionais (operações, potenciação, expressões numéricas); múltiplos e divisores; frações; razões e proporções; divisão em partes proporcionais; regra de três; porcentagem (acréscimos e descontos).
- **Estatística descritiva:** moda, mediana, média aritmética simples e ponderada; desvio médio, amplitude, variância, desvio padrão; leitura de gráficos (histogramas, setores, infográficos) e tabelas.

## M22 · Noções de Legislação `[G]`

- **Res. CNJ 400/2021** — dispõe sobre a política de sustentabilidade no âmbito do Poder Judiciário.
- **Código de Conduta e Valores Éticos do TRT4** — Portaria GP.TRT4 nº 4.573, de 14/08/2023, compilada com as alterações da Portaria GP.TRT4 nº 2.808/2025.
- **Regimento Interno do TRT4** — atualizado até a RA nº 31, de 17/08/2026 (que aprovou o Assento Regimental nº 04/2026).
- **Res. CSJT 360/2023** — Política de Prevenção e Enfrentamento da Violência, do Assédio e de Todas as Formas de Discriminação no âmbito da Justiça do Trabalho de 1º e 2º graus.
- **Res. CNJ 351/2020** — Política de Prevenção e Enfrentamento do Assédio Moral, do Assédio Sexual e da Discriminação no Poder Judiciário.
- **Método:** uma ficha de 1 página por norma (objetivo, alcance, conceitos-chave, deveres/vedações, responsabilidades). Decore os **números e datas**.

## M23 · Noções de Direitos Humanos `[G]`

- **Teoria:** evolução histórica e fundamentos filosóficos; fontes, classificação, princípios, características e gerações; interpretação dos tratados; colisão entre direitos humanos (teorias de resolução); tratados internacionais face à Constituição de 1988; **controle de convencionalidade**.
- **Tratados e documentos:** Declaração Universal dos Direitos Humanos; **PIDCP** e **PIDESC** (e protocolos facultativos); convenções sobre discriminação racial, discriminação contra a mulher, direitos da criança, direitos da pessoa com deficiência (e protocolos); "Declaração de Estocolmo" (patrimônio mundial) e diversidade biológica; Declaração da ONU sobre direitos dos povos indígenas.
- **Sistema interamericano:** Declaração Americana; Convenção Americana; Protocolo de San Salvador; Comissão e Corte Interamericanas; mecanismos nacionais e internacionais de proteção.
- **Temas:** direitos em espécie; grupos vulneráveis e minorias (mulher, negro, criança/adolescente, idoso, pessoa com deficiência, população em situação de rua, povos indígenas, LGBT, quilombolas, sem-teto, sem-terra, imigrantes e refugiados); **perspectiva de gênero** (Res. CNJ 492/2023; Res. CSJT 368/2023).
- **Internacional:** Tribunal Penal Internacional (Estatuto de Roma; Decreto nº 4.388/2002); Carta das Nações Unidas e Estatuto da Corte Internacional de Justiça (Decreto nº 19.841/1945).

## M24 · Redação `[G]` (ambos)

- **Formato:** dissertativo-argumentativo, autoral, 20–30 linhas; tema de interesse geral; nota mínima 6,00; eliminatória.
- **Grade (10,00):** Tema 7,00 (recorte 2,00 · interpretação crítica dos textos de apoio 2,00 · progressão textual 3,00) + norma-padrão 3,00 (propriedade vocabular 0,80 · coesão 1,60 · morfossintaxe 0,60).
- **Zeros:** fuga ao tema/gênero; ≤7 linhas; cópia; texto em branco; **texto idêntico em parte ao seu do outro cargo** (14.9-k).
- **Não fazer:** sinais de recuo de parágrafo (14.8); rasuras; escrever fora do espaço; assinar fora do local; identificar-se.
- **Detalhes:** ver seção 7 do [plano](plano-de-estudos.md).

---

## Anexo A · Versões e números para memorizar (conforme o edital)

| Tema | Versão / referência |
|---|---|
| Processos | CMMI **v3.0** (domínio Development) · ISO/IEC/IEEE **12207:2021** · MR-MPS-SW **2024** · UML **2.5.1** |
| Gestão | PMBOK **8ª edição** · ITIL **Version 5** · COBIT **2019** |
| Bancos | PostgreSQL **15, 16, 17, 18** (migração/compatibilidade com a **14**) · Oracle **19c** · **H2** |
| Persistência | JPA **2.0** · Hibernate **5 ou superior** · Envers · Flyway · Jakarta Persistence **3.2** e Hibernate ORM **7.x** (noções) |
| Java EE | Jakarta EE **8** (legado) e Jakarta EE **11** |
| Front-end | **Bootstrap 5** |
| Testes | **JUnit 6** (Jupiter; migração do JUnit 5) · Mockito |
| Segurança | ISO/IEC **27001:2024** · **27002:2022** · **27701:2026** (Analista) / **2019** (Técnico) · **27005:2023** (Técnico) · **OWASP Top 10:2025** · CIS Controls **v8** (Técnico) |
| LGPD | Lei nº **13.709/2018** |
| OAuth | RFC **6749** · RFC **9700** (boas práticas) |
| TLS | **TLS 1.2** e **TLS 1.3** |
| Redes | IEEE **802.1Q**, **802.1X**, família **802.3**, **802.11ac/ax/be** · ABNT NBR **14565:2019** |
| Windows | Windows **11** · Windows **10** (legado/suporte estendido) · Server **2019, 2022, 2025** |
| Normas CNJ/CSJT | **400/2021** · **360/2023 (CSJT)** · **351/2020** · **492/2023** · **368/2023 (CSJT)** · **574/2024** · **522/2023** · **443/2022** · **396/2021** |
| Portarias CNJ | **284/2021** · **162/2021** · **131/2021** · **253/2020** |
| TRT4 | Portaria GP.TRT4 **4.573/2023** e **2.808/2025** · RA **31/2026** · Assento Regimental **04/2026** · PDTIC **2024–2026** |
| MoReq-Jus | **2ª edição** |
| Decretos (DH) | **19.841/1945** (Carta da ONU/CIJ) · **4.388/2002** (Estatuto de Roma) |

## Anexo B · Erros clássicos que a banca explora

- Trocar **Eureka** (registro) por **Zuul** (gateway); trocar **JPA** (spec) por **Hibernate** (implementação).
- Dizer que **JWT é criptografado** (não é; a assinatura garante integridade, o payload é legível).
- Confundir **autenticação** (quem) com **autorização** (o que pode); **OAuth2** é autorização, não autenticação.
- Achar que **hash** é reversível ou que **TLS = SSL**.
- Confundir **802.1Q** (VLAN) com **802.1X** (controle de acesso a portas).
- Trocar os domínios do **COBIT 2019** (EDM, APO, BAI, DSS, MEA).
- Trocar as resoluções: **522/2023** (MoReq-Jus) × **574/2024** (dados públicos/portal) × **396/2021** (ENSEC-PJ) × **443/2022** (editais de concursos).
- Dizer que **Kubernetes** cria contêineres (quem cria é o Docker/runtime; o Kubernetes orquestra).
- Na redação: **reaproveitar o mesmo texto nos dois cargos** → nota zero (14.9-k); usar **sinal de recuo** → perde ponto (14.8); ficar **abaixo de 20 linhas** → perde ponto; **≤7 linhas** → zero.
