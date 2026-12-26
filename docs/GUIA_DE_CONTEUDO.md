# Guia de conteúdo

Prova: TJ-PB, Analista Judiciário – TI – Desenvolvimento de Sistemas. Banca FGV, 24/01/2027, 60 questões de 5 alternativas.
Cada trilha é um arquivo `src/data/conteudo/<id>.ts`, no formato de `src/data/conteudo/exemplo.ts`. Os tipos estão em `src/data/construtor.ts`.

## Regras que não se negociam

1. **Tudo é escrito para o app.** Não copie questão de prova, de banco de questões ou de curso, nem com pequenas trocas. As provas reais servem só para conhecer temas e formatos.
2. **Tudo é verdadeiro e atual.** Na dúvida sobre um fato, número, versão ou artigo, confira na fonte oficial ou deixe de fora. Nunca invente súmula, artigo, estatística ou incidência.
3. **Uma única resposta certa.** Releia cada questão tentando defender as erradas. Se alguma se sustentar, reescreva.
4. **Norma se cita do texto em `fontes/leis/`.** É a versão oficial compilada. Trecho marcado `[REVOGADO: …]` não vale mais.
5. Português do Brasil, frases curtas, sem travessão no meio da frase e sem palavra enfeitada. Explique como a um colega.

## Lição

- `titulo`, `rotulo` (até 34 caracteres), `incidencia` (`alta`, `média` ou `baixa` nas provas FGV de TI), `edital` (códigos de `src/data/edital.ts`), `dicas` (1 a 3 frases da coruja, sem entregar a resposta).
- `resumo`: o material de estudo, de 1.200 a 3.000 caracteres. Tem de bastar para acertar os exercícios e as questões que citam a lição. Marcação aceita: `## subtítulo`, `- item`, `1. item`, `> destaque` (uma linha; comece com “Pegadinha FGV:” quando for armadilha típica), tabela com `|` (a primeira linha é o cabeçalho, sem linha de traços), bloco de código entre três crases, `**negrito**` e código entre crases. Parágrafos separados por linha em branco. Nada além disso: sem HTML, sem link, sem itálico, sem lista dentro de lista.
- `lacunas`: 5 ou 6 por lição (de 4 a 9). Cada uma é `[texto, distratores, opcoes?]`.
  - A lacuna é `[[resposta]]`; de 1 a 4 por exercício. Tire a palavra que decide a questão de prova, não um conectivo.
  - De 3 a 5 distratores plausíveis, da mesma classe gramatical e que deixem a frase **errada**. No máximo 9 opções ao todo.
  - Duas lacunas do mesmo exercício não podem aceitar as respostas trocadas entre si. “[[A]] e [[B]] são…” é ambíguo: descreva cada uma.
  - A resposta não aparece no resto do texto nem no título da lição (que fica visível no exercício).
  - Se a resposta estiver no título da lição, passe outro título para o exercício: `{ titulo: "Mensageria" }`.
  - `{ codigo: true }` mostra o texto em letra de código, com espaços preservados.
- `literais` (só em lições de norma): `[norma, dispositivo, texto, distratores]`. `norma` é o nome do arquivo em `fontes/leis` sem extensão. Cada parágrafo (separado por \n) precisa estar igual no texto oficial. Lição de norma tem 3 a 5 literais e 2 a 3 de fixação.
- `fonte` (opcional): `{ nome, url }` da norma ou documentação oficial.

## Missão de questões

- `nivel`: Fácil, Médio ou Difícil; dentro do módulo a dificuldade não cai. De 6 a 9 questões por missão.
- Cada questão: `licoes` (números na trilha, já estudadas antes da missão; a primeira é a principal), `enunciado`, `codigo` e `comando` opcionais, 5 `alternativas`, `certa`, `porque`.
- `porque`: de 2 a 5 frases. Diga por que a certa está certa e por que as erradas mais tentadoras estão erradas. Não cite letras: cite o conteúdo.
- Espalhe o gabarito: cada letra entre 10% e 32% da trilha. A certa não pode ser quase sempre a mais longa.
- Mesmo tom em todas as alternativas. Nada de “todas as anteriores” e nada de alternativa boba.

### Jeito FGV

- Minicaso com pessoa e órgão (“O analista Davi, do TJPB, precisa…”) que termina em “é correto afirmar que”, “deve utilizar”, “a saída impressa será”.
- Sequência de V e F: “A sequência correta é” com alternativas como “V – F – V.”
- Afirmativas I, II e III: “Está correto o que se afirma em” com “I, apenas.”, “I e II, apenas.”, “I, II e III.”
- Associação de colunas: “A relação correta, na ordem apresentada, é”.
- Leitura de código, consulta SQL, configuração ou saída.
- “…, à exceção de uma. Assinale-a.”
- Em Português: frases curtas e isoladas ou textos breves, comando “Assinale a frase em que…”.
- Varie o formato. Pelo menos metade em situação prática. Afirmativas vão em itens separados do vetor `enunciado`.

## Conferir

```bash
npm run conferir -- pt
```

Tem de terminar com “sem erros”. Rode também `npx tsc --noEmit` se mexer em tipos.

## Incidência observada nas provas FGV de TI

Lida em seis provas: TJ-RJ 2026, AL-GO 2025, TJ-RR 2024, TJ-MT 2024, TJ-AP e TJ-SE.

- **Português**: coesão e referenciação, pronomes, sentido e reescrita, tipologia e funções da linguagem, crase, regência, parônimos, inferência, redundância e ambiguidade. Frases curtas isoladas, “assinale a frase em que”.
- **RLM**: conjuntos, lógica de quantificadores e simbólica, escala e área, sistemas e idades, probabilidade, contagem, porcentagem e frações.
- **Dados**: junções, EXISTS, DISTINCT, LIMIT/OFFSET, constraints, triggers, cascade, views materializadas, chave substituta, normalização, OLAP, NoSQL de documentos.
- **Programação**: JPA (N+1), Hibernate, Spring (@RestController, @RequestBody, @Async), streams e virtual threads, saída de código Python e JavaScript, React (useCallback), Angular (router-outlet).
- **Integração**: SOAP/WSDL, REST e códigos HTTP, XML e JSON, RabbitMQ (confirmações), webhooks com MAC.
- **DevOps**: variáveis no GitLab CI, Git, Docker, Kubernetes (taints, kubelet, apply).
- **Segurança**: OAuth2 e OIDC (sub, response_type, contas de serviço), Keycloak, Broken Access Control, criptografia, TLS.
- **Engenharia e gestão**: DDD, requisitos, APF (CE, SE, EE), Scrum, Kanban (WIP), GoF (Strategy, Abstract Factory), COBIT, ITIL 4, ISO 27001 e 27002.
- **Judiciário**: bases legais da LGPD, eMAG, MoReq-Jus, PDPJ-Br e Resolução 335, ENSEC-PJ, governança de dados.
- **IA**: sobreajuste, tokenização e PLN, IA forte e fraca.

## Questões de treino

`src/data/treino/<id>.ts` guarda questões avulsas, usadas no treino do dia e nos simulados. Não aparecem nas missões.

- Mesmo formato e mesmas regras das questões de missão, mais `nivel` em cada uma. `licoes[0]` é a lição principal: a questão só é oferecida cedo quando essa lição já foi concluída.
- O material da lição tem de bastar para responder.
- Não repita a situação nem a pergunta de uma questão de missão. Cobre outro ponto da lição ou o mesmo ponto por outro caminho.
- Espalhe pelas lições, com mais questões nas de incidência alta. Cerca de 25% Fácil, 50% Médio e 25% Difícil.
- Depois de publicado, só acrescente no fim da lista.
