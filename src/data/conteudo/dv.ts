import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'dv',
  modulos: [
    {
      titulo: 'Git e fluxos de trabalho', tituloCurto: 'Git',
      fases: [
        licao({
          titulo: 'Git: juntar, reescrever e desfazer commits', rotulo: 'Git na prática', incidencia: 'alta', edital: ['DV2'],
          dicas: ['Pergunte sempre: o commit já foi publicado?', 'Desenhe os commits como bolinhas ligadas ao pai.'],
          resumo: `
O Git guarda a história como um grafo de commits. Cada commit aponta para o pai. Um **branch** é só um ponteiro móvel para um commit.

O caminho de uma mudança: \`git add\` leva ao **índice**, \`git commit\` grava no repositório **local** e \`git push\` envia ao **remoto**. O \`git fetch\` só baixa as novidades. O \`git pull\` baixa e integra.

## Juntar branches
- **Fast-forward**: o destino não andou desde a separação. O ponteiro só avança e não nasce commit de merge.
- **Merge de três vias**: os dois lados andaram. Nasce um commit de merge, com **dois pais**.
- \`--no-ff\` força o commit de merge. \`--ff-only\` recusa a junção se não der para avançar.
- \`--squash\` reúne as mudanças para um único commit comum, sem o segundo pai.
- **Rebase**: reaplica os commits do branch sobre outra base. A história fica linear e os commits ganham **hashes novos**.

## Copiar e desfazer
| Comando | O que faz | Apaga história? |
| \`git revert\` | cria um commit novo que anula outro | não |
| \`git cherry-pick\` | copia um commit escolhido para o branch atual | não |
| \`git reset\` | move o branch para outro commit | sim |

| Modo do reset | Índice | Arquivos |
| \`--soft\` | mantém as mudanças | mantém |
| \`--mixed\` (padrão) | limpa | mantém |
| \`--hard\` | limpa | descarta as mudanças |

## Branches no dia a dia
\`\`\`bash
git switch -c correcao       # cria e muda de branch
git branch -m correcao-login # renomeia o branch atual
git branch -d antigo         # apaga branch já mesclado
\`\`\`

> Pegadinha FGV: commit já publicado se desfaz com revert. Reset e rebase reescrevem a história e atrapalham quem já baixou os commits.
`,
          fonte: { nome: 'Documentação do Git', url: 'https://git-scm.com/docs' },
          lacunas: [
            ['Se o branch de destino não recebeu commits novos, a junção pode ser por [[fast-forward]]: o ponteiro só avança e nenhum commit extra é criado.', ['três vias', 'cherry-pick', 'revert']],
            ['O git [[rebase]] reaplica os commits sobre outra base e muda os hashes, enquanto o git [[merge]] preserva os commits originais e pode criar um commit com dois pais.', ['revert', 'reset', 'fetch']],
            ['Para anular um commit já publicado sem reescrever a história, use git [[revert]], que cria um commit com o efeito contrário.', ['reset', 'rebase', 'stash', 'clean']],
            ['No git reset, a opção [[--soft]] mantém as mudanças no índice, a opção [[--mixed]] as mantém só nos arquivos e a opção [[--hard]] as descarta.', ['--no-ff', '--ff-only', '--squash']],
            ['O git [[cherry-pick]] copia um commit escolhido de outro branch para o branch atual.', ['fetch', 'reset', 'revert', 'push']],
            ['git switch [[-c]] correcao   # cria o branch e muda para ele\ngit branch [[-m]] login      # renomeia o branch atual\ngit branch [[-d]] antigo     # apaga o branch já mesclado', ['-a', '-v', '-r'], { codigo: true }],
          ],
        }),
        licao({
          titulo: 'Fluxos de branches: Gitflow e Trunk-Based', rotulo: 'Gitflow e Trunk-Based', incidencia: 'média', edital: ['DV3', 'DV2'],
          dicas: ['Olhe quanto tempo cada branch vive.', 'Pense de onde o branch nasce e para onde ele volta.'],
          resumo: `
O fluxo de branches define onde cada mudança nasce e como ela chega à produção. O edital cobra dois modelos.

## Gitflow
Usa dois branches permanentes e três tipos temporários.

| Branch | Nasce de | Volta para | Uso |
| main | permanente | – | versões em produção, com tags |
| develop | permanente | – | integração da próxima versão |
| feature/* | develop | develop | uma funcionalidade |
| release/* | develop | main e develop | preparar a versão |
| hotfix/* | main | main e develop | corrigir a produção com urgência |

- Combina com versões planejadas e com várias versões mantidas ao mesmo tempo.
- Custo: branches longos, junções grandes e conflitos tardios.

## Trunk-Based Development
Todos integram em **um branch principal**, o trunk (em geral, main), ao menos uma vez por dia.

- Os branches de tarefa são opcionais e duram horas ou poucos dias.
- O código incompleto entra desligado por **feature flag**. Assim, publicar o código e liberar a função viram decisões separadas.
- Exige testes automatizados rápidos, porque o trunk precisa estar sempre pronto para publicar.
- Combina com integração contínua e com publicações frequentes.

## Comparação
| Critério | Gitflow | Trunk-Based |
| Vida dos branches | longa | curta |
| Integração | no fim da funcionalidade | diária |
| Código incompleto | fica no branch | fica atrás da flag |
| Correção urgente | branch hotfix a partir do main | correção pequena no trunk |

> Pegadinha FGV: o hotfix nasce do main, não do develop. Depois volta para os dois, senão o defeito reaparece na próxima versão.

Outro modelo comum é o **GitHub Flow**: um branch curto a partir do main, um pull request com revisão e a junção no main.
`,
          lacunas: [
            ['No Gitflow, o branch de hotfix nasce do branch [[main]], e o branch de feature nasce do branch [[develop]].', ['release', 'trunk', 'staging']],
            ['No Gitflow, o branch de [[release]] prepara a versão: nasce do develop e volta para o main e para o develop.', ['feature', 'hotfix', 'trunk', 'tag']],
            ['No Trunk-Based Development, os branches de tarefa têm vida [[curta]] e a integração no branch principal é [[diária]].', ['longa', 'permanente', 'mensal', 'opcional'], { titulo: 'Integração no trunk' }],
            ['A [[feature flag]] permite integrar código incompleto ao branch principal sem liberar a função ao usuário.', ['tag anotada', 'política de merge', 'branch de hotfix', 'variável mascarada']],
            ['A correção urgente do Gitflow precisa voltar também para o branch [[develop]]; sem isso, o defeito reaparece na próxima versão.', ['feature', 'trunk', 'staging', 'hotfix']],
          ],
        }),
        missao({
          titulo: 'Git e fluxos de branches', rotulo: 'Commits e branches', nivel: 'Médio', dicas: ['Desenhe o grafo antes de ler as alternativas.', 'Separe o que muda no branch, no índice e nos arquivos.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'O analista Davi, do TJPB, fez um commit local que ainda não foi enviado ao remoto. Ele quer desfazer esse commit e deixar todas as mudanças no índice, prontas para um novo commit, sem executar outro git add.',
              comando: 'Para isso, Davi deve utilizar o comando',
              alternativas: ['git revert HEAD', 'git reset --hard HEAD~1', 'git reset --soft HEAD~1', 'git reset --mixed HEAD~1', 'git restore --staged HEAD~1'],
              certa: 'C',
              porque: 'O reset com --soft move o branch para o commit anterior e preserva o índice e os arquivos. O modo --mixed também preserva os arquivos, mas limpa o índice e exigiria novo git add. O modo --hard descarta as mudanças. O revert criaria outro commit, sem desfazer o que existe.',
            },
            {
              licoes: [1],
              enunciado: 'A analista Lia descobriu que o commit a1b2c3d, já enviado ao branch main compartilhado, causou uma falha. Outros cinco desenvolvedores baixaram esse commit e criaram trabalho novo sobre ele. Lia precisa anular a mudança sem reescrever a história do branch.',
              comando: 'O comando adequado é',
              alternativas: ['git revert a1b2c3d', 'git reset --hard a1b2c3d', 'git cherry-pick a1b2c3d', 'git rebase a1b2c3d', 'git branch -d a1b2c3d'],
              certa: 'A',
              porque: 'O revert cria um commit novo com o efeito contrário e mantém a história intacta para os colegas. O reset moveria o branch e obrigaria um envio forçado; além disso, apontar para a1b2c3d manteria a falha. O cherry-pick copia a mudança, em vez de anulá-la. O rebase reescreve commits.',
            },
            {
              licoes: [1],
              enunciado: 'Em um repositório, o main tem os commits C1 e C2. O branch tarefa nasceu de C2 e recebeu os commits T1 e T2. O main não recebeu mais nada. O desenvolvedor Ravi executou os comandos a seguir.',
              codigo: 'git switch main\ngit merge --no-ff -m "M" tarefa\ngit rev-list --count HEAD',
              comando: 'O número exibido pelo último comando, que conta os commits alcançáveis a partir do HEAD, será',
              alternativas: ['2', '3', '4', '6', '5'],
              certa: 'E',
              porque: 'São alcançáveis C1, C2, T1, T2 e o commit de merge M, ou seja, 5. Sem a opção --no-ff, o Git faria um fast-forward e o resultado seria 4. O valor 3 corresponderia a uma junção com --squash seguida de commit.',
            },
            {
              licoes: [1],
              enunciado: 'O main tem os commits C1 e C2. O branch tarefa nasceu de C1 e tem os commits T1 e T2. A analista Noemi executou, sem conflitos, os comandos a seguir.',
              codigo: 'git switch tarefa\ngit rebase main\ngit switch main\ngit merge tarefa',
              comando: 'Sobre o resultado no main, é correto afirmar que',
              alternativas: [
                'há um commit de merge com dois pais, um em C2 e outro em T2.',
                'a história ficou linear e as mudanças de T1 e T2 estão em commits com novos hashes.',
                'a história ficou linear e os commits T1 e T2 mantiveram os hashes originais.',
                'o merge foi recusado, porque os branches divergiram depois de C1.',
                'as mudanças de T1 e T2 foram reunidas em um único commit sobre C2.',
              ],
              certa: 'B',
              porque: 'O rebase recriou T1 e T2 sobre C2. Como o pai mudou, os hashes também mudaram. Depois disso o main só precisou avançar, por fast-forward, sem commit de merge. Reunir tudo em um commit exigiria --squash. A divergência existia antes do rebase, não depois.',
            },
            {
              licoes: [1],
              enunciado: ['Sobre comandos do Git, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) O git fetch baixa as novidades do remoto sem alterar os arquivos do diretório de trabalho.', '( ) O git cherry-pick move o commit do branch de origem para o atual, apagando-o da origem.', '( ) O git merge --ff-only falha quando os dois branches têm commits próprios após a separação.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – F – V.', 'V – F – F.', 'V – F – V.', 'F – V – V.'],
              certa: 'D',
              porque: 'O fetch só atualiza as referências remotas; quem integra é o merge ou o pull. O cherry-pick copia o commit, e o original permanece no branch de origem. Com --ff-only, o Git aceita apenas o avanço do ponteiro e recusa a junção de branches divergentes.',
            },
            {
              licoes: [2],
              enunciado: 'A equipe do TJPB adota o Gitflow. A versão 3.2 está em produção, e o branch develop já reúne funcionalidades inacabadas da versão 3.3. Surgiu em produção um erro que impede a emissão de guias e precisa ser corrigido hoje.',
              comando: 'Segundo o Gitflow, a equipe deve criar um branch',
              alternativas: [
                'feature a partir de develop e juntá-lo a develop, para publicar com a versão 3.3.',
                'hotfix a partir de develop e juntá-lo apenas a main.',
                'release a partir de main e juntá-lo apenas a develop.',
                'hotfix a partir de main e juntá-lo a main e a develop.',
                'feature a partir de main e juntá-lo apenas a main.',
              ],
              certa: 'D',
              porque: 'O hotfix nasce do main, que espelha a produção, e por isso não carrega as funcionalidades inacabadas do develop. Ele volta para o main, que será publicado, e para o develop, para o erro não reaparecer na 3.3. Criar o hotfix a partir do develop levaria código incompleto à produção.',
            },
            {
              licoes: [2],
              enunciado: 'A equipe da analista Marta publica o sistema várias vezes por dia. Os branches de funcionalidade duram semanas e as junções geram muitos conflitos. Marta quer que todos integrem no main diariamente, mesmo quando a funcionalidade ainda não está pronta para o usuário.',
              comando: 'A combinação de práticas que atende ao objetivo é',
              alternativas: [
                'Gitflow, com um branch release por funcionalidade.',
                'Trunk-Based Development, com feature flags.',
                'Gitflow, com branches feature mantidos até o fim da versão.',
                'Trunk-Based Development, com um branch permanente por desenvolvedor.',
                'GitHub Flow, com pull requests abertos somente ao fim da versão.',
              ],
              certa: 'B',
              porque: 'No Trunk-Based todos integram no branch principal ao menos uma vez por dia. A feature flag mantém desligado o código incompleto. Branches permanentes por pessoa contrariam o modelo. As opções com Gitflow e com pull request só no fim mantêm a integração tardia, que é a causa dos conflitos.',
            },
            {
              licoes: [2],
              enunciado: 'As alternativas a seguir apresentam características do Trunk-Based Development, à exceção de uma. Assinale-a.',
              alternativas: [
                'Branches de tarefa, quando existem, duram pouco tempo.',
                'O branch principal deve permanecer sempre em condição de ser publicado.',
                'Os testes automatizados sustentam a integração frequente.',
                'O código incompleto pode ser integrado desde que fique desativado.',
                'As funcionalidades se acumulam em um branch develop até o fechamento da versão.',
              ],
              certa: 'E',
              porque: 'O branch develop, que acumula funcionalidades para a próxima versão, é peça do Gitflow. No Trunk-Based há um único branch principal, sempre publicável. Os branches curtos, os testes automatizados e o código desativado por flag são as práticas que tornam isso possível.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Integração, entrega e GitOps', tituloCurto: 'CI/CD',
      fases: [
        licao({
          titulo: 'CI, CD e estratégias de implantação', rotulo: 'CI, CD e implantação', incidencia: 'média', edital: ['DV1'],
          dicas: ['Procure quem aperta o último botão: pessoa ou pipeline?', 'Compare quantos ambientes ficam no ar ao mesmo tempo.'],
          resumo: `
As três práticas formam uma sequência. Cada uma depende da anterior.

| Prática | O que garante | Quem libera a produção |
| Integração contínua (CI) | cada mudança é integrada, compilada e testada várias vezes ao dia | não trata disso |
| Entrega contínua (continuous delivery) | toda versão aprovada fica **pronta** para publicar | uma **pessoa** aprova |
| Implantação contínua (continuous deployment) | toda versão aprovada é publicada | o **pipeline**, sem aprovação manual |

> Pegadinha FGV: entrega contínua não publica sozinha. Se há aprovação manual antes da produção, é entrega. Se não há, é implantação.

## Boas práticas de pipeline
- Falhar cedo: verificações rápidas vêm primeiro.
- Gerar o artefato **uma vez** e promover o mesmo artefato entre os ambientes.
- Guardar a configuração fora do artefato e as senhas em um cofre.

## Estratégias de implantação
- **Recriação**: para a versão antiga e sobe a nova. É simples, mas há indisponibilidade.
- **Rolling update**: troca as instâncias aos poucos. As duas versões convivem durante a troca. Não exige dobrar a infraestrutura.
- **Blue-green**: dois ambientes completos. O novo é validado e o tráfego vira **de uma vez**. O retorno é imediato: basta voltar o tráfego. Custa o dobro de recursos por um período.
- **Canary**: uma **fração pequena** dos usuários recebe a versão nova. Se as métricas ficam boas, a fração cresce. Limita o estrago de um defeito.

| Critério | Blue-green | Canary | Rolling |
| Troca do tráfego | toda de uma vez | por fração de usuários | por instância |
| Recursos extras | altos | baixos | baixos |
| Retorno | imediato | rápido | gradual |

O **teste A/B** se parece com o canary, mas o objetivo é outro: comparar o comportamento do usuário entre variantes, não validar a estabilidade.

Nas estratégias em que as versões convivem, o banco de dados precisa ser compatível com as duas.
`,
          lacunas: [
            ['Na [[entrega]] contínua, a versão aprovada fica pronta e uma pessoa autoriza a publicação; na [[implantação]] contínua, o pipeline publica sem aprovação manual.', ['integração', 'monitoração', 'configuração'], { titulo: 'Práticas contínuas' }],
            ['A [[integração]] contínua compila e testa cada mudança enviada ao repositório, várias vezes ao dia.', ['entrega', 'implantação', 'recriação', 'observação']],
            ['Na estratégia [[blue-green]], há dois ambientes completos e o tráfego vira de uma vez para o novo.', ['canary', 'rolling update', 'teste A/B', 'feature flag'], { titulo: 'Estratégias de publicação' }],
            ['Na estratégia [[canary]], uma pequena fração dos usuários recebe a versão nova antes dos demais.', ['blue-green', 'recriação', 'rolling update', 'rollback'], { titulo: 'Estratégias de publicação' }],
            ['No [[rolling update]], as instâncias são trocadas aos poucos e as duas versões convivem, sem dobrar a infraestrutura.', ['blue-green', 'rollback', 'modelo de recriação', 'teste A/B'], { titulo: 'Estratégias de publicação' }],
            ['O pipeline deve gerar o artefato [[uma vez]] e promover o mesmo artefato entre os ambientes.', ['em cada ambiente', 'a cada aprovação', 'só na produção', 'em cada estágio']],
          ],
        }),
        licao({
          titulo: 'Jenkins, GitLab CI e GitHub Actions', rotulo: 'Ferramentas de pipeline', incidencia: 'alta', edital: ['DV1'],
          dicas: ['Descubra o que roda em paralelo e o que espera.', 'Separe o que passa entre jobs do que só acelera o próximo pipeline.'],
          resumo: `
As três ferramentas guardam o pipeline como código, no próprio repositório.

| Ferramenta | Arquivo | Quem executa |
| Jenkins | \`Jenkinsfile\` | agentes |
| GitLab CI | \`.gitlab-ci.yml\` | runners |
| GitHub Actions | \`.github/workflows/*.yml\` | runners |

## Jenkins declarativo
Tudo fica dentro de \`pipeline\`. O \`agent\` diz onde rodar. Os \`stages\` contêm \`stage\`, e cada um tem \`steps\`. O \`post\` roda no fim, conforme o resultado: \`always\`, \`success\`, \`failure\`. Se um stage falha, os seguintes são pulados. O estilo **scripted** começa com \`node\` e usa Groovy livre.

## GitLab CI
- Os \`stages\` rodam em ordem. Os jobs do **mesmo stage** rodam em paralelo. O \`needs\` permite adiantar um job.
- \`rules\` é avaliado de cima para baixo e vale a **primeira** regra que casar. Se nenhuma casar, o job fica fora do pipeline.
- \`when: manual\` faz o job esperar um clique.
- Variáveis predefinidas: \`CI_COMMIT_BRANCH\` (vazia em pipelines de tag e de merge request), \`CI_COMMIT_TAG\`, \`CI_DEFAULT_BRANCH\`, \`CI_PIPELINE_SOURCE\`.
- Variável **masked** é ocultada no log. Variável **protected** só chega a branches e tags protegidos.

| Recurso | Para que serve |
| \`artifacts\` | guarda no GitLab a saída do job e a entrega aos stages seguintes |
| \`cache\` | reaproveita dependências baixadas; acelera, mas não há garantia de que exista |

## GitHub Actions
- O **workflow** é disparado por um evento (\`on\`). Ele tem **jobs**, e cada job tem **steps**.
- Os jobs rodam em **paralelo** por padrão, cada um em um runner próprio. O \`needs\` cria a dependência.
- Os steps de um job rodam em ordem e dividem os mesmos arquivos.
- \`uses\` chama uma action pronta. \`run\` executa um comando.
- Os segredos são lidos com \`\${{ secrets.NOME }}\`.

\`\`\`yaml
on: push
jobs:
  testar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: npm test
\`\`\`

> Pegadinha FGV: artifacts passa arquivos entre jobs. Cache só acelera. Não troque um pelo outro.
`,
          fonte: { nome: 'GitLab CI/CD', url: 'https://docs.gitlab.com/ci/' },
          lacunas: [
            ['No GitLab CI, use [[artifacts]] para entregar a saída de um job aos stages seguintes e [[cache]] para reaproveitar dependências baixadas.', ['rules', 'services', 'variables', 'include']],
            ['pipeline {\n  [[agent]] any\n  stages {\n    stage("Testar") {\n      [[steps]] { sh "mvn test" }\n    }\n  }\n  [[post]] {\n    always { echo "fim" }\n  }\n}', ['runner', 'jobs', 'script', 'needs'], { codigo: true }],
            ['No GitHub Actions, os jobs rodam em [[paralelo]] por padrão, e a palavra [[needs]] cria a dependência entre eles.', ['sequência', 'uses', 'rules', 'with']],
            ['No rules do GitLab CI, vale a [[primeira]] regra que casar; se nenhuma casar, o job fica [[fora]] do pipeline.', ['última', 'pendente', 'no início', 'segunda']],
            ['publicar:\n  stage: deploy\n  script: ./publicar.sh\n  [[rules]]:\n    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH\n      [[when]]: manual', ['needs', 'cache', 'on', 'uses'], { codigo: true }],
            ['No GitHub Actions, a palavra [[uses]] chama uma action pronta, e a palavra [[run]] executa um comando no shell.', ['on', 'needs', 'env', 'steps']],
          ],
        }),
        licao({
          titulo: 'GitOps: o Git como fonte da verdade', rotulo: 'GitOps', incidencia: 'média', edital: ['DV4'],
          dicas: ['Quem inicia a mudança: o pipeline ou o cluster?', 'Pense no que acontece com uma alteração feita à mão.'],
          resumo: `
No GitOps, o estado **desejado** do ambiente fica declarado em um repositório Git. Um agente compara esse estado com o estado **real** e corrige a diferença. Esse ciclo se chama **reconciliação**.

## Quatro princípios (OpenGitOps)
1. **Declarativo**: descreve o resultado, não os passos.
2. **Versionado e imutável**: cada estado fica no histórico.
3. **Puxado automaticamente**: o agente busca a declaração.
4. **Reconciliado continuamente**: o agente observa e corrige sempre.

## Push x pull
| Modelo | Como funciona | Credencial do cluster |
| Push | o pipeline de CI executa \`kubectl apply\` | fica guardada no CI |
| Pull | um agente dentro do cluster busca o Git | não sai do cluster |

O GitOps usa o modelo **pull**. Isso reduz a exposição de credenciais e permite corrigir desvios a qualquer momento, e não só quando o pipeline roda.

## O fluxo
1. O CI testa o código, gera a imagem e a envia ao registro.
2. Um commit muda a versão da imagem no repositório de configuração, em geral por pull request.
3. O agente percebe a diferença e aplica no cluster.

O CI não precisa falar com o cluster. Desfazer uma publicação é fazer \`git revert\` do commit de configuração.

## Ferramentas
- **Argo CD**: tem interface web. Mostra a aplicação como \`Synced\` ou \`OutOfSync\`. Com **self-heal**, desfaz mudanças manuais. Com **prune**, remove do cluster o que saiu do Git.
- **Flux**: conjunto de controladores que rodam no Kubernetes, cada um com uma função na sincronização.

## Desvio (drift)
É a diferença entre o real e o declarado. Alguém altera um recurso direto no cluster e o agente detecta. Com a correção automática ligada, vale o que está no Git.

> Pegadinha FGV: guardar YAML no Git e aplicar pelo pipeline não basta para ser GitOps. Falta o agente que puxa e reconcilia de forma contínua.

O histórico do Git vira trilha de auditoria: mostra quem mudou, quando e quem aprovou. Segredos não entram em texto claro no repositório. Eles são cifrados ou buscados em um cofre.
`,
          fonte: { nome: 'Princípios OpenGitOps', url: 'https://opengitops.dev/' },
          lacunas: [
            ['No modelo [[pull]], um agente dentro do cluster busca as mudanças; no modelo [[push]], o pipeline de CI aplica as mudanças de fora.', ['fork', 'merge', 'fetch']],
            ['A [[reconciliação]] é o ciclo que compara o estado real com o desejado e corrige a diferença.', ['compilação', 'replicação', 'indexação', 'orquestração']],
            ['No Argo CD, a opção [[self-heal]] desfaz mudanças feitas à mão no cluster, e a opção [[prune]] remove recursos que saíram do repositório.', ['rollout', 'dry-run', 'squash', 'rebase']],
            ['O estado desejado é descrito de forma [[declarativa]]: diz-se o resultado, não a sequência de passos.', ['imperativa', 'procedural', 'interativa', 'manual']],
            ['A diferença entre o estado real e o declarado se chama [[drift]].', ['commit', 'canary', 'rollback', 'backlog']],
          ],
        }),
        missao({
          titulo: 'Pipelines e GitOps', rotulo: 'CI/CD na prática', nivel: 'Médio', dicas: ['Leia o YAML como se você fosse o runner.', 'Marque o que é garantido e o que só acelera.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'No TJPB, cada mudança aprovada nos testes gera um pacote pronto para a produção. A publicação, porém, só ocorre quando a gestora Célia clica em “aprovar” na ferramenta de pipeline.',
              comando: 'Considerando que os demais passos são automáticos, a prática descrita é a',
              alternativas: ['implantação contínua.', 'reconciliação contínua.', 'recriação.', 'entrega contínua.', 'monitoração contínua.'],
              certa: 'D',
              porque: 'Na entrega contínua, toda versão aprovada fica pronta, e uma pessoa decide quando publicar. Na implantação contínua não haveria a aprovação de Célia: o pipeline publicaria sozinho. A reconciliação é o ciclo do GitOps, e a recriação é uma estratégia de troca de versão.',
            },
            {
              licoes: [3],
              enunciado: 'O portal de consulta processual terá uma versão nova. A equipe mantém dois ambientes de produção idênticos. A versão nova sobe no ambiente ocioso, é validada e, então, o balanceador passa todo o tráfego para ela de uma só vez. O ambiente anterior fica no ar para um retorno imediato.',
              comando: 'A estratégia de implantação descrita é',
              alternativas: ['blue-green.', 'canary.', 'rolling update.', 'recriação.', 'teste A/B.'],
              certa: 'A',
              porque: 'Dois ambientes completos com virada única do tráfego caracterizam o blue-green. No canary, só uma fração dos usuários receberia a versão nova no início. No rolling update, as instâncias seriam trocadas aos poucos no mesmo ambiente. Na recriação haveria parada do serviço.',
            },
            {
              licoes: [4],
              enunciado: 'O desenvolvedor Ivo fez um push no branch tarefa-88, que não é o branch padrão do projeto. O arquivo .gitlab-ci.yml é o seguinte.',
              codigo: `stages: [build, test, deploy]

compilar:
  stage: build
  script: mvn package

testar:
  stage: test
  script: mvn verify

publicar:
  stage: deploy
  script: ./publicar.sh
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual`,
              comando: 'Supondo que os comandos terminem com sucesso, o pipeline desse push terá',
              alternativas: [
                'os três jobs, com publicar aguardando acionamento manual.',
                'os três jobs, com publicar executado automaticamente.',
                'apenas os jobs compilar e testar.',
                'apenas o job publicar, aguardando acionamento manual.',
                'nenhum job, pois a regra bloqueia o pipeline inteiro.',
              ],
              certa: 'C',
              porque: 'A única regra de publicar não casa, porque o branch do push não é o padrão. Sem regra que case, o job fica fora do pipeline. O when: manual só valeria se a condição fosse verdadeira. As regras afetam o job em que estão escritas, por isso compilar e testar rodam normalmente.',
            },
            {
              licoes: [4],
              enunciado: 'Em um pipeline do GitLab CI, o job compilar gera o arquivo target/app.jar no stage build. O job publicar, no stage deploy, precisa receber exatamente esse arquivo. Os jobs rodam em runners diferentes.',
              comando: 'O recurso adequado para garantir a passagem do arquivo é declarar target/app.jar em',
              alternativas: ['cache, no job compilar.', 'variables, no job publicar.', 'services, no job publicar.', 'cache, no job publicar.', 'artifacts, no job compilar.'],
              certa: 'E',
              porque: 'Os artifacts são enviados ao GitLab pelo job que os gera e baixados pelos jobs dos stages seguintes. O cache existe para acelerar o reuso de dependências, pode não estar disponível em outro runner e não garante a versão do arquivo. O services sobe contêineres auxiliares, e variables guarda valores, não arquivos de saída.',
            },
            {
              licoes: [4],
              enunciado: 'Considere o Jenkinsfile a seguir. Em uma execução, o comando mvn test retornou erro.',
              codigo: `pipeline {
  agent any
  stages {
    stage('Compilar') { steps { sh 'mvn package -DskipTests' } }
    stage('Testar')   { steps { sh 'mvn test' } }
    stage('Publicar') { steps { sh './publicar.sh' } }
  }
  post {
    success { echo 'liberado' }
    failure { echo 'corrigir' }
    always  { echo 'encerrado' }
  }
}`,
              comando: 'Sobre essa execução, é correto afirmar que',
              alternativas: [
                'o stage Publicar é executado, e apenas a mensagem corrigir é exibida.',
                'o stage Publicar é pulado, e são exibidas as mensagens corrigir e encerrado.',
                'o stage Publicar é pulado, e apenas a mensagem encerrado é exibida.',
                'o stage Publicar é executado, e são exibidas as três mensagens.',
                'o stage Publicar é pulado, e nenhuma mensagem é exibida.',
              ],
              certa: 'B',
              porque: 'Quando um stage falha, os seguintes são pulados e o resultado do pipeline é falha. A seção post roda mesmo assim: o bloco failure casa com o resultado, e o bloco always roda sempre. O bloco success só rodaria se tudo terminasse bem.',
            },
            {
              licoes: [4],
              enunciado: 'A analista Bruna criou o workflow do GitHub Actions a seguir. Ela notou que a publicação às vezes termina antes dos testes, inclusive quando eles falham.',
              codigo: `on: push
jobs:
  testar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: npm test
  publicar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: ./publicar.sh`,
              comando: 'Para que a publicação só ocorra após o sucesso dos testes, Bruna deve',
              alternativas: [
                'inverter a ordem dos dois jobs no arquivo.',
                'trocar run por uses no último step de publicar.',
                'usar o mesmo valor de runs-on nos dois jobs.',
                'acrescentar needs: testar ao job publicar.',
                'acrescentar needs: publicar ao job testar.',
              ],
              certa: 'D',
              porque: 'Os jobs de um workflow rodam em paralelo por padrão, sem relação com a ordem no arquivo. O needs faz publicar esperar o sucesso de testar. Os dois jobs já usam o mesmo runs-on, e isso não cria dependência. Colocar o needs em testar inverteria a ordem desejada.',
            },
            {
              licoes: [5],
              enunciado: 'Um cluster do TJPB é gerido por Argo CD, com sincronização automática e self-heal ligados. No Git, o Deployment consulta declara 3 réplicas. Durante um pico, o operador Hugo executou kubectl scale e subiu o número para 8, sem alterar o repositório.',
              comando: 'O comportamento esperado é que o Argo CD',
              alternativas: [
                'detecte o desvio e volte o Deployment para 3 réplicas.',
                'grave o valor 8 no repositório Git, para manter os dois iguais.',
                'mantenha as 8 réplicas até que alguém faça um novo commit.',
                'exclua o Deployment, por não reconhecer a mudança manual.',
                'bloqueie o comando kubectl scale antes de sua execução.',
              ],
              certa: 'A',
              porque: 'No GitOps, o Git é a fonte da verdade. O agente compara o estado real com o declarado e, com self-heal ligado, desfaz o desvio. Ele não escreve o estado do cluster no Git. Também não impede o comando: corrige depois. Para manter 8 réplicas, Hugo deveria alterar o repositório.',
            },
            {
              licoes: [5, 3],
              enunciado: ['Sobre GitOps, avalie as afirmativas a seguir.', 'I. O estado desejado do ambiente fica declarado e versionado em um repositório Git.', 'II. No modelo pull, a credencial de administração do cluster precisa ficar guardada na ferramenta de CI.', 'III. É possível desfazer uma publicação revertendo o commit que alterou a configuração.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'A afirmativa II descreve o modelo push, em que o pipeline aplica as mudanças de fora. No modelo pull, o agente roda no cluster e busca o Git, por isso a credencial não sai de lá. A declaração versionada e o retorno por git revert são consequências de o Git ser a fonte da verdade.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Contêineres e Kubernetes', tituloCurto: 'Contêineres',
      fases: [
        licao({
          titulo: 'Docker: imagens e Dockerfile', rotulo: 'Imagens e Dockerfile', incidencia: 'alta', edital: ['DV5'],
          dicas: ['A ordem das instruções muda o tempo de construção.', 'Separe o que acontece ao construir e ao executar.'],
          resumo: `
Uma **imagem** é um modelo somente leitura, formado por **camadas**. Um **contêiner** é a imagem em execução, com uma camada gravável por cima. Os contêineres compartilham o **kernel do host**, por isso são mais leves que máquinas virtuais e têm isolamento menor.

## Instruções principais
| Instrução | Quando age | Função |
| \`FROM\` | construção | define a imagem base |
| \`RUN\` | construção | executa e grava uma camada |
| \`COPY\` | construção | copia arquivos do contexto |
| \`ADD\` | construção | copia, extrai tar local e aceita URL |
| \`ENV\` | as duas | variável que fica na imagem |
| \`ARG\` | construção | variável só da construção |
| \`EXPOSE\` | documentação | informa a porta, sem publicar |
| \`CMD\` | execução | comando ou argumentos padrão |
| \`ENTRYPOINT\` | execução | executável fixo |

Prefira \`COPY\`. Use \`ADD\` só quando precisar do que ele faz a mais.

## CMD x ENTRYPOINT
\`\`\`dockerfile
ENTRYPOINT ["ping"]
CMD ["localhost"]
\`\`\`

- \`docker run img\` executa \`ping localhost\`.
- \`docker run img tjpb.jus.br\` executa \`ping tjpb.jus.br\`. O argumento **substitui o CMD** e é somado ao ENTRYPOINT.
- Para trocar o ENTRYPOINT, use a opção \`--entrypoint\`.

Isso vale na forma **exec**, com colchetes. A forma **shell** do ENTRYPOINT ignora o CMD e os argumentos.

## Cache de camadas
O Docker reaproveita uma camada se a instrução e os arquivos dela não mudaram. Quando uma camada muda, **todas as seguintes** são refeitas. Por isso, copie primeiro o que muda pouco:

\`\`\`dockerfile
COPY package*.json ./
RUN npm ci
COPY . .
\`\`\`

## Multi-stage
Vários \`FROM\` no mesmo arquivo. Um estágio compila e o outro recebe só o resultado, com \`COPY --from=\`. A imagem final fica menor e sem ferramentas de compilação.

## Boas práticas
- Usuário sem privilégios, com \`USER\`.
- Arquivo \`.dockerignore\` para reduzir o contexto.
- Nada de senha em \`ENV\`, \`ARG\` ou camada: ela pode ser lida na imagem.

> Pegadinha FGV: EXPOSE não publica a porta. Quem publica é a opção -p do docker run.
`,
          fonte: { nome: 'Dockerfile reference', url: 'https://docs.docker.com/reference/dockerfile/' },
          lacunas: [
            ['Os argumentos passados no fim do docker run substituem o [[CMD]] e são somados ao [[ENTRYPOINT]] escrito na forma exec.', ['ENV', 'RUN', 'EXPOSE', 'FROM']],
            ['A instrução [[EXPOSE]] só documenta a porta; quem a publica no host é a opção [[-p]] do docker run.', ['ENV', '-v', 'USER', '-e']],
            ['FROM maven:3-eclipse-temurin-21 [[AS]] build\nCOPY . .\nRUN mvn package\n\nFROM eclipse-temurin:21-jre\nCOPY [[--from]]=build /target/app.jar /app.jar\n[[ENTRYPOINT]] ["java", "-jar", "/app.jar"]', ['IN', '--chown', 'EXPOSE', 'ARG'], { codigo: true }],
            ['A instrução [[ADD]] também extrai um tar local e aceita URL; para a cópia simples, a recomendada é a instrução [[COPY]].', ['RUN', 'FROM', 'ENV', 'USER']],
            ['Quando uma camada muda, as camadas [[seguintes]] são refeitas; por isso, o que muda [[pouco]] deve ser copiado primeiro.', ['anteriores', 'muito', 'gravadas']],
            ['Os contêineres compartilham o [[kernel]] do host, o que os torna mais leves que as máquinas virtuais.', ['hipervisor', 'sistema de arquivos', 'contexto', 'registro de imagens']],
          ],
        }),
        licao({
          titulo: 'Volumes, redes e Docker Compose', rotulo: 'Volumes, redes e Compose', incidencia: 'média', edital: ['DV5'],
          dicas: ['O que sobra quando o contêiner é apagado?', 'Dentro da rede, os serviços se chamam pelo nome.'],
          resumo: `
A camada gravável some quando o contêiner é removido. Dado que precisa durar vai para fora dela.

## Armazenamento
| Tipo | Onde fica | Uso típico |
| Volume | área gerida pelo Docker | dados de banco em produção |
| Bind mount | pasta escolhida no host | código durante o desenvolvimento |
| tmpfs | memória do host | dado temporário ou sensível |

\`\`\`bash
docker run -v laudos:/dados tjpb/laudos:1.0
docker run -v "$PWD":/app node:24
\`\`\`

No primeiro caso, \`laudos\` é um volume com nome. No segundo, há um caminho do host, logo é um bind mount.

## Redes
| Driver | Função |
| bridge | rede privada em um host (padrão) |
| host | usa a rede do host, sem isolamento |
| none | sem rede externa |
| overlay | liga contêineres de hosts diferentes |

Na bridge **padrão**, os contêineres não se acham pelo nome. Em uma bridge **criada pelo usuário**, há DNS interno e eles se chamam pelo nome.

Em \`-p 8080:80\`, a primeira porta é a do **host** e a segunda é a do **contêiner**.

## Compose
Descreve vários contêineres em um arquivo YAML. O comando \`docker compose up -d\` sobe tudo.

\`\`\`yaml
services:
  api:
    build: .
    ports: ["8080:80"]
    depends_on:
      banco:
        condition: service_healthy
  banco:
    image: postgres:17
    env_file: banco.env
    volumes: ["dados:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "postgres"]
volumes:
  dados:
\`\`\`

- O Compose cria uma rede própria. A API acessa o banco pelo host \`banco\`, na porta 5432, sem publicar essa porta.
- \`depends_on\` simples controla só a **ordem de início**. Para esperar o serviço ficar pronto, combine \`healthcheck\` com \`condition: service_healthy\`.
- \`docker compose down\` remove contêineres e redes, mas **preserva os volumes com nome**. Com \`-v\`, eles também são apagados.
- A chave \`version\` no topo do arquivo é obsoleta.

> Pegadinha FGV: no Compose, localhost dentro de um contêiner é o próprio contêiner. Para falar com outro serviço, use o nome do serviço.
`,
          fonte: { nome: 'Docker Compose', url: 'https://docs.docker.com/compose/' },
          lacunas: [
            ['O [[volume]] é gerido pelo Docker, enquanto o [[bind mount]] aponta para uma pasta escolhida no host.', ['contexto', 'registro', 'tmpfs', 'overlay'], { titulo: 'Armazenamento no Docker' }],
            ['Em -p 9000:3000, a porta 9000 pertence ao [[host]] e a porta 3000 pertence ao [[contêiner]].', ['registro', 'volume', 'roteador']],
            ['A rede [[overlay]] liga contêineres que estão em hosts diferentes.', ['bridge', 'host', 'none', 'tmpfs']],
            ['Em uma rede bridge criada pelo usuário, os contêineres se encontram pelo [[nome]], graças ao DNS interno.', ['volume', 'endereço MAC', 'hash da imagem', 'número do processo']],
            ['O comando docker compose down preserva os volumes com nome; para apagá-los junto, acrescente a opção [[-v]].', ['-d', '-p', '-f', '-e']],
            ['services:\n  api:\n    build: .\n    [[ports]]: ["8080:80"]\n    [[depends_on]]:\n      banco:\n        condition: service_healthy\n  banco:\n    [[image]]: postgres:17', ['needs', 'expose_to', 'stage', 'agent'], { codigo: true }],
          ],
        }),
        missao({
          titulo: 'Docker e Compose', rotulo: 'Docker na prática', nivel: 'Médio', dicas: ['Leia o Dockerfile de cima para baixo, uma camada por vez.', 'Pergunte de qual lado está cada porta.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'A imagem consulta foi construída com o Dockerfile a seguir. O analista Otto executou o comando docker run consulta --porta 9000.',
              codigo: `FROM python:3.14-slim
WORKDIR /app
COPY app.py .
ENTRYPOINT ["python", "app.py"]
CMD ["--porta", "8000"]`,
              comando: 'O processo iniciado no contêiner será',
              alternativas: ['python app.py --porta 8000', '--porta 9000', 'python app.py --porta 9000', 'python app.py --porta 8000 --porta 9000', 'python app.py'],
              certa: 'C',
              porque: 'Os argumentos informados no docker run substituem o CMD inteiro e são somados ao ENTRYPOINT em forma exec. Por isso --porta 8000 sai e --porta 9000 entra. O ENTRYPOINT só seria trocado com a opção --entrypoint. Os dois valores nunca se acumulam.',
            },
            {
              licoes: [6],
              enunciado: 'A cada pequena alteração no código, a construção da imagem abaixo baixa de novo todas as dependências. O arquivo package-lock.json quase nunca muda.',
              codigo: `FROM node:24-alpine
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "server.js"]`,
              comando: 'Para aproveitar o cache de camadas, a mudança adequada é',
              alternativas: [
                'copiar os arquivos package.json e package-lock.json, executar npm ci e só depois copiar o restante.',
                'trocar COPY . . por ADD . ., que mantém as dependências entre as construções.',
                'mover a instrução RUN npm ci para antes de qualquer instrução COPY.',
                'trocar RUN npm ci por CMD npm ci, para instalar no início do contêiner.',
                'acrescentar um segundo RUN npm ci depois da instrução CMD.',
              ],
              certa: 'A',
              porque: 'Uma camada alterada invalida as seguintes. Copiando primeiro só os arquivos de dependências, a camada do npm ci é reaproveitada enquanto eles não mudam. Rodar npm ci antes de qualquer COPY falha, pois os arquivos ainda não existem na imagem. O ADD segue a mesma regra de cache. Só o último CMD vale, e ele deve iniciar o servidor.',
            },
            {
              licoes: [6],
              enunciado: 'Considere o Dockerfile a seguir, usado para gerar a imagem de um serviço do TJPB.',
              codigo: `FROM maven:3-eclipse-temurin-21 AS build
WORKDIR /src
COPY . .
RUN mvn -q package

FROM eclipse-temurin:21-jre
COPY --from=build /src/target/app.jar /app.jar
USER 1000
ENTRYPOINT ["java", "-jar", "/app.jar"]`,
              comando: 'Sobre a imagem final, é correto afirmar que ela',
              alternativas: [
                'contém o Maven e o código-fonte, pois herda as camadas do primeiro estágio.',
                'contém dois sistemas operacionais, um para cada instrução FROM.',
                'executa o processo Java com o usuário root do host.',
                'precisa do estágio build disponível no servidor para ser executada.',
                'contém o ambiente de execução Java e o app.jar, sem o Maven e sem o código-fonte.',
              ],
              certa: 'E',
              porque: 'Na construção em múltiplos estágios, a imagem final parte do último FROM e recebe só o que foi copiado com COPY --from. O Maven e o código ficam no estágio build, que é descartado. Isso reduz o tamanho e a superfície de ataque. A instrução USER 1000 evita a execução como root.',
            },
            {
              licoes: [7],
              enunciado: 'O analista Caio executa com docker run uma aplicação que grava laudos na pasta /dados. A imagem não declara volumes, e ele não usou opções de armazenamento. Ao remover o contêiner para atualizar a imagem, perdeu os laudos.',
              comando: 'Para que os laudos sobrevivam à remoção do contêiner, em uma área gerida pelo próprio Docker, Caio deve',
              alternativas: [
                'montar a pasta /dados em tmpfs.',
                'declarar a porta da aplicação com EXPOSE na imagem.',
                'usar a rede host no contêiner da aplicação.',
                'associar um volume com nome à pasta /dados.',
                'reiniciar o contêiner com docker restart após cada gravação.',
              ],
              certa: 'D',
              porque: 'O volume com nome é gerido pelo Docker e existe fora da camada gravável do contêiner. Por isso continua disponível depois da remoção. O tmpfs fica em memória e se perde. A porta exposta e a rede não tratam de armazenamento. Reiniciar não protege contra a remoção.',
            },
            {
              licoes: [7],
              enunciado: 'Dois contêineres, api e banco, rodam no mesmo host, ambos na rede bridge padrão do Docker. A api não consegue resolver o endereço banco, embora alcance o IP do contêiner.',
              comando: 'Para que a api encontre o outro contêiner pelo nome, a solução adequada é',
              alternativas: [
                'publicar a porta do contêiner banco no host.',
                'criar uma rede bridge própria e conectar os dois contêineres a ela.',
                'conectar os dois contêineres à rede none.',
                'montar o mesmo volume nos dois contêineres.',
                'acrescentar EXPOSE à imagem da api.',
              ],
              certa: 'B',
              porque: 'O DNS interno que resolve nomes de contêineres funciona nas redes criadas pelo usuário, não na bridge padrão. Publicar a porta abre acesso pelo host, mas não cria a resolução do nome. A rede none isola os contêineres. Volumes e EXPOSE não tratam de nomes.',
            },
            {
              licoes: [7],
              enunciado: 'Considere o arquivo compose.yaml a seguir.',
              codigo: `services:
  web:
    image: tjpb/web:2.1
    ports: ["8080:80"]
    environment:
      DB_HOST: banco
    depends_on: [banco]
  banco:
    image: postgres:17
    env_file: banco.env
    volumes: ["dados:/var/lib/postgresql/data"]
volumes:
  dados:`,
              comando: 'O arquivo banco.env define a senha do PostgreSQL. Após o comando docker compose up -d, é correto afirmar que',
              alternativas: [
                'o serviço web só inicia quando o PostgreSQL já aceita conexões.',
                'o serviço web atende na porta 80 do host e na porta 8080 do contêiner.',
                'o serviço web alcança o banco pelo nome banco, mesmo sem porta publicada.',
                'o comando docker compose down apaga os dados gravados pelo banco.',
                'o serviço banco fica acessível na porta 5432 do host.',
              ],
              certa: 'C',
              porque: 'O Compose cria uma rede própria com DNS, e os serviços se chamam pelo nome. A porta 8080 é a do host. O depends_on simples garante só a ordem de início, sem esperar o banco ficar pronto. O volume com nome sobrevive ao down, a menos que se use -v. Sem ports, o banco não fica exposto no host.',
            },
            {
              licoes: [6, 7],
              enunciado: ['Sobre o Docker, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) A instrução ADD pode extrair um arquivo tar local no destino, o que COPY não faz.', '( ) A instrução EXPOSE publica a porta do contêiner no host.', '( ) Uma senha passada por ARG pode ser recuperada por quem tem acesso à imagem.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'F – V – F.', 'V – V – V.'],
              certa: 'B',
              porque: 'O ADD extrai tar local e aceita URL; o COPY só copia. O EXPOSE apenas documenta a porta, e a publicação depende da opção -p ou de ports no Compose. Valores de ARG podem aparecer no histórico e nas camadas da imagem, por isso não servem para segredos.',
            },
          ],
        }),
        licao({
          titulo: 'Kubernetes: arquitetura, Pods e Deployments', rotulo: 'Arquitetura e Deployments', incidencia: 'alta', edital: ['DV6'],
          dicas: ['Separe quem decide de quem executa.', 'Siga a cadeia de donos até chegar ao Pod.'],
          resumo: `
O Kubernetes orquestra contêineres. Você declara o estado desejado e os **controladores** trabalham para mantê-lo.

## Arquitetura
| Onde | Componente | Papel |
| Plano de controle | kube-apiserver | porta de entrada de toda operação |
| Plano de controle | etcd | banco chave-valor com o estado do cluster |
| Plano de controle | kube-scheduler | escolhe o nó de cada Pod novo |
| Plano de controle | kube-controller-manager | roda os controladores |
| Nó | kubelet | garante que os contêineres do Pod rodem |
| Nó | kube-proxy | mantém regras de rede dos Services |
| Nó | container runtime | executa os contêineres (containerd, CRI-O) |

## Objetos de carga
- **Pod**: menor unidade implantável. Tem um ou mais contêineres que dividem IP e podem dividir volumes. É descartável.
- **ReplicaSet**: mantém a quantidade de réplicas.
- **Deployment**: gerencia ReplicaSets e cuida de atualização e retorno. É o usual para aplicações **sem estado**.
- **StatefulSet**: identidade e armazenamento estáveis, como em bancos.
- **DaemonSet**: um Pod por nó, como em coletores de log.
- **Job** e **CronJob**: tarefas que terminam e tarefas agendadas.

Se um Pod de um Deployment some, o ReplicaSet cria **outro**, com novo nome e novo IP.

## Imperativo x declarativo
- \`kubectl create -f\` é imperativo: manda criar e falha se o objeto já existir.
- \`kubectl apply -f\` é declarativo: cria ou ajusta até chegar ao que está no arquivo.

## Atualização e retorno
A estratégia padrão é **RollingUpdate**. O \`maxSurge\` limita os Pods **a mais** durante a troca. O \`maxUnavailable\` limita os Pods **a menos**. A outra estratégia é **Recreate**, que derruba tudo antes de subir a versão nova.

\`\`\`bash
kubectl set image deployment/api api=tjpb/api:2.0
kubectl rollout status deployment/api
kubectl rollout history deployment/api
kubectl rollout undo deployment/api
\`\`\`

O \`undo\` volta à revisão anterior. O \`rollout restart\` recria os Pods com a mesma versão.

> Pegadinha FGV: kubectl é o cliente de linha de comando. O kubelet é o agente que roda em cada nó.
`,
          fonte: { nome: 'Documentação do Kubernetes', url: 'https://kubernetes.io/docs/concepts/' },
          lacunas: [
            ['O [[kube-scheduler]] escolhe o nó de cada Pod novo, e o [[kubelet]] garante, em cada nó, que os contêineres do Pod rodem.', ['etcd', 'kube-proxy', 'kubectl', 'kube-apiserver']],
            ['O [[etcd]] é o banco chave-valor que guarda o estado do cluster.', ['kubelet', 'containerd', 'kube-proxy', 'ConfigMap']],
            ['O Deployment gerencia objetos [[ReplicaSet]], que mantêm a quantidade desejada de Pods.', ['DaemonSet', 'StatefulSet', 'CronJob', 'Ingress']],
            ['O [[DaemonSet]] mantém um Pod em cada nó, enquanto o [[StatefulSet]] dá identidade e armazenamento estáveis às réplicas.', ['ReplicaSet', 'Job', 'CronJob']],
            ['kubectl [[apply]] -f api.yaml             # cria ou ajusta, de forma declarativa\nkubectl rollout [[undo]] deployment/api   # volta à revisão anterior', ['create', 'restart', 'status', 'describe'], { codigo: true }],
            ['Na atualização gradual, o campo [[maxSurge]] limita os Pods a mais, e o campo [[maxUnavailable]] limita os Pods a menos.', ['replicas', 'minReadySeconds', 'revisionHistoryLimit']],
          ],
        }),
        licao({
          titulo: 'Kubernetes: rede, configuração e agendamento', rotulo: 'Services, Secrets e taints', incidencia: 'alta', edital: ['DV6'],
          dicas: ['O taint fica no nó; a permissão fica no Pod.', 'Uma sonda reinicia, a outra só tira do tráfego.'],
          resumo: `
Os Pods mudam de IP o tempo todo. O **Service** dá um endereço estável e distribui o tráfego entre os Pods escolhidos por **labels**.

## Tipos de Service
| Tipo | Alcance |
| ClusterIP (padrão) | só dentro do cluster |
| NodePort | uma porta fixa em cada nó (faixa padrão 30000 a 32767) |
| LoadBalancer | balanceador externo do provedor de nuvem |
| ExternalName | apelido DNS para um nome externo |

O **Ingress** roteia HTTP e HTTPS por **host e caminho** para vários Services, com um só ponto de entrada. Ele depende de um **Ingress controller** instalado. A API do Ingress continua disponível, mas está congelada: as novidades vão para a **Gateway API**.

## Configuração
- **ConfigMap**: dados não sigilosos.
- **Secret**: dados sensíveis. O valor em \`data\` fica em **base64**, que é codificação, não cifra. Quem lê o objeto lê a senha.
- Os dois entram no Pod como variável de ambiente ou como volume.
- Para proteger um Secret: restringir a leitura com RBAC e ligar a cifragem em repouso no etcd.

## Sondas (probes)
| Sonda | Pergunta | Se falhar |
| livenessProbe | está vivo? | reinicia o contêiner |
| readinessProbe | pode receber tráfego? | tira o Pod do Service, sem reiniciar |
| startupProbe | já iniciou? | segura as outras duas até passar; se esgotar as tentativas, reinicia |

## Taints e tolerations
O **taint** marca o **nó** para repelir Pods. A **toleration** fica no **Pod** e permite que ele seja aceito.

\`\`\`bash
kubectl taint nodes no3 uso=ia:NoSchedule
\`\`\`

- \`NoSchedule\`: não agenda novos Pods sem a toleration.
- \`PreferNoSchedule\`: evita, mas não proíbe.
- \`NoExecute\`: também expulsa os que já estão rodando sem a toleration.

A toleration **permite**, mas não **atrai**. Para levar o Pod a um nó certo, use \`nodeSelector\` ou **node affinity**. Para dedicar nós, combine os dois recursos.

> Pegadinha FGV: base64 não protege nada. Decodificar não exige chave.
`,
          fonte: { nome: 'Services, Secrets e taints', url: 'https://kubernetes.io/docs/concepts/' },
          lacunas: [
            ['O Service do tipo [[ClusterIP]] só atende dentro do cluster, e o do tipo [[NodePort]] abre uma porta fixa em cada nó.', ['ExternalName', 'ConfigMap', 'Ingress']],
            ['O [[taint]] é posto no nó para repelir Pods, e a [[toleration]] é declarada no Pod para que ele seja aceito.', ['label', 'annotation', 'affinity'], { titulo: 'Agendamento de Pods' }],
            ['Quando a [[livenessProbe]] falha, o contêiner é reiniciado; quando a [[readinessProbe]] falha, o Pod só deixa de receber tráfego do Service.', ['toleration', 'nodeSelector', 'restartPolicy']],
            ['O valor de um Secret no campo data fica em [[base64]], que é apenas uma codificação.', ['AES-256', 'SHA-256', 'RSA', 'bcrypt'], { titulo: 'Dados sensíveis no Kubernetes' }],
            ['O [[Ingress]] roteia HTTP por host e caminho para vários Services e depende de um controller instalado.', ['ConfigMap', 'DaemonSet', 'ClusterIP', 'kubelet']],
            ['O efeito [[NoExecute]] expulsa Pods que já estão rodando sem a permissão, e o efeito [[PreferNoSchedule]] apenas evita novos agendamentos, sem proibir.', ['NoSchedule', 'Recreate', 'RollingUpdate']],
          ],
        }),
        missao({
          titulo: 'Kubernetes em operação', rotulo: 'Kubernetes na prática', nivel: 'Difícil', dicas: ['Localize primeiro se o assunto é nó, Pod ou rede.', 'Cuidado com o que o recurso permite e o que ele garante.'],
          questoes: [
            {
              licoes: [8],
              enunciado: 'A analista Rute criou um Deployment em um cluster do TJPB. Os Pods foram registrados no cluster, mas seguem sem nenhum nó atribuído, embora haja nós saudáveis, livres e sem restrições.',
              comando: 'O componente do plano de controle cujo funcionamento Rute deve verificar primeiro é o',
              alternativas: ['kubelet.', 'kube-proxy.', 'etcd.', 'containerd.', 'kube-scheduler.'],
              certa: 'E',
              porque: 'O kube-scheduler observa os Pods sem nó e escolhe onde cada um vai rodar. Se ele não funciona, os Pods ficam pendentes. O kubelet, o kube-proxy e o runtime ficam nos nós e só agem depois dessa escolha. O etcd guardou os objetos criados, sinal de que está respondendo.',
            },
            {
              licoes: [8],
              enunciado: 'Um Deployment chamado guias declara replicas: 3 e está estável. O operador Beto executou kubectl delete pod em um dos três Pods.',
              comando: 'O que ocorre em seguida é que',
              alternativas: [
                'o mesmo Pod é reiniciado no mesmo nó, com o nome e o IP que tinha.',
                'o ReplicaSet cria um novo Pod, com outro nome, para voltar a três réplicas.',
                'o Deployment passa a declarar duas réplicas.',
                'o Service recria o Pod quando chega a próxima requisição.',
                'o cluster fica com dois Pods até alguém executar kubectl apply.',
              ],
              certa: 'B',
              porque: 'O ReplicaSet compara o número real com o desejado e cria um Pod novo, com outro nome e, em regra, outro IP. O Pod excluído não volta. A exclusão não altera o campo replicas. O Service só encaminha tráfego. Nenhuma ação manual é necessária, porque o controlador age sozinho.',
            },
            {
              licoes: [8],
              enunciado: 'O Deployment consulta foi atualizado para uma imagem com defeito. O analista Enzo quer voltar imediatamente à revisão anterior com um único comando, sem editar arquivos.',
              comando: 'Enzo deve executar',
              alternativas: [
                'kubectl rollout restart deployment/consulta',
                'kubectl rollout pause deployment/consulta',
                'kubectl delete pod -l app=consulta',
                'kubectl rollout undo deployment/consulta',
                'kubectl scale deployment/consulta --replicas=0',
              ],
              certa: 'D',
              porque: 'O rollout undo retorna o Deployment à revisão anterior, que segue guardada no histórico. O restart recria os Pods com a mesma imagem defeituosa, e excluir os Pods tem o mesmo efeito. O pause só congela a atualização. Escalar para zero derruba o serviço.',
            },
            {
              licoes: [8],
              enunciado: 'Um Deployment tem a configuração a seguir e recebe uma nova versão da imagem.',
              codigo: `spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0`,
              comando: 'Desconsiderando Pods em encerramento, durante a atualização haverá',
              alternativas: [
                'no máximo 5 Pods, com pelo menos 4 disponíveis.',
                'no máximo 4 Pods, com pelo menos 3 disponíveis.',
                'no máximo 8 Pods, com pelo menos 4 disponíveis.',
                'no máximo 5 Pods, com pelo menos 3 disponíveis.',
                'nenhum Pod disponível até o fim da troca.',
              ],
              certa: 'A',
              porque: 'O maxSurge: 1 permite um Pod além das quatro réplicas, ou seja, cinco. O maxUnavailable: 0 exige que as quatro continuem disponíveis: um Pod antigo só sai depois que um novo fica pronto. A troca sem nenhum Pod disponível seria o efeito da estratégia Recreate.',
            },
            {
              licoes: [9],
              enunciado: ['Relacione os tipos de Service do Kubernetes às respectivas descrições.', '1. ClusterIP', '2. NodePort', '3. LoadBalancer', '4. ExternalName', '( ) Provisiona um balanceador externo, em geral do provedor de nuvem.', '( ) Atende apenas dentro do cluster.', '( ) Responde com um apelido DNS para um nome de fora do cluster.', '( ) Abre a mesma porta em todos os nós.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['2 – 1 – 4 – 3.', '3 – 4 – 1 – 2.', '3 – 1 – 4 – 2.', '4 – 1 – 3 – 2.', '2 – 4 – 1 – 3.'],
              certa: 'C',
              porque: 'O LoadBalancer pede um balanceador ao provedor. O ClusterIP, que é o padrão, só é alcançado de dentro do cluster. O ExternalName devolve um registro CNAME para um nome externo. O NodePort abre a mesma porta em cada nó, na faixa padrão de 30000 a 32767.',
            },
            {
              licoes: [9],
              enunciado: 'Durante uma auditoria no TJPB, a analista Sônia encontrou em um repositório Git o manifesto a seguir. O autor alegou que a senha estava protegida por ser um Secret.',
              codigo: `apiVersion: v1
kind: Secret
metadata:
  name: acesso-banco
type: Opaque
data:
  senha: dGpwYjIwMjc=`,
              comando: 'Sobre o caso, é correto afirmar que',
              alternativas: [
                'o valor está cifrado com a chave do cluster e só o kube-apiserver o decifra.',
                'o valor é um hash, e a senha original não pode ser recuperada.',
                'o valor só pode ser lido por quem tem acesso ao etcd.',
                'o valor deveria estar em um ConfigMap, que cifra os dados por padrão.',
                'o valor está em base64, e qualquer leitor do arquivo recupera a senha sem chave.',
              ],
              certa: 'E',
              porque: 'O campo data do Secret usa base64, uma codificação reversível sem chave: o valor corresponde a tjpb2027. Não é cifra nem hash. O ConfigMap também não cifra e se destina a dados não sigilosos. A senha exposta deve ser trocada, e o repositório deve usar segredo cifrado ou um cofre.',
            },
            {
              licoes: [9],
              enunciado: 'Um serviço, de tempos em tempos, passa dois minutos recarregando tabelas em memória. Nesse período ele não consegue atender, mas o processo está saudável e não deve ser reiniciado. Hoje, os usuários recebem erros durante a recarga.',
              comando: 'Para retirar o Pod do tráfego somente enquanto ele não puder atender, deve-se configurar',
              alternativas: ['uma livenessProbe.', 'uma readinessProbe.', 'um taint no nó.', 'uma toleration no Pod.', 'uma startupProbe.'],
              certa: 'B',
              porque: 'Quando a readinessProbe falha, o Pod sai dos destinos do Service e volta quando a sonda passa, sem reinício. A livenessProbe reiniciaria o contêiner e pioraria o problema. A startupProbe só atua no início do contêiner. Taints e tolerations tratam de agendamento, não de tráfego.',
            },
            {
              licoes: [9],
              enunciado: 'O administrador Ciro executou o comando a seguir em um cluster com cinco nós. Só o nó no3 recebeu taint. Depois, criou um Pod com a toleration correspondente, sem outras regras de agendamento.',
              codigo: 'kubectl taint nodes no3 uso=ia:NoSchedule',
              comando: 'É correto afirmar que esse Pod',
              alternativas: [
                'será agendado obrigatoriamente no nó no3.',
                'não poderá ser agendado no nó no3.',
                'expulsará do nó no3 os Pods sem a toleration.',
                'poderá ser agendado no nó no3 ou em qualquer dos demais.',
                'só será agendado no nó no3 se os outros quatro estiverem cheios.',
              ],
              certa: 'D',
              porque: 'A toleration apenas permite que o Pod seja aceito no nó com taint; ela não o atrai. Os outros quatro nós seguem disponíveis. Para obrigar o uso do no3, seria preciso nodeSelector ou node affinity. A expulsão de Pods em execução é o efeito NoExecute, e mesmo ela é causada pelo taint, não pelo Pod.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Nuvem e infraestrutura como código', tituloCurto: 'Nuvem e IaC',
      fases: [
        licao({
          titulo: 'Computação em nuvem: características e modelos', rotulo: 'Modelos de nuvem', incidencia: 'alta', edital: ['DV7', 'DV8', 'FT5'],
          dicas: ['Pergunte quem administra o sistema operacional.', 'Modelo de serviço e modelo de implantação são coisas diferentes.'],
          resumo: `
A definição mais cobrada é a do **NIST** (SP 800-145): cinco características, três modelos de serviço e quatro modelos de implantação.

## Cinco características essenciais
- **Autosserviço sob demanda**: o cliente provisiona sozinho, sem falar com o provedor.
- **Amplo acesso pela rede**: uso por mecanismos padrão, em vários dispositivos.
- **Agrupamento de recursos** (pooling): recursos compartilhados entre vários clientes.
- **Elasticidade rápida**: cresce e encolhe conforme a demanda.
- **Serviço medido**: o uso é monitorado, controlado e informado.

## Modelos de serviço
| Modelo | O cliente cuida de | Exemplo |
| IaaS | sistema operacional, runtime, aplicação e dados | máquinas virtuais |
| PaaS | aplicação e dados | plataforma que recebe o código |
| SaaS | dados, usuários e configurações de uso | correio e editor web |

No IaaS, o provedor cuida de prédio, rede física, servidores e virtualização. No PaaS, ele cuida também do sistema operacional e do runtime. No SaaS, ele cuida de quase tudo.

## Responsabilidade compartilhada
O provedor responde pela segurança **da** nuvem, e o cliente pela segurança **na** nuvem. A linha muda com o modelo. **Dados, identidades e acessos** ficam sempre com o cliente, até no SaaS.

## Modelos de implantação
| Modelo | Uso |
| Pública | aberta ao público em geral, na estrutura do provedor |
| Privada | exclusiva de **uma** organização, no local ou em terceiros |
| Comunitária | exclusiva de um **grupo** com interesses comuns |
| Híbrida | **duas ou mais** nuvens distintas, ligadas de modo que dados e aplicações possam migrar |

> Pegadinha FGV: nuvem privada pode ficar no prédio de um terceiro. O que a define é o uso exclusivo, não o local.

## Termos próximos
- **Multicloud**: uso de mais de um provedor, mesmo sem ligação entre eles.
- **Cloud bursting**: a carga normal fica na privada e o pico transborda para a pública.
- **Escalabilidade** é a capacidade de crescer. **Elasticidade** é ajustar para mais e para menos, com rapidez, conforme a demanda.
- **FaaS**: o cliente entrega só funções, e o provedor cuida da execução.
`,
          fonte: { nome: 'NIST SP 800-145', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
          lacunas: [
            ['No [[IaaS]], o cliente administra o sistema operacional; no [[PaaS]], ele cuida só da aplicação e dos dados; no [[SaaS]], ele usa o software pronto.', ['FaaS', 'NIST', 'VPN']],
            ['A [[elasticidade rápida]] permite que os recursos cresçam e encolham conforme a demanda, enquanto o [[serviço medido]] monitora e informa o uso.', ['agrupamento de recursos', 'autosserviço sob demanda', 'amplo acesso pela rede']],
            ['A nuvem [[comunitária]] é exclusiva de um grupo com interesses comuns, e a nuvem [[privada]] é exclusiva de uma organização.', ['pública', 'híbrida', 'multicloud']],
            ['A nuvem [[híbrida]] liga duas ou mais nuvens distintas de modo que dados e aplicações possam migrar entre elas.', ['pública', 'privada', 'comunitária', 'elástica']],
            ['Na responsabilidade compartilhada, os [[dados]] e os acessos ficam sempre com o [[cliente]], até no modelo de software pronto.', ['hipervisores', 'provedor', 'auditor', 'servidores físicos']],
            ['O [[autosserviço sob demanda]] permite ao cliente provisionar recursos sozinho, sem falar com o provedor.', ['serviço medido', 'agrupamento de recursos', 'amplo acesso pela rede', 'contrato de adesão']],
          ],
        }),
        licao({
          titulo: 'Terraform: providers, módulos e state', rotulo: 'Terraform', incidencia: 'média', edital: ['DV9'],
          dicas: ['O que o Terraform sabe está anotado em um arquivo.', 'Pense em dois analistas aplicando ao mesmo tempo.'],
          resumo: `
**Infraestrutura como código** (IaC) descreve servidores, redes e serviços em arquivos versionados. O Terraform é **declarativo**: você escreve o resultado na linguagem HCL e ele calcula as ações.

## Peças
- **Provider**: plugin que conversa com a API de um serviço, como uma nuvem ou o Kubernetes.
- **Resource**: algo que o Terraform cria e gerencia.
- **Data source**: consulta algo que já existe, sem gerenciar.
- **Módulo**: conjunto reutilizável de recursos, com \`variable\` de entrada e \`output\` de saída.

\`\`\`hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

resource "aws_s3_bucket" "pecas" {
  bucket = "tjpb-pecas"
}
\`\`\`

A restrição \`~> 6.2\` aceita 6.2 ou maior, mas menor que 7.0. Já \`~> 6.2.0\` aceita só versões 6.2.x.

## Ciclo de comandos
| Comando | Função |
| \`terraform init\` | baixa providers e módulos e prepara o backend |
| \`terraform validate\` | confere a sintaxe e a coerência |
| \`terraform plan\` | mostra o que mudaria, sem mudar |
| \`terraform apply\` | executa as mudanças |
| \`terraform destroy\` | remove o que é gerenciado |
| \`terraform import\` | passa a gerenciar algo já existente |

No plano, \`+\` cria, \`~\` altera, \`-\` remove e \`-/+\` recria.

## State
O arquivo \`terraform.tfstate\` liga o código aos recursos reais. Ele pode conter **senhas em texto claro**, mesmo com variáveis marcadas como \`sensitive\`, que só somem da tela.

- Em equipe, use um **backend remoto**, com cifragem e acesso restrito.
- O **lock** impede duas execuções simultâneas de alterar o mesmo state.
- Não guarde o state no Git. Já o arquivo \`.terraform.lock.hcl\` deve ir para o Git: ele fixa as versões dos providers.

## Drift
É o desvio entre o recurso real e o que foi declarado, em geral por mudança manual. O \`plan\` consulta o ambiente e propõe voltar ao código.

> Pegadinha FGV: o plan não altera a infraestrutura. Quem altera é o apply.

Nota: em 2023 a licença do Terraform passou de código aberto para a BUSL. A comunidade criou o **OpenTofu**, ligado à Linux Foundation, com linguagem e comandos muito parecidos.
`,
          fonte: { nome: 'Documentação do Terraform', url: 'https://developer.hashicorp.com/terraform/docs' },
          lacunas: [
            ['terraform [[init]]    # baixa providers e prepara o backend\nterraform [[plan]]    # mostra o que mudaria\nterraform [[apply]]   # executa as mudanças', ['destroy', 'import', 'validate'], { codigo: true }],
            ['O [[provider]] é o plugin que conversa com a API de um serviço, e o [[módulo]] é um conjunto reutilizável de recursos.', ['backend', 'state', 'output', 'lock'], { titulo: 'Peças do Terraform' }],
            ['O [[lock]] impede que duas execuções simultâneas alterem o mesmo state.', ['provider', 'output', 'plan', 'drift']],
            ['O desvio entre o recurso real e o código declarado se chama [[drift]].', ['backend', 'rollback', 'lock', 'import']],
            ['O state pode guardar senhas em [[texto claro]], por isso deve ficar em um backend [[remoto]], com acesso restrito.', ['hash', 'base64', 'público', 'efêmero']],
            ['resource "aws_s3_bucket" "pecas" { bucket = "tjpb" }   # cria e gerencia\n[[data]] "aws_vpc" "rede" { default = true }           # só consulta o que existe\n[[variable]] "regiao" { type = string }               # entrada do módulo', ['output', 'provider', 'module', 'import'], { codigo: true }],
          ],
        }),
        missao({
          titulo: 'Nuvem e Terraform', rotulo: 'Nuvem e IaC na prática', nivel: 'Médio', dicas: ['Trace a linha entre o que é do provedor e o que é do cliente.', 'No Terraform, pense em três coisas: código, state e mundo real.'],
          questoes: [
            {
              licoes: [10],
              enunciado: 'No fim do semestre, o sistema de inscrições de um órgão dobra o número de servidores virtuais em minutos. Passado o pico, os servidores excedentes são desligados automaticamente.',
              comando: 'A característica essencial da nuvem, segundo o NIST, que melhor descreve esse comportamento é',
              alternativas: ['serviço medido.', 'elasticidade rápida.', 'amplo acesso pela rede.', 'agrupamento de recursos.', 'autosserviço sob demanda.'],
              certa: 'B',
              porque: 'A elasticidade rápida é a capacidade de aumentar e reduzir recursos conforme a demanda. O autosserviço trata de o cliente provisionar sem contato com o provedor. O serviço medido trata do controle do consumo. O agrupamento trata do compartilhamento da estrutura entre clientes.',
            },
            {
              licoes: [10],
              enunciado: 'O TJPB contratou máquinas virtuais em nuvem pública, no modelo IaaS, para hospedar um sistema próprio. Uma vulnerabilidade foi divulgada no sistema operacional instalado nessas máquinas.',
              comando: 'Pelo modelo de responsabilidade compartilhada, a aplicação da correção no sistema operacional cabe',
              alternativas: ['ao TJPB, pois no IaaS o cliente administra o sistema operacional.', 'ao provedor, pois ele é dono dos servidores físicos.', 'ao provedor, pois no IaaS o cliente cuida só dos dados.', 'ao fabricante do hipervisor, que controla as máquinas virtuais.', 'ao provedor, desde que o contrato seja de nuvem pública.'],
              certa: 'A',
              porque: 'No IaaS, o provedor cuida das instalações, do hardware e da virtualização. O sistema operacional da máquina virtual, o runtime, a aplicação e os dados ficam com o cliente. O provedor só cuidaria desse sistema em modelos como PaaS e SaaS. A nuvem ser pública não muda essa divisão.',
            },
            {
              licoes: [10],
              enunciado: 'A equipe da analista Vera desenvolve uma aplicação própria em Java. Ela quer entregar só o código e os dados, sem administrar sistema operacional, servidor de aplicação ou atualizações do runtime.',
              comando: 'O modelo de serviço em nuvem mais adequado é',
              alternativas: ['IaaS.', 'SaaS.', 'nuvem privada.', 'PaaS.', 'nuvem comunitária.'],
              certa: 'D',
              porque: 'O PaaS entrega a plataforma pronta, e o cliente cuida da aplicação e dos dados. No IaaS, Vera teria de manter o sistema operacional e o runtime. No SaaS, usaria um software do provedor, não o seu. Privada e comunitária são modelos de implantação, não de serviço.',
            },
            {
              licoes: [10],
              enunciado: 'Vários tribunais decidem usar uma mesma infraestrutura de nuvem, reservada apenas a eles, porque compartilham requisitos de segurança e de conformidade. A estrutura é operada por uma empresa contratada, em um centro de dados externo.',
              comando: 'Segundo o NIST, o modelo de implantação é a nuvem',
              alternativas: ['pública, porque é operada por uma empresa.', 'privada, porque o acesso é restrito.', 'comunitária, porque atende a um grupo com interesses comuns.', 'híbrida, porque reúne mais de uma organização.', 'pública, porque fica fora dos tribunais.'],
              certa: 'C',
              porque: 'A nuvem comunitária é de uso exclusivo de um grupo de organizações com preocupações em comum. Ela pode ser operada por terceiros e ficar fora das instalações. A privada serve a uma só organização. A híbrida combina nuvens distintas, e não organizações distintas. A pública é aberta ao público em geral.',
            },
            {
              licoes: [11],
              enunciado: 'Um servidor virtual foi criado pelo Terraform com o tipo “pequeno”. Depois, o operador Gil mudou o tipo para “grande” direto no console da nuvem, sem alterar o código.',
              comando: 'Ao executar terraform plan com o código original, a analista Nair verá que o Terraform',
              alternativas: [
                'altera na hora o tipo do servidor para “pequeno”.',
                'atualiza o código HCL para o tipo “grande”.',
                'não encontra diferença, pois só compara o código com o state.',
                'encerra com erro, porque o recurso foi alterado fora dele.',
                'propõe mudar o tipo para “pequeno”, sem aplicar a mudança.',
              ],
              certa: 'E',
              porque: 'Antes de planejar, o Terraform consulta o recurso real, percebe o desvio (drift) e propõe voltar ao que o código declara. O plan apenas mostra; a mudança depende do apply. O Terraform não reescreve o código HCL. Alteração manual não gera erro, e sim uma diferença no plano.',
            },
            {
              licoes: [11],
              enunciado: 'Dois analistas mantêm a mesma infraestrutura com Terraform, cada um com uma cópia do terraform.tfstate no próprio computador. Mudanças de um passaram a ser desfeitas pelo outro.',
              comando: 'A medida que resolve o problema é',
              alternativas: [
                'usar um backend remoto com bloqueio de state.',
                'apagar o state antes de cada execução.',
                'executar terraform validate antes de cada apply.',
                'guardar o arquivo .terraform.lock.hcl em cada computador.',
                'declarar os recursos como data source.',
              ],
              certa: 'A',
              porque: 'O backend remoto dá à equipe um único state, e o bloqueio impede execuções simultâneas. Apagar o state faria o Terraform esquecer os recursos existentes. O validate só confere o código. O arquivo .terraform.lock.hcl fixa versões de providers e não trava o state. O data source só consulta.',
            },
            {
              licoes: [11],
              enunciado: 'Um projeto Terraform declara a restrição de versão a seguir para um provider.',
              codigo: 'version = "~> 5.4"',
              comando: 'A versão do provider que satisfaz essa restrição é a',
              alternativas: ['5.3.9', '4.54.0', '6.0.0', '6.4.0', '5.9.1'],
              certa: 'E',
              porque: 'O operador ~> permite que só o último componente escrito aumente. Em ~> 5.4, valem as versões a partir da 5.4 e menores que a 6.0, como a 5.9.1. A 5.3.9 é anterior ao mínimo. As versões 6.x mudam o número principal. Para aceitar só 5.4.x, a restrição seria ~> 5.4.0.',
            },
            {
              licoes: [11],
              enunciado: ['Sobre o Terraform, avalie as afirmativas a seguir.', 'I. O comando terraform init baixa os providers e prepara o backend.', 'II. Marcar uma variável como sensitive impede que o valor dela seja gravado no state.', 'III. Um módulo pode receber valores por variáveis de entrada e devolver valores por outputs.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e III, apenas.', 'III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'B',
              porque: 'A marcação sensitive só oculta o valor na saída dos comandos. Ele continua no state, em texto claro, e por isso o state precisa de proteção. O init prepara o diretório de trabalho com providers, módulos e backend. As entradas e saídas são a forma normal de reutilizar módulos.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Observabilidade', tituloCurto: 'Observabilidade',
      fases: [
        licao({
          titulo: 'Métricas: Zabbix, Prometheus e Grafana', rotulo: 'Métricas e alertas', incidencia: 'média', edital: ['DV10'],
          dicas: ['Descubra quem procura quem para coletar.', 'O número pode cair? Isso decide o tipo da métrica.'],
          resumo: `
A observabilidade se apoia em três sinais: **métricas** (números no tempo), **logs** (registros de eventos) e **traces** (caminho de uma requisição).

## Ferramentas
| Ferramenta | Papel |
| Zabbix | monitoração completa: coleta, alerta e telas, com foco em infraestrutura |
| Prometheus | coleta e guarda séries temporais; consulta com PromQL |
| Alertmanager | agrupa, silencia e envia os alertas do Prometheus |
| Grafana | painéis sobre várias fontes de dados |

**Zabbix**: um **host** tem **itens** (dados coletados). A **trigger** é a condição de problema. A **ação** notifica ou executa algo. O **template** reúne tudo para reuso. No agente **passivo**, o servidor pergunta. No **ativo**, o agente envia. O **proxy** coleta em redes remotas.

**Prometheus**: usa o modelo **pull**. Ele busca as métricas por HTTP, em geral em \`/metrics\`. Quem não expõe métricas usa um **exporter**. Tarefas curtas, que acabam antes da coleta, enviam ao **Pushgateway**. As regras de alerta são avaliadas no Prometheus; o Alertmanager cuida do envio.

## Tipos de métrica
| Tipo | Comportamento | Exemplo |
| Counter | só sobe ou volta a zero no reinício | total de requisições |
| Gauge | sobe e desce | memória em uso |
| Histogram | conta observações por faixas (buckets) | duração das requisições |
| Summary | calcula quantis no próprio cliente | duração por quantil |

## PromQL básico
\`\`\`promql
rate(http_requests_total{status="500"}[5m])
sum by (job) (rate(http_requests_total[5m]))
\`\`\`

O \`rate\` dá a média **por segundo** no intervalo. Use com counter, não com gauge. As chaves filtram por label.

## SLI, SLO e SLA
- **SLI**: o que se mede. Ex.: 99,95% de respostas com sucesso.
- **SLO**: a meta interna. Ex.: 99,9% no mês.
- **SLA**: o acordo com o cliente, com consequência se descumprido.
- **Orçamento de erro**: 100% menos o SLO. Um SLO de 99,9% em 30 dias permite cerca de 43 minutos de falha.

> Pegadinha FGV: o Grafana mostra os dados, mas quem coleta e guarda as métricas é o Prometheus ou o Zabbix.
`,
          fonte: { nome: 'Documentação do Prometheus', url: 'https://prometheus.io/docs/introduction/overview/' },
          lacunas: [
            ['O Prometheus usa o modelo [[pull]]: busca as métricas por HTTP. Tarefas curtas, que acabam antes da coleta, enviam os dados ao [[Pushgateway]].', ['push', 'Alertmanager', 'exporter', 'Grafana']],
            ['O tipo [[counter]] só sobe ou volta a zero no reinício, e o tipo [[gauge]] pode subir e descer.', ['histogram', 'summary', 'label'], { titulo: 'Tipos de métrica' }],
            ['O [[SLI]] é o que se mede, o [[SLO]] é a meta interna e o [[SLA]] é o acordo com o cliente.', ['KPI', 'MTTR', 'APM']],
            ['O [[Alertmanager]] agrupa, silencia e envia os alertas gerados pelas regras do Prometheus.', ['Pushgateway', 'exporter', 'Kibana', 'template']],
            ['# média por segundo de erros nos últimos 5 minutos\n[[rate]](http_requests_total{status="500"}[5m])\n\n# total por job\n[[sum]] by (job) (rate(http_requests_total[5m]))', ['max', 'min', 'increase', 'avg'], { codigo: true }],
            ['No Zabbix, o [[item]] é o dado coletado de um host, e a [[trigger]] é a condição que indica um problema.', ['template', 'proxy', 'painel']],
          ],
        }),
        licao({
          titulo: 'Logs centralizados e tracing distribuído', rotulo: 'Logs, tracing e APM', incidencia: 'média', edital: ['DV11', 'DV12'],
          dicas: ['Siga o dado: quem coleta, quem trata, quem guarda, quem mostra.', 'Uma requisição, vários serviços, um só identificador.'],
          resumo: `
Em sistemas distribuídos, cada serviço gera os próprios registros. Centralizar permite buscar tudo em um só lugar.

## ELK Stack
| Peça | Papel |
| Beats (como o Filebeat) | agente leve que lê e envia os logs |
| Logstash | recebe, transforma e encaminha |
| Elasticsearch | indexa, guarda e busca |
| Kibana | consultas e painéis |

O Logstash tem três etapas: \`input\`, \`filter\` e \`output\`. No filter, o **grok** extrai campos de texto livre. O Elasticsearch usa **índice invertido**: de cada termo, sabe em quais documentos ele aparece. Por isso a busca textual é rápida.

O **OpenSearch** nasceu em 2021 de uma derivação do Elasticsearch e do Kibana, após a mudança de licença deles. O equivalente ao Kibana é o **OpenSearch Dashboards**.

Boas práticas: log estruturado em JSON, nível adequado, prazo de retenção e **nada de senha, token ou dado pessoal desnecessário**.

## Tracing distribuído
- **Trace**: o caminho completo de uma requisição.
- **Span**: uma etapa desse caminho, com início, duração e atributos. Todo span, menos o raiz, tem um **pai**.
- **Propagação de contexto**: o identificador do trace segue de um serviço ao outro, em geral no cabeçalho \`traceparent\`, padrão do W3C.
- **Amostragem**: guarda só parte dos traces, para reduzir custo.

O tempo **próprio** de um span é a duração dele menos a dos filhos que rodaram em sequência. É assim que se acha o gargalo.

## OpenTelemetry e Jaeger
O **OpenTelemetry** é um padrão aberto para **gerar, coletar e exportar** traces, métricas e logs. Tem APIs, SDKs e o **Collector**, com receivers, processors e exporters. O protocolo é o **OTLP**. Ele **não guarda nem exibe** os dados.

O **Jaeger** recebe, guarda e mostra os traces.

## APM
O monitoramento de desempenho de aplicações junta tempo de resposta, taxa de erros, vazão, dependências e traces, até o nível da transação e da consulta ao banco. Difere da monitoração de infraestrutura, que olha CPU, memória e disco.

> Pegadinha FGV: o log diz o que ocorreu em um ponto. O trace diz por onde a requisição passou e onde demorou.
`,
          fonte: { nome: 'Documentação do OpenTelemetry', url: 'https://opentelemetry.io/docs/' },
          lacunas: [
            ['No ELK, o [[Logstash]] recebe e transforma os logs, o [[Elasticsearch]] os indexa e busca, e o [[Kibana]] mostra os painéis.', ['Jaeger', 'Prometheus', 'Zabbix']],
            ['O [[trace]] é o caminho completo de uma requisição, e o [[span]] é cada etapa desse caminho.', ['log', 'label', 'índice', 'bucket']],
            ['input  { beats { port => 5044 } }\n[[filter]] { [[grok]] { match => { "message" => "%{IP:cliente}" } } }\n[[output]] { elasticsearch { hosts => ["es:9200"] } }', ['receiver', 'span', 'index', 'source'], { codigo: true }],
            ['O [[OpenTelemetry]] padroniza a geração e a exportação de telemetria, enquanto o [[Jaeger]] guarda e mostra os traces.', ['Logstash', 'Zabbix', 'Filebeat']],
            ['A busca textual rápida do Elasticsearch vem do índice [[invertido]], que liga cada termo aos documentos em que aparece.', ['clusterizado', 'bitmap', 'hash', 'primário']],
            ['O identificador do trace passa de um serviço ao outro pela [[propagação]] de contexto, em geral em um cabeçalho HTTP.', ['amostragem', 'indexação', 'retenção', 'agregação']],
          ],
        }),
        missao({
          titulo: 'Monitoração, logs e traces', rotulo: 'Observabilidade na prática', nivel: 'Médio', dicas: ['Pergunte que sinal responde à dúvida: métrica, log ou trace.', 'Faça a conta com calma e confira a unidade.'],
          questoes: [
            {
              licoes: [12],
              enunciado: 'A analista Pilar vai expor ao Prometheus a quantidade atual de mensagens paradas em uma fila. O valor aumenta quando chegam mensagens e diminui quando elas são consumidas.',
              comando: 'O tipo de métrica adequado é',
              alternativas: ['counter.', 'histogram.', 'summary.', 'gauge.', 'trigger.'],
              certa: 'D',
              porque: 'O gauge representa um valor que sobe e desce, como o tamanho de uma fila. O counter só cresce ou volta a zero no reinício, e serviria para o total de mensagens recebidas. O histogram e o summary tratam da distribuição de observações, como durações. Trigger é um conceito do Zabbix.',
            },
            {
              licoes: [12],
              enunciado: 'No Prometheus, o counter abaixo valia 1.200 há cinco minutos e vale 1.500 agora, com crescimento constante e sem reinício. O analista Igor executa a consulta a seguir.',
              codigo: 'rate(http_requests_total{status="500"}[5m])',
              comando: 'Desprezando efeitos de extrapolação, o resultado é aproximadamente',
              alternativas: ['1, que representa erros por segundo.', '300, que representa erros no período.', '60, que representa erros por minuto.', '1.500, que representa o total de erros.', '5, que representa a janela em minutos.'],
              certa: 'A',
              porque: 'O rate calcula a média por segundo na janela: 300 erros divididos por 300 segundos dão 1. O valor 300 seria o resultado aproximado da função increase. O valor 60 seria a taxa por minuto, que exigiria multiplicar por 60. O total de 1.500 é o valor bruto do counter.',
            },
            {
              licoes: [12],
              enunciado: 'O serviço de peticionamento tem SLO de disponibilidade de 99,9% em uma janela de 30 dias.',
              comando: 'O orçamento de erro, em tempo de indisponibilidade tolerado nessa janela, é de aproximadamente',
              alternativas: ['4 minutos.', '7 horas.', '43 minutos.', '14 minutos.', '72 minutos.'],
              certa: 'C',
              porque: 'O orçamento de erro é o complemento do SLO: 0,1%. A janela tem 30 × 24 × 60 = 43.200 minutos, e 0,1% disso são 43,2 minutos. Cerca de 7 horas corresponderiam a um SLO de 99%, e cerca de 4 minutos, a um de 99,99%.',
            },
            {
              licoes: [12],
              enunciado: ['Relacione as ferramentas às respectivas funções.', '1. Prometheus', '2. Alertmanager', '3. Grafana', '4. Pushgateway', '( ) Recebe métricas de tarefas curtas, que terminam antes da coleta.', '( ) Agrupa, silencia e encaminha notificações.', '( ) Coleta e armazena séries temporais por HTTP.', '( ) Monta painéis a partir de várias fontes de dados.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 4 – 3.', '4 – 3 – 1 – 2.', '2 – 4 – 1 – 3.', '4 – 1 – 2 – 3.', '4 – 2 – 1 – 3.'],
              certa: 'E',
              porque: 'O Pushgateway guarda as métricas de tarefas curtas até o Prometheus buscá-las. O Alertmanager cuida do envio dos alertas, e as regras são avaliadas no Prometheus. O Prometheus coleta por HTTP e guarda as séries. O Grafana só consulta as fontes e exibe os painéis.',
            },
            {
              licoes: [13],
              enunciado: 'Os logs de um sistema antigo do TJPB são linhas de texto livre, como “10.1.2.3 GET /guias 500 82ms”. A equipe usa a pilha ELK e quer transformar cada linha em campos separados (IP, método, rota, código e tempo) antes da indexação.',
              comando: 'O recurso adequado para essa extração é',
              alternativas: ['um painel do Kibana.', 'o filtro grok no Logstash.', 'uma réplica no Elasticsearch.', 'um span no Jaeger.', 'uma trigger no Kibana.'],
              certa: 'B',
              porque: 'O Logstash transforma os dados na etapa filter, e o grok extrai campos de texto por meio de padrões. O Kibana só consulta e exibe o que já foi indexado. A réplica trata de disponibilidade. O span pertence ao tracing, não ao tratamento de logs.',
            },
            {
              licoes: [13],
              enunciado: 'Uma consulta processual está lenta. O trace da requisição mostra os spans a seguir, em que cada serviço chama o seguinte e espera a resposta.',
              codigo: `span            pai          início   duração
gateway         (raiz)         0 ms    900 ms
api-processos   gateway       30 ms    850 ms
api-partes      api-processos 60 ms    790 ms
banco           api-partes   700 ms    120 ms`,
              comando: 'O componente que mais consumiu tempo próprio, isto é, sem contar a espera pelo serviço chamado, foi',
              alternativas: ['gateway.', 'api-processos.', 'banco.', 'api-partes.', 'gateway e banco, empatados.'],
              certa: 'D',
              porque: 'O tempo próprio é a duração do span menos a do filho. O gateway gastou 900 − 850 = 50 ms, a api-processos 850 − 790 = 60 ms, a api-partes 790 − 120 = 670 ms e o banco 120 ms. O gateway tem o span mais longo, mas quase tudo nele é espera.',
            },
            {
              licoes: [13],
              enunciado: ['Sobre tracing distribuído e OpenTelemetry, avalie as afirmativas a seguir.', 'I. A propagação de contexto leva o identificador do trace de um serviço a outro.', 'II. O OpenTelemetry substitui o Jaeger no armazenamento e na exibição dos traces.', 'III. A amostragem reduz o custo ao guardar só parte dos traces.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'O OpenTelemetry gera, coleta e exporta a telemetria, mas não guarda nem exibe os dados. Esse papel é de ferramentas como o Jaeger. A propagação de contexto permite unir os spans de vários serviços em um só trace. A amostragem descarta parte dos traces para conter volume e custo.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha
