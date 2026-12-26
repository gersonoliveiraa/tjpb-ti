import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'O branch relatorios tem doze commits, quase todos inacabados. Um deles, o e4f5a6b, corrige sozinho um erro de cálculo que afeta a produção. O desenvolvedor Davi está no branch main e quer trazer para ele somente essa correção.',
    comando: 'Davi deve executar o comando',
    alternativas: [
      'git merge relatorios',
      'git rebase relatorios',
      'git cherry-pick e4f5a6b',
      'git revert e4f5a6b',
      'git reset --hard e4f5a6b',
    ],
    certa: 'C',
    porque: 'O cherry-pick copia um commit escolhido para o branch atual, sem trazer os demais. O merge e o rebase trariam também o trabalho inacabado de relatorios. O revert cria um commit que anula outro, o contrário do que se quer. O reset moveria o main para aquele ponto da história, com tudo o que veio antes dele em relatorios.',
  },
  {
    nivel: 'Fácil', licoes: [4],
    enunciado: 'No GitLab, a variável TOKEN_ENVIO foi cadastrada no projeto como masked e protected. No branch main, que é protegido, o job funciona. No branch relatorio-novo, que não é protegido, o script acusa que a variável está vazia.',
    comando: 'A causa desse comportamento é que a variável',
    alternativas: [
      'protected só é entregue a pipelines de branches e tags protegidos.',
      'masked só é entregue a pipelines de branches e tags protegidos.',
      'protected só pode ser lida em jobs com acionamento manual.',
      'masked chega vazia ao script, pois seu valor só aparece no log do job.',
      'protected precisa ser passada de um job a outro por artifacts.',
    ],
    certa: 'A',
    porque: 'Uma variável protected só chega a branches e tags protegidos, e relatorio-novo não é um deles. A opção masked trata de outra coisa: oculta o valor no log, mas o script o recebe normalmente. O acionamento manual do job e o uso de artifacts não interferem na entrega da variável.',
  },
  {
    nivel: 'Fácil', licoes: [8],
    enunciado: [
      'Relacione os objetos do Kubernetes às necessidades de um tribunal.',
      '1. Deployment',
      '2. StatefulSet',
      '3. DaemonSet',
      '4. CronJob',
      '( ) Banco de dados em que cada réplica precisa de nome e disco próprios e estáveis.',
      '( ) Relatório de estatísticas gerado toda madrugada, em uma tarefa que termina.',
      '( ) Agente de coleta de logs que deve rodar em cada nó do cluster.',
      '( ) API de consulta sem estado, com quatro réplicas iguais.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['1 – 4 – 3 – 2.', '2 – 3 – 4 – 1.', '3 – 4 – 1 – 2.', '3 – 2 – 4 – 1.', '2 – 4 – 3 – 1.'],
    certa: 'E',
    porque: 'O StatefulSet dá identidade e armazenamento estáveis, o que o banco pede. O CronJob agenda tarefas que começam e terminam. O DaemonSet mantém um Pod por nó, ideal para coletores de log. O Deployment é o usual para aplicações sem estado, cujas réplicas podem ser trocadas entre si.',
  },
  {
    nivel: 'Fácil', licoes: [12],
    enunciado: [
      'No Zabbix, a analista Rosa monitora os servidores de um tribunal. Relacione cada elemento à situação correspondente.',
      '1. Item',
      '2. Trigger',
      '3. Ação',
      '4. Template',
      '( ) Condição “uso de disco acima de 90%”, que indica um problema.',
      '( ) Valor do uso de disco, coletado a cada minuto.',
      '( ) Conjunto reutilizável, aplicado de uma vez a trinta servidores.',
      '( ) Envio de e-mail ao plantonista quando o problema é detectado.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['1 – 2 – 4 – 3.', '2 – 1 – 4 – 3.', '2 – 1 – 3 – 4.', '3 – 1 – 4 – 2.', '4 – 2 – 1 – 3.'],
    certa: 'B',
    porque: 'A trigger é a condição de problema. O item é o dado coletado do host. O template reúne itens, triggers e outras definições para reuso em vários hosts. A ação notifica ou executa algo em resposta. A troca mais comum é entre item, que mede, e trigger, que avalia a medida.',
  },
  {
    nivel: 'Médio', licoes: [1],
    enunciado: 'O arquivo laudo.txt já era versionado. A analista Inês o alterou e executou, no branch atual, os comandos a seguir. Nenhum deles acusou erro.',
    codigo: `git add laudo.txt
git commit -m "ajusta laudo"
git reset HEAD~1`,
    comando: 'Ao final, é correto afirmar que',
    alternativas: [
      'o commit saiu do branch, e a alteração continua no índice.',
      'o commit saiu do branch, e a alteração foi perdida do arquivo.',
      'o commit continua no branch, seguido de outro que anula a alteração.',
      'o commit saiu do branch, e a alteração continua só no arquivo, fora do índice.',
      'o commit continua no branch, e o arquivo voltou à versão anterior.',
    ],
    certa: 'D',
    porque: 'Sem opção, o reset usa o modo --mixed: move o branch para o commit anterior, limpa o índice e mantém os arquivos. Com --soft, a alteração ficaria no índice. Com --hard, ela sumiria do arquivo. Criar um commit que anula outro é o papel do git revert.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'Uma equipe segue o Gitflow. O branch release/4.0 nasceu de develop e recebeu correções de última hora durante a homologação. A versão foi aprovada e será publicada hoje.',
    comando: 'Para encerrar o branch release/4.0 de acordo com o modelo, a equipe deve',
    alternativas: [
      'juntá-lo apenas a main, pois develop já contém a versão 4.0.',
      'juntá-lo a main, marcar a versão com uma tag e juntá-lo também a develop.',
      'juntá-lo apenas a develop, que depois é publicado em produção.',
      'criar a partir dele um branch hotfix, que será juntado a main.',
      'mantê-lo aberto e publicar a versão 4.0 direto dele, sem usar main.',
    ],
    certa: 'B',
    porque: 'No Gitflow, o branch de release volta para main, que guarda as versões de produção com tags, e para develop. Sem a volta a develop, as correções feitas na homologação não estariam na próxima versão. O hotfix nasce de main e serve para corrigir com urgência algo que já está em produção.',
  },
  {
    nivel: 'Médio', licoes: [3],
    enunciado: 'O pipeline de um sistema compila o código uma vez para homologação e outra para produção. Entre as duas compilações, uma biblioteca foi atualizada no repositório externo. A versão publicada falhou, embora a de homologação tivesse passado em todos os testes.',
    comando: 'A mudança no pipeline que ataca diretamente essa causa é',
    alternativas: [
      'trocar a entrega contínua por implantação contínua.',
      'mover os testes mais lentos para o início do pipeline.',
      'gravar as senhas de produção dentro do artefato.',
      'repetir a compilação em produção até que ela passe nos testes.',
      'gerar o artefato uma vez e promovê-lo entre os ambientes.',
    ],
    certa: 'E',
    porque: 'Se o artefato é gerado uma única vez, o que vai para produção é exatamente o que foi testado. O que muda entre os ambientes é a configuração, que fica fora dele. Retirar a aprovação manual ou mudar a ordem dos testes manteria a segunda compilação, que é a origem da falha. Senha dentro do artefato só criaria outro problema.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: [
      'Considere o job a seguir, de um arquivo .gitlab-ci.yml. Os jobs dos stages anteriores sempre terminam com sucesso.',
      'I. Em um pipeline criado pelo envio da tag v2.0, o job espera acionamento manual.',
      'II. Em um pipeline criado por push no branch main, o job roda sem acionamento manual.',
      'III. Em um pipeline criado por push no branch ajuste, o job espera acionamento manual.',
    ],
    codigo: `publicar:
  stage: deploy
  script: ./publicar.sh
  rules:
    - if: $CI_COMMIT_TAG
      when: manual
    - if: $CI_COMMIT_BRANCH == "main"`,
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
    certa: 'C',
    porque: 'As regras são lidas de cima para baixo, e vale a primeira que casar. No pipeline da tag, CI_COMMIT_TAG tem valor, então o job espera o clique. No push em main, só a segunda regra casa, e ela não pede acionamento manual. No branch ajuste, nenhuma regra casa, e o job nem entra no pipeline.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Um cluster é gerido pelo Argo CD, com sincronização automática e self-heal ligados. A equipe apagou do Git o manifesto de um serviço antigo, mas ele continua rodando no cluster dias depois.',
    comando: 'Para que o Argo CD remova do cluster o que deixou de existir no Git, a equipe deve',
    alternativas: [
      'ligar a opção prune na sincronização automática.',
      'desligar o self-heal, que protege os recursos existentes.',
      'recriar o manifesto no Git com zero réplicas.',
      'guardar no pipeline de CI a credencial do cluster.',
      'reverter o commit que apagou o manifesto do serviço.',
    ],
    certa: 'A',
    porque: 'O prune autoriza o Argo CD a remover do cluster os recursos que saíram do Git. O self-heal tem outra função: desfaz mudanças manuais feitas em recursos declarados. Reverter o commit traria o serviço de volta, e zero réplicas deixaria os objetos no cluster. Dar a credencial ao CI contraria o modelo pull.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'A imagem de um serviço já foi construída uma vez com o Dockerfile a seguir. Depois disso, só o arquivo app.py foi alterado, e a imagem será construída de novo na mesma máquina, com o cache intacto.',
    codigo: `FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
RUN python -m compileall .
CMD ["python", "app.py"]`,
    comando: 'Quanto às duas instruções RUN, na nova construção',
    alternativas: [
      'nenhuma é refeita, pois o texto das duas não mudou.',
      'só a do pip install é refeita, pois ela depende da rede.',
      'as duas são refeitas, pois o contexto da construção mudou.',
      'só a do compileall é refeita, pois vem depois da camada que mudou.',
      'as duas são refeitas, pois instruções RUN nunca são guardadas em cache.',
    ],
    certa: 'D',
    porque: 'A mudança em app.py atinge a instrução COPY . . e, com ela, todas as camadas seguintes. O compileall vem depois e é refeito. O pip install vem antes e depende só do requirements.txt, que não mudou, então sua camada é reaproveitada. O texto igual não basta: a camada também é refeita quando uma anterior muda.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: 'Com o arquivo compose.yaml a seguir, o contêiner api recebe “conexão recusada” ao acessar o banco, mesmo minutos depois de o PostgreSQL estar pronto. O arquivo banco.env está correto.',
    codigo: `services:
  api:
    image: tjpb/api:3.0
    environment:
      DB_URL: jdbc:postgresql://localhost:5432/guias
    depends_on: [banco]
  banco:
    image: postgres:17
    env_file: banco.env`,
    comando: 'A correção adequada é',
    alternativas: [
      'publicar a porta do banco com ports: ["5432:5432"].',
      'trocar localhost por banco no valor de DB_URL.',
      'usar depends_on com condition: service_healthy.',
      'associar um volume com nome à pasta de dados do banco.',
      'trocar a porta 5432 por 8080 no valor de DB_URL.',
    ],
    certa: 'B',
    porque: 'Dentro do contêiner api, localhost é o próprio contêiner, onde não há banco. Na rede criada pelo Compose, cada serviço é achado pelo nome. Publicar a porta expõe o banco no host, mas não muda o significado de localhost dentro da api. Esperar o banco ficar pronto também não resolve, pois a falha continua depois disso.',
  },
  {
    nivel: 'Médio', licoes: [10],
    enunciado: [
      'Sobre modelos de implantação em nuvem e termos relacionados, analise as afirmativas a seguir.',
      'I. Uma nuvem privada pode ser operada por uma empresa contratada, fora do prédio da organização que a usa.',
      'II. Usar dois provedores públicos, sem ligação entre eles, caracteriza multicloud.',
      'III. No cloud bursting, a carga normal fica na nuvem pública, e o pico é levado para a privada.',
    ],
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'II, apenas.', 'III, apenas.', 'I e II, apenas.', 'I, II e III.'],
    certa: 'D',
    porque: 'O que define a nuvem privada é o uso exclusivo por uma organização, e não o local ou quem opera. Multicloud é o uso de mais de um provedor, mesmo sem integração; a ligação entre nuvens distintas é própria da nuvem híbrida. A terceira afirmativa inverte o cloud bursting: a carga normal fica na privada, e o excesso vai para a pública.',
  },
  {
    nivel: 'Difícil', licoes: [9],
    enunciado: 'No nó no2 rodam dois Pods. O Pod api não tem tolerations. O Pod coletor tem a toleration correspondente ao taint a seguir, com o mesmo efeito e sem limite de tempo. O administrador executou o comando.',
    codigo: 'kubectl taint nodes no2 manutencao=sim:NoExecute',
    comando: 'Em consequência, no nó no2,',
    alternativas: [
      'o Pod api é expulso, e o Pod coletor continua rodando.',
      'os dois Pods continuam, e só novos Pods sem a toleration são recusados.',
      'os dois Pods são expulsos, pois o efeito vale para todo o nó.',
      'o Pod coletor é expulso, e o Pod api continua rodando.',
      'os dois Pods continuam, e o agendador passa a evitar o nó sem proibi-lo.',
    ],
    certa: 'A',
    porque: 'O efeito NoExecute barra novos Pods sem a toleration e também expulsa os que já rodam no nó sem ela. O Pod api está nessa situação, e o coletor tolera o taint. Manter os Pods atuais e recusar só os novos é o efeito NoSchedule. Evitar o nó sem proibir é o PreferNoSchedule.',
  },
  {
    nivel: 'Difícil', licoes: [9],
    enunciado: 'Uma aplicação leva até três minutos para iniciar, e o Kubernetes a reinicia sem parar antes disso. O contêiner tem só a sonda a seguir. Depois de iniciada, a aplicação deve continuar sendo reiniciada em cerca de 30 segundos se travar.',
    codigo: `livenessProbe:
  httpGet:
    path: /vivo
    port: 8080
  periodSeconds: 10
  failureThreshold: 3`,
    comando: 'A configuração que atende às duas necessidades é',
    alternativas: [
      'aumentar para 30 o failureThreshold da livenessProbe existente.',
      'trocar a livenessProbe por uma readinessProbe igual.',
      'acrescentar uma readinessProbe e manter a livenessProbe.',
      'remover a livenessProbe e aumentar o número de réplicas.',
      'acrescentar uma startupProbe que aceite o tempo de início.',
    ],
    certa: 'E',
    porque: 'A startupProbe segura as outras sondas até a aplicação iniciar; depois, a livenessProbe volta a detectar travamentos em cerca de 30 segundos. Aumentar o failureThreshold para 30 permitiria o início, mas a detecção passaria a levar uns cinco minutos. A readinessProbe só controla o tráfego: não impede os reinícios da livenessProbe nem reinicia o contêiner travado.',
  },
  {
    nivel: 'Difícil', licoes: [11],
    enunciado: 'A analista Tânia executou terraform plan e obteve a saída a seguir, aqui resumida. Nenhum outro comando foi executado depois.',
    codigo: `+   resource "aws_s3_bucket" "anexos"
~   resource "aws_instance" "web"
-/+ resource "aws_db_instance" "guias"

Plan: 2 to add, 1 to change, 1 to destroy.`,
    comando: 'Sobre essa saída, é correto afirmar que',
    alternativas: [
      'o bucket anexos já foi criado, e falta aplicar as demais mudanças.',
      'a instância web será destruída e criada de novo se o plano for aplicado.',
      'o banco guias será destruído e criado de novo se o plano for aplicado.',
      'o banco guias será alterado sem recriação, por isso conta como “change”.',
      'serão criados dois buckets, pois a última linha indica “2 to add”.',
    ],
    certa: 'C',
    porque: 'O símbolo -/+ indica recriação: o banco é removido e criado de novo, o que merece atenção por causa dos dados. Ele conta uma vez em “add” e uma vez em “destroy”, e por isso o total de inclusões é 2, com um só bucket. O símbolo ~ indica alteração da instância web sem recriá-la. O plan apenas mostra o que mudaria.',
  },
  {
    nivel: 'Difícil', licoes: [13],
    enunciado: 'Os serviços portal e guias são instrumentados com OpenTelemetry e enviam os dados ao Jaeger. Uma requisição entra pelo portal, que chama guias por HTTP. No Jaeger, porém, cada requisição aparece como dois traces separados, um de cada serviço, ambos completos e sem perda de spans.',
    comando: 'A causa mais provável é que',
    alternativas: [
      'a amostragem está descartando os spans do serviço guias.',
      'o contexto do trace não está sendo propagado na chamada HTTP.',
      'o Jaeger só consegue exibir traces de um serviço por vez.',
      'os logs dos dois serviços não estão no mesmo índice.',
      'o OpenTelemetry precisa ser configurado para guardar os traces.',
    ],
    certa: 'B',
    porque: 'O identificador do trace deve seguir de um serviço ao outro, em geral no cabeçalho traceparent. Se ele não chega, o serviço guias começa um trace novo, com outro identificador. A amostragem faria faltar traces ou spans, o que não ocorreu. O Jaeger mostra traces com vários serviços, e guardar dados não é papel do OpenTelemetry.',
  },
]

export default treino
