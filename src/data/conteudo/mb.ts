import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'mb',
  modulos: [
    {
      titulo: 'Ciclo de vida e dados no aparelho', tituloCurto: 'Ciclo e dados',
      fases: [
        licao({
          titulo: 'Ciclo de vida de apps Android e iOS', rotulo: 'Activity, processo e scenes', incidencia: 'média', edital: ['MB1'],
          dicas: ['Visível e com foco são coisas diferentes.', 'Quem o sistema encerra para liberar memória: a tela ou o processo?'],
          resumo: `
## Android: a Activity

| Callback | Momento |
| onCreate | criação: montar a tela, uma vez por instância |
| onStart | a tela fica **visível** |
| onResume | ganha o **foco** e recebe toques |
| onPause | perde o foco, mas **pode continuar visível** (janela múltipla, diálogo por cima) |
| onStop | deixa de ser visível |
| onDestroy | é finalizada ou recriada |

Voltando de onStop, o sistema chama \`onRestart\`, \`onStart\` e \`onResume\`.

**Quando A abre B em tela cheia**: A.onPause, B.onCreate, B.onStart, B.onResume e só então A.onStop.

- Libere no callback **par**: o que começou em onStart termina em onStop.
- O onPause é curto. Não grave em banco nem use a rede nele. O onStop é o lugar para esse encerramento.

## Rotação e morte do processo
- **Mudança de configuração** (girar a tela): a Activity é **destruída e recriada**. O \`ViewModel\` **sobrevive**; os campos da Activity se perdem.
- **Falta de memória**: o sistema encerra o **processo inteiro**, começando pelos menos importantes. O \`ViewModel\` se perde. O estado pequeno da tela volta pelo **estado salvo** (\`onSaveInstanceState\` ou \`rememberSaveable\`). Dado importante vai para banco.
- Toda Activity precisa constar no \`AndroidManifest.xml\`.

## iOS: estados

| Estado | Situação |
| Not running / unattached | não iniciado ou cena desconectada |
| Inactive | em primeiro plano, mas **sem receber eventos**; costuma ser passagem |
| Active | em primeiro plano, em uso |
| Background | fora da tela, ainda **executando** por pouco tempo |
| Suspended | na memória, **sem executar** código |

O app suspenso pode ser removido **sem aviso**. Por isso, salve ao sair do primeiro plano e não conte com \`applicationWillTerminate\`.

## Scenes
Desde o iOS 13, cada **cena** é uma instância da interface com ciclo próprio, tratada pelo \`UISceneDelegate\`. Os eventos do app inteiro, como o lançamento, continuam no \`UIApplicationDelegate\`. Em apps UIKit compilados com o SDK do iOS 27, o ciclo por cenas é obrigatório.

> Pegadinha FGV: dizer que onPause significa tela invisível. Invisível é onStop.
`,
          lacunas: [
            ['O callback [[onPause]] indica perda de foco com a tela talvez visível, e o [[onStop]] indica que ela deixou de ser visível.', ['onCreate', 'onStart', 'onDestroy']],
            ['Ao girar o aparelho, a Activity é recriada, mas o [[ViewModel]] sobrevive.', ['campo da tela', 'layout inflado', 'contexto da Activity']],
            ['Para liberar memória, o Android encerra o [[processo]] inteiro, e não uma tela isolada.', ['serviço', 'layout', 'thread principal']],
            ['No iOS, o app [[suspenso]] está na memória sem executar código; o app [[inativo]] está em primeiro plano, mas não recebe eventos.', ['ativo', 'conectado', 'finalizado']],
            ['Desde o iOS 13, cada [[cena]] é uma instância da interface com ciclo próprio.', ['extensão', 'fila', 'notificação']],
          ],
        }),
        licao({
          titulo: 'Bancos de dados locais no app', rotulo: 'SQLite, Room, Hive e Isar', incidencia: 'média', edital: ['MB2'],
          dicas: ['Os dados têm relação entre si ou são só chave e valor?', 'Mudou a tabela? Lembre dos aparelhos que já têm o app.'],
          resumo: `
| Opção | Tipo | Onde se usa |
| SQLite | relacional, em um **arquivo local**, sem servidor | Android e iOS |
| Room | camada de abstração **sobre o SQLite** | Android (hoje também multiplataforma) |
| Core Data / SwiftData | persistência de objetos da Apple | iOS |
| Hive | NoSQL **chave-valor**, em Dart, organizado em **boxes** | Flutter |
| Isar | NoSQL de **objetos**, com **índices** e consultas tipadas | Flutter |

## SQLite
Banco completo, com SQL e transações, dentro do processo do app. O arquivo fica na área privada e **não é cifrado** por padrão.

## Room: três peças

\`\`\`kotlin
@Entity
data class Processo(@PrimaryKey val id: Int, val classe: String)

@Dao
interface ProcessoDao {
  @Query("SELECT * FROM Processo WHERE classe = :c")
  suspend fun porClasse(c: String): List<Processo>
}

@Database(entities = [Processo::class], version = 1)
abstract class AppDb : RoomDatabase() {
  abstract fun processoDao(): ProcessoDao
}
\`\`\`

- \`@Entity\` é a **tabela**, \`@Dao\` reúne as **operações** e \`@Database\` é o **ponto de acesso**.
- O SQL do \`@Query\` é **verificado na compilação**. Erro em nome de coluna aparece antes de o app rodar.
- Consulta demorada fica **fora da thread principal**, com \`suspend\` ou \`Flow\`.

## Migração
Mudou a estrutura? **Aumente a versão** e forneça uma \`Migration\` com o \`ALTER TABLE\`. Sem isso, o app falha ao abrir o banco nos aparelhos já instalados. A **migração destrutiva** evita o erro, mas **apaga os dados**.

## Hive e Isar
- **Hive**: leve, rápido, bom para listas simples e cache. Não há JOIN. Objetos próprios pedem um **TypeAdapter**.
- **Isar**: indicado quando é preciso filtrar e ordenar por vários campos.
- Os pacotes originais perderam ritmo, e há versões mantidas pela comunidade. Verifique a manutenção antes de adotar.

> Pegadinha FGV: dizer que o Room substitui o SQLite. Ele usa o SQLite por baixo.
`,
          lacunas: [
            ['No Room, a anotação [[@Entity]] representa a tabela, a [[@Dao]] reúne as operações e a [[@Database]] marca o ponto de acesso.', ['@Query', '@Insert', '@PrimaryKey']],
            ['O Room é uma camada de abstração sobre o [[SQLite]].', ['Hive', 'Isar', 'Core Data']],
            ['O SQL escrito em @Query é verificado durante a [[compilação]].', ['instalação', 'rotação da tela', 'publicação na loja']],
            ['Ao mudar a estrutura do banco, aumenta-se a [[versão]] e fornece-se uma [[Migration]].', ['cota', 'permissão', 'Activity', 'Box']],
            ['No Flutter, o [[Hive]] guarda pares chave-valor em boxes, e o [[Isar]] guarda objetos com índices e consultas tipadas.', ['Room', 'Core Data', 'SwiftData']],
            ['A migração [[destrutiva]] evita a falha de abertura, mas apaga os dados do usuário.', ['incremental', 'assistida', 'automática']],
          ],
        }),
        missao({
          titulo: 'Ciclo de vida e banco local', rotulo: 'Ciclo de vida e Room', nivel: 'Fácil', dicas: ['Pergunte se a tela perdeu o foco, sumiu ou foi recriada.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'Em um app Android, a Activity A está em uso e abre a Activity B, do mesmo app, que ocupa a tela inteira.',
              comando: 'A ordem dos callbacks é',
              alternativas: [
                'A.onPause, A.onStop, B.onCreate, B.onStart, B.onResume.',
                'B.onCreate, B.onStart, A.onPause, A.onStop, B.onResume.',
                'A.onStop, A.onDestroy, B.onCreate, B.onStart, B.onResume.',
                'A.onPause, B.onCreate, B.onStart, B.onResume, A.onStop.',
                'B.onCreate, B.onStart, B.onResume, A.onPause, A.onStop.',
              ],
              certa: 'D',
              porque: 'A primeiro perde o foco (onPause). Em seguida B é criada, fica visível e ganha o foco. Só depois, com A já encoberta, o sistema chama A.onStop. O erro comum é supor que A para por completo antes de B nascer. Não há onDestroy, porque A continua na pilha.',
            },
            {
              licoes: [1],
              enunciado: 'No app de consulta processual, o resultado da pesquisa fica em um campo comum da Activity. Quando o usuário gira o aparelho, a lista some e a pesquisa precisa ser refeita.',
              comando: 'A correção mais adequada é',
              alternativas: [
                'refazer a chamada de rede dentro do onPause.',
                'guardar o resultado em um ViewModel.',
                'gravar o resultado em um campo criado no onStart.',
                'mover a pesquisa do onCreate para o onDestroy.',
                'declarar a Activity duas vezes no manifesto.',
              ],
              certa: 'B',
              porque: 'Girar o aparelho muda a configuração, e a Activity é destruída e recriada, o que apaga seus campos. O ViewModel é preservado e entregue à nova instância. Um campo criado em onStart se perde do mesmo jeito. O onPause deve ser curto e não serve para chamadas de rede.',
            },
            {
              licoes: [1],
              enunciado: 'Um app exibe vídeos de sessões de julgamento. Em modo de janela múltipla, o vídeo congela quando o usuário toca no outro app, embora continue visível. Hoje a reprodução é interrompida no onPause.',
              comando: 'Para manter o vídeo enquanto a tela estiver visível, a interrupção deve ir para',
              alternativas: ['onStop.', 'onCreate.', 'onResume.', 'onRestart.', 'onStart.'],
              certa: 'A',
              porque: 'Em janela múltipla, a Activity sem foco fica pausada, mas visível. O onStop só ocorre quando ela deixa de ser vista, e é ali que o vídeo deve parar. Os demais callbacks são de criação ou de retorno à tela, e o par natural do onStop é retomar a reprodução no onStart.',
            },
            {
              licoes: [2],
              enunciado: [
                'Relacione as anotações do Room às respectivas funções.',
                '1. @Entity',
                '2. @Dao',
                '3. @Database',
                '( ) Marca a interface com os métodos de consulta e de gravação.',
                '( ) Marca a classe que serve de acesso ao banco e informa sua versão.',
                '( ) Marca a classe que corresponde a uma tabela.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '1 – 3 – 2.', '2 – 1 – 3.', '3 – 2 – 1.', '2 – 3 – 1.'],
              certa: 'E',
              porque: 'O @Dao (2) reúne as operações de acesso a dados. O @Database (3) marca a classe abstrata que lista as entidades, informa a versão e entrega os DAOs. O @Entity (1) corresponde à tabela, e cada objeto representa uma linha.',
            },
            {
              licoes: [2],
              enunciado: 'A versão 2 de um app acrescentou a coluna prioridade a uma entidade do Room. Em aparelhos novos tudo funciona. Nos que já tinham o app, ele fecha ao abrir o banco. Os dados desses usuários não podem ser perdidos.',
              comando: 'A equipe deve',
              alternativas: [
                'trocar a anotação @Entity por @Dao na classe alterada.',
                'ativar a migração destrutiva para recriar as tabelas.',
                'aumentar a versão do banco e fornecer uma Migration.',
                'executar a consulta que falha na thread principal.',
                'marcar a coluna nova como chave primária da tabela.',
              ],
              certa: 'C',
              porque: 'O Room compara a estrutura esperada com a do arquivo existente. A versão maior e a Migration com ALTER TABLE levam o banco antigo ao novo formato sem perda. A migração destrutiva também abriria o app, mas apagaria os dados, o que o enunciado proíbe.',
            },
            {
              licoes: [2],
              enunciado: 'A equipe de um app Flutter precisa guardar um cache pequeno de objetos, acessados sempre pela chave. Não quer SQL e busca uma solução NoSQL leve, escrita em Dart, que organize os dados em boxes.',
              comando: 'A opção que corresponde a essa descrição é o',
              alternativas: ['Room.', 'Hive.', 'SQLite.', 'Core Data.', 'SwiftData.'],
              certa: 'B',
              porque: 'O Hive é um banco chave-valor em Dart, com os dados organizados em boxes. O SQLite é relacional e usa SQL, e o Room é uma camada sobre ele no Android. Core Data e SwiftData são tecnologias da Apple para apps nativos.',
            },
            {
              licoes: [1],
              enunciado: [
                'Avalie se as afirmativas a seguir, sobre o ciclo de vida de apps iOS, são verdadeiras (V) ou falsas (F).',
                '( ) Um app suspenso permanece na memória, mas não executa código.',
                '( ) No estado inativo, o app está em primeiro plano sem receber eventos de toque.',
                '( ) Antes de remover da memória um app suspenso, o sistema sempre chama applicationWillTerminate.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – V – V.', 'V – F – F.', 'F – V – F.'],
              certa: 'A',
              porque: 'As duas primeiras descrevem os estados suspenso e inativo. A terceira é falsa: o app suspenso pode ser retirado da memória sem aviso, porque não executa código. Por isso os dados devem ser salvos ao sair do primeiro plano ou ao entrar em segundo plano.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Preferências e segurança no app', tituloCurto: 'Segurança',
      fases: [
        licao({
          titulo: 'Preferências e credenciais no aparelho', rotulo: 'DataStore, Keystore e Keychain', incidencia: 'média', edital: ['MB3', 'MB4'],
          dicas: ['Tema escuro e token de sessão não moram no mesmo lugar.', 'Um guarda chaves de cifra; o outro guarda pequenos segredos prontos.'],
          resumo: `
## Preferências: dado simples e não sigiloso

| Plataforma | Recurso | Observação |
| Android | SharedPreferences | chave-valor em **arquivo XML** na área privada, **sem cifra** |
| Android | DataStore | sucessor recomendado: leitura por **Flow**, gravação **assíncrona** e transacional |
| iOS | UserDefaults (NSUserDefaults em Objective-C) | chave-valor em arquivo **plist**, **sem cifra** própria |

- No SharedPreferences, \`commit()\` grava na hora e devolve sucesso ou falha. O \`apply()\` muda a memória e grava em disco **depois**, sem devolver resultado.
- **Preferences DataStore** usa chaves, sem esquema. **Proto DataStore** guarda objeto **tipado**, com esquema definido.
- DataStore é para conjuntos pequenos. Com relações ou atualização parcial, use Room.

Servem para tema, idioma e filtros. **Nunca** para senha ou token.

## Android Keystore
Guarda **chaves criptográficas**, e não textos. O material da chave **não entra no processo do app** e pode ficar preso ao hardware seguro (TEE ou StrongBox). Quem invade o app talvez consiga **usar** a chave, mas não **extrair**. Dá para exigir biometria ou bloqueio de tela a cada uso.

Para proteger um token: gere uma chave AES no Keystore, **cifre o token** com ela e grave só o texto cifrado.

## EncryptedSharedPreferences
A biblioteca \`security-crypto\` cifrava chaves e valores do SharedPreferences. Em **2025** o Google marcou **todas** as suas APIs como **obsoletas** (deprecated), em favor do uso direto do Android Keystore. Código antigo ainda a usa, mas ela não é a escolha para projeto novo.

## iOS Keychain
Banco cifrado do sistema para **pequenos segredos**: senhas, tokens, chaves e certificados. O atributo \`kSecAttrAccessible\` define quando o item pode ser lido:

- \`WhenUnlocked\`: só com o aparelho desbloqueado.
- \`AfterFirstUnlock\`: depois do primeiro desbloqueio após ligar. Serve para tarefas em segundo plano.
- Final \`ThisDeviceOnly\`: o item **não migra** para outro aparelho.

O item do Keychain pode **continuar lá** depois de desinstalar o app. O UserDefaults é apagado junto.

> Pegadinha FGV: achar que a área privada do app basta para o token. Em aparelho com root ou jailbreak, o arquivo é lido em texto claro.
`,
          lacunas: [
            ['O [[Android Keystore]] protege chaves criptográficas, e o [[Keychain]] do iOS guarda pequenos segredos cifrados.', ['UserDefaults', 'DataStore', 'SharedPreferences']],
            ['O DataStore expõe a leitura por [[Flow]] e grava de forma [[assíncrona]].', ['XML', 'plist', 'síncrona', 'manual']],
            ['No SharedPreferences, o [[apply()]] grava em disco depois e não devolve resultado; o [[commit()]] grava na hora e informa sucesso ou falha.', ['edit()', 'clear()', 'sync()']],
            ['Tema e idioma cabem no [[UserDefaults]]; o token de acesso deve ir para o [[Keychain]].', ['Info.plist', 'console de log', 'código-fonte'], { titulo: 'Onde guardar no iOS' }],
            ['As APIs do EncryptedSharedPreferences estão [[obsoletas]]; a orientação é usar diretamente o Android [[Keystore]].', ['recomendadas', 'obrigatórias', 'Manifest', 'Studio']],
            ['No Keychain, o sufixo [[ThisDeviceOnly]] impede que o item migre para outro aparelho.', ['WhenUnlocked', 'AfterFirstUnlock', 'Synchronizable']],
          ],
        }),
        licao({
          titulo: 'TLS, pinning e proteção do app', rotulo: 'Pinning, R8 e OWASP Mobile', incidencia: 'média', edital: ['MB5'],
          dicas: ['O que muda quando o certificado é renovado?', 'Dificultar a leitura do código não é o mesmo que esconder um segredo.'],
          resumo: `
## Dados em trânsito
O **TLS** dá sigilo, integridade e autenticação do servidor. O app confia nas autoridades certificadoras (CA) do sistema e confere o **nome do host**. Aceitar qualquer certificado, com um TrustManager vazio, abre a porta para interceptação.

- Android: para apps que miram o **Android 9** ou mais recente, HTTP sem TLS é **bloqueado por padrão**. As exceções vão no Network Security Config.
- iOS: o **App Transport Security** (ATS) exige HTTPS por padrão.

## Pinning
O app só aceita servidores cuja cadeia contenha um valor **fixado** nele. Protege até de CA comprometida ou instalada no aparelho.

| O que fixar | Na renovação do certificado |
| Certificado | o valor muda **sempre**: o app antigo para |
| Chave pública (SPKI) | continua válido se o **par de chaves** for mantido |

\`\`\`xml
<pin-set expiration="2027-06-30">
  <pin digest="SHA-256">pinDaChaveAtual=</pin>
  <pin digest="SHA-256">pinDaChaveReserva=</pin>
</pin-set>
\`\`\`

Tenha sempre um **pin reserva**. Sem planejar a troca, só uma atualização do app devolve o acesso. Por esse risco, a documentação do Android hoje **não recomenda** o pinning em geral. Se for adotado, pede reservas e validade.

## Dados em repouso
Cifre o que for sensível com chave do Keystore ou item do Keychain. Não grave segredo em log, cache ou backup.

## Contra engenharia reversa
- **R8** (sucessor do ProGuard no Android): remove código sem uso, otimiza e **ofusca** nomes. Regras \`-keep\` preservam classes usadas por **reflexão**.
- Ofuscar **dificulta**, mas não impede. Chave de API no código continua recuperável: segredo fica no **servidor**.
- **Detecção de root ou jailbreak** e de adulteração: ajuda, mas pode ser contornada. A decisão de segurança cabe ao back-end.

## OWASP Mobile Top 10 (2024)

| Item | Risco |
| M1 | uso indevido de credenciais |
| M2 | cadeia de suprimentos |
| M3 | autenticação e autorização inseguras |
| M4 | validação insuficiente de entrada e saída |
| M5 | comunicação insegura |
| M6 | controles de privacidade |
| M7 | proteção insuficiente do binário |
| M8 | configuração incorreta |
| M9 | armazenamento inseguro |
| M10 | criptografia insuficiente |

> Pegadinha FGV: dizer que pinning substitui o TLS. Ele é uma verificação a mais dentro do TLS.
`,
          lacunas: [
            ['Fixar a [[chave pública]] sobrevive à renovação com o mesmo par de chaves; fixar o [[certificado]] inteiro, não.', ['endereço IP', 'nome do host', 'token de sessão']],
            ['Quem adota pinning deve incluir ao menos um pin de [[reserva]] para a troca de chaves.', ['sessão', 'depuração', 'terceiros']],
            ['No Android, o [[R8]] remove código sem uso, otimiza e ofusca nomes.', ['Gradle Wrapper', 'Keystore', 'Logcat']],
            ['A ofuscação dificulta a engenharia reversa, mas o segredo deve ficar no [[servidor]].', ['código nativo', 'arquivo de recursos', 'manifesto']],
            ['No iOS, o [[App Transport Security]] exige HTTPS por padrão.', ['UserDefaults', 'Keychain', 'App Store Connect']],
            ['No OWASP Mobile Top 10 de 2024, M5 é comunicação [[insegura]] e M10 é [[criptografia]] insuficiente.', ['anônima', 'assíncrona', 'usabilidade', 'documentação']],
          ],
        }),
        missao({
          titulo: 'Preferências e segurança', rotulo: 'Segredos, pinning e R8', nivel: 'Médio', dicas: ['Separe onde fica a chave de onde fica o dado cifrado.', 'Pergunte o que ainda funciona depois que o servidor trocar o certificado.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'Uma auditoria no app Android do TJPB achou o token de renovação em texto claro no SharedPreferences. O app é um projeto novo, sem dependência de bibliotecas obsoletas, e o token precisa continuar no aparelho.',
              comando: 'A equipe deve',
              alternativas: [
                'mover o token para um DataStore, que cifra os dados por padrão.',
                'trocar apply() por commit(), que grava o token de forma protegida.',
                'cifrar o token com chave do Android Keystore e gravar o texto cifrado.',
                'adotar EncryptedSharedPreferences, indicado hoje para projetos novos.',
                'codificar o token em Base64 antes de gravar no SharedPreferences.',
              ],
              certa: 'C',
              porque: 'A chave gerada no Android Keystore não sai para o processo do app, e só o texto cifrado fica em disco. O DataStore não cifra por padrão. O commit() muda o momento da gravação, e não o sigilo. As APIs do EncryptedSharedPreferences estão obsoletas desde 2025. Base64 é codificação, que qualquer um desfaz.',
            },
            {
              licoes: [3],
              enunciado: 'Em um app iOS, a credencial só pode ser lida com o aparelho desbloqueado. Ela também não pode ir para um novo aparelho quando o usuário restaurar o backup.',
              comando: 'Ao gravar o item no Keychain, deve-se usar o atributo',
              alternativas: [
                'kSecAttrAccessibleAfterFirstUnlock.',
                'kSecAttrAccessibleWhenUnlocked.',
                'kSecAttrAccessibleAlways.',
                'kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly.',
                'kSecAttrAccessibleWhenUnlockedThisDeviceOnly.',
              ],
              certa: 'E',
              porque: 'O trecho WhenUnlocked limita a leitura ao aparelho desbloqueado, e ThisDeviceOnly impede a migração. As opções com AfterFirstUnlock permitem leitura com a tela bloqueada, depois do primeiro desbloqueio. O WhenUnlocked sem o sufixo aceita migração. O Always permitiria leitura a qualquer momento e é obsoleto.',
            },
            {
              licoes: [3],
              enunciado: 'O desenvolvedor Otávio vai trocar SharedPreferences por Jetpack DataStore para guardar tema, idioma e tamanho da fonte.',
              comando: 'Sobre o DataStore, é correto afirmar que ele',
              alternativas: [
                'expõe os dados por Flow e grava de forma assíncrona e transacional.',
                'cifra os valores com chave gerada pelo Android Keystore.',
                'é indicado para grandes conjuntos com integridade referencial.',
                'exige esquema tipado mesmo na versão Preferences.',
                'deve ter várias instâncias abertas para o mesmo arquivo.',
              ],
              certa: 'A',
              porque: 'O DataStore usa corrotinas e Flow, com atualização transacional. Não há cifra por padrão. Para dados grandes ou com relações, a indicação é o Room. O esquema tipado é do Proto DataStore, enquanto o Preferences usa chaves. Duas instâncias para o mesmo arquivo, no mesmo processo, causam erro.',
            },
            {
              licoes: [4],
              enunciado: 'Um app fixa o hash do certificado do servidor. O certificado é renovado todo ano, com o mesmo par de chaves, e a cada renovação o app para até que o usuário o atualize. A equipe quer manter o pinning e deixar de sofrer com as renovações.',
              comando: 'A solução indicada é',
              alternativas: [
                'fixar o endereço IP do servidor no lugar do certificado.',
                'aceitar qualquer certificado nos dias próximos à renovação.',
                'fixar também o número de série do certificado atual.',
                'fixar a chave pública e incluir o pin de uma chave reserva.',
                'desativar a verificação do nome do host durante a conexão.',
              ],
              certa: 'D',
              porque: 'O hash do certificado muda a cada renovação, mas o da chave pública continua igual enquanto o par de chaves for mantido. O pin reserva cobre uma futura troca de chaves. O número de série também muda. Aceitar qualquer certificado ou deixar de verificar o host elimina a proteção do TLS.',
            },
            {
              licoes: [4],
              enunciado: [
                'Sobre a proteção de apps Android contra engenharia reversa, considere as afirmativas a seguir.',
                'I. O R8 remove código não utilizado e troca nomes de classes e métodos por nomes curtos.',
                'II. Com a ofuscação ativa, uma chave de API gravada no código não pode mais ser recuperada.',
                'III. Classes acessadas por reflexão podem exigir regras que preservem seus nomes.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e III, apenas.', 'II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'B',
              porque: 'I e III estão corretas: o R8 reduz, otimiza e ofusca, e as regras -keep evitam que ele quebre código que busca classes pelo nome. A II é falsa. A ofuscação renomeia símbolos, mas a chave continua no pacote ou na memória e pode ser extraída. Segredos ficam no servidor.',
            },
            {
              licoes: [4],
              enunciado: 'Durante os testes, um desenvolvedor criou um TrustManager que aceita qualquer certificado e o deixou na versão publicada. Em redes Wi-Fi públicas, um atacante passou a interceptar o tráfego do app.',
              comando: 'No OWASP Mobile Top 10 de 2024, a falha explorada se enquadra diretamente em',
              alternativas: [
                'M2, cadeia de suprimentos inadequada.',
                'M4, validação insuficiente de entrada e saída.',
                'M6, controles de privacidade inadequados.',
                'M5, comunicação insegura.',
                'M9, armazenamento inseguro de dados.',
              ],
              certa: 'D',
              porque: 'Aceitar qualquer certificado anula a autenticação do servidor no TLS e permite interceptar os dados em trânsito, o que é comunicação insegura (M5). O M9 trata de dados em repouso. O M4 se refere a dados recebidos e exibidos sem validação, como na injeção. O M2 trata de componentes e do processo de construção.',
            },
            {
              licoes: [3],
              enunciado: 'Um app Android gera uma chave AES no provedor AndroidKeyStore, em aparelho com hardware seguro, e a utiliza para cifrar dados. Um atacante consegue executar código dentro do processo do app.',
              comando: 'Nesse cenário, é correto afirmar que o atacante',
              alternativas: [
                'pode ler a chave na memória do processo e copiá-la para outro aparelho.',
                'pode ler a chave no arquivo XML do SharedPreferences do app.',
                'não pode usar a chave, pois ela só funciona com o app fechado.',
                'pode exportar a chave com o método getEncoded() da API.',
                'pode chegar a usar a chave, mas não extrair o material dela.',
              ],
              certa: 'E',
              porque: 'O material da chave nunca entra no processo do app: as operações ocorrem fora dele. Quem controla o processo talvez consiga pedir cifragens, mas não leva a chave embora. Para chaves desse provedor, getEncoded() não devolve o material. Exigir biometria a cada uso reduz o risco de uso indevido.',
            },
            {
              licoes: [4],
              enunciado: 'Um app Android que mira a API 34 passou a chamar http://intranet.exemplo.jus.br/api. A chamada falha com erro que informa que o tráfego em texto claro não é permitido. O servidor já aceita HTTPS com certificado de CA pública.',
              comando: 'A solução adequada é',
              alternativas: [
                'pedir ao usuário a permissão de rede em tempo de execução.',
                'liberar texto claro para todos os domínios no manifesto.',
                'usar a URL com https, sem mudar a configuração de rede.',
                'instalar a CA do servidor no aparelho de cada usuário.',
                'executar a chamada na thread principal da Activity.',
              ],
              certa: 'C',
              porque: 'Desde o Android 9, apps que miram essa versão ou posterior têm o HTTP sem TLS bloqueado por padrão. Como o servidor já oferece HTTPS com CA pública, basta usar esse endereço. Liberar texto claro resolveria o erro, mas exporia os dados. A permissão de internet é concedida na instalação e não é a causa.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Rede e notificações', tituloCurto: 'Rede e push',
      fases: [
        licao({
          titulo: 'Consumo de APIs REST e JSON no app', rotulo: 'Retrofit, Codable e jsonDecode', incidencia: 'média', edital: ['MB6'],
          dicas: ['Caminho e parâmetro de consulta entram em lugares diferentes da URL.', 'O nome da chave no JSON bate com o nome da propriedade?'],
          resumo: `
**Serializar** é transformar objeto em texto (JSON). **Desserializar** é o caminho de volta.

## Regras gerais
- Rede **fora da thread principal**. No Android, uma chamada nela lança \`NetworkOnMainThreadException\`.
- Confira o **código de status** antes de ler o corpo.
- Trate falta de conexão, tempo limite e JSON inesperado.
- Renove o token ao receber \`401\` e repita só chamada idempotente.

## Android: Retrofit

\`\`\`kotlin
interface ProcessoApi {
  @GET("processos/{id}")
  suspend fun buscar(
    @Path("id") id: Int,
    @Query("campos") campos: String
  ): Processo

  @POST("peticoes")
  suspend fun enviar(@Body p: Peticao): Recibo
}
\`\`\`

- \`@Path\` troca o trecho entre chaves; \`@Query\` vira \`?chave=valor\`; \`@Body\` serializa o objeto no corpo.
- Um **conversor** (Gson, Moshi, kotlinx.serialization) faz o JSON. O OkHttp cuida da conexão, e os **interceptors** podem incluir o cabeçalho \`Authorization\`.
- Com base \`https://api.exemplo/v1/\`, a chamada buscar(7, "classe") vira \`https://api.exemplo/v1/processos/7?campos=classe\`.

## iOS: Codable

\`\`\`swift
struct Processo: Codable {
  let numero: String
  let dataAutuacao: String
  enum CodingKeys: String, CodingKey {
    case numero
    case dataAutuacao = "data_autuacao"
  }
}
let p = try JSONDecoder().decode(Processo.self, from: dados)
\`\`\`

O nome da propriedade precisa bater com a chave do JSON. Se não bate, use \`CodingKeys\` ou a estratégia \`.convertFromSnakeCase\`. Propriedade não opcional **sem chave** no JSON gera **erro** na decodificação; se for opcional, fica \`nil\`.

## Flutter: dart:convert

\`\`\`dart
final json = jsonDecode(corpo) as Map<String, dynamic>;
final p = Processo.fromJson(json);   // construtor escrito por você
\`\`\`

- \`jsonDecode\` devolve \`dynamic\`: **Map** para objeto e **List** para vetor. Ele **não cria** a sua classe.
- \`jsonEncode\` faz o inverso e usa o método \`toJson()\` do objeto.

> Pegadinha FGV: supor que jsonDecode já entrega um objeto da classe Processo. Ele entrega mapas e listas.
`,
          lacunas: [
            ['No Retrofit, [[@Path]] preenche o trecho entre chaves da URL, e [[@Query]] acrescenta parâmetros depois da interrogação.', ['@Body', '@Header', '@Field']],
            ['Transformar um objeto em texto JSON é [[serializar]].', ['desserializar', 'compilar', 'compactar']],
            ['Em Swift, o enum [[CodingKeys]] liga a propriedade a uma chave de nome diferente no JSON.', ['JSONDecoder', 'URLSession', 'UserDefaults']],
            ['Em Dart, jsonDecode devolve um [[Map]] para objeto JSON e uma [[List]] para vetor.', ['Future', 'Widget', 'Stream']],
            ['No Android, a chamada de rede deve ficar fora da [[thread principal]].', ['corrotina', 'camada de dados', 'classe Repository']],
            ['No Codable, a chave ausente no JSON gera erro se a propriedade for [[não opcional]] e vira [[nil]] se for opcional.', ['calculada', 'estática', 'zero', 'texto vazio']],
          ],
        }),
        licao({
          titulo: 'Notificações push com FCM', rotulo: 'FCM, tópicos e APNs', incidencia: 'média', edital: ['MB7'],
          dicas: ['O app está em primeiro ou em segundo plano?', 'Separe quem envia, quem repassa e quem exibe.'],
          resumo: `
O **Firebase Cloud Messaging (FCM)** entrega mensagens a apps Android, iOS e web.

## Caminho da mensagem
1. O app se registra e recebe um **token** daquela instalação.
2. O app envia o token ao **seu servidor**.
3. O servidor chama a API do FCM (HTTP v1, com credencial de conta de serviço).
4. O FCM entrega ao aparelho. No **iOS**, repassa ao **APNs**, o serviço de push da Apple. Por isso o projeto precisa de uma chave ou certificado do APNs.

## Destinos
- **Token**: uma instalação do app.
- **Tópico**: todos os que **assinaram** um assunto. O servidor envia uma só mensagem.
- **Condição**: combinação lógica de tópicos.

## O token muda
Reinstalar o app, limpar os dados ou ficar muito tempo sem uso pode gerar outro token. O app recebe o novo em \`onNewToken\` e avisa o servidor. Se o envio devolve \`UNREGISTERED\`, apague o token antigo. O Firebase está migrando do token para o **ID de instalação (FID)**, e os dois convivem.

## Notificação ou dados (Android)

| Situação do app | Só notification | Só data | As duas |
| Primeiro plano | onMessageReceived | onMessageReceived | onMessageReceived |
| Segundo plano | **bandeja do sistema** | onMessageReceived | bandeja; os dados chegam **quando o usuário toca** |

- **notification**: título e texto. Em segundo plano, o SDK exibe sozinho.
- **data**: pares chave-valor definidos por você. **O app** decide o que fazer.
- Cada mensagem leva até **4096 bytes**. Mande um identificador e busque o resto na API. Não envie dado sigiloso.

## Permissão
- **Android 13** (API 33) em diante: \`POST_NOTIFICATIONS\` é permissão de **tempo de execução**. Em instalação nova, as notificações vêm **desligadas** até o usuário aceitar.
- Desde o Android 8 (API 26), toda notificação precisa de um **canal** nos apps que miram essa versão ou posterior.
- **iOS**: alertas, sons e números no ícone exigem autorização do usuário.

A entrega **não é garantida** nem imediata. Economia de bateria, falta de rede e baixa prioridade atrasam. O app deve buscar os dados na API ao abrir.

> Pegadinha FGV: esperar que onMessageReceived rode com o app em segundo plano e mensagem só com notification. Quem trata é a bandeja do sistema.
`,
          lacunas: [
            ['Com o app em segundo plano, a mensagem do tipo [[notification]] vai para a bandeja do sistema, e a do tipo [[data]] é entregue ao código do app.', ['topic', 'token', 'channel']],
            ['O [[token]] identifica uma instalação do app; o [[tópico]] alcança todos os que assinaram um assunto.', ['canal', 'certificado', 'pacote']],
            ['Para chegar ao iPhone, o FCM repassa a mensagem ao [[APNs]].', ['Keychain', 'Google Play', 'TestFlight'], { titulo: 'Push no iOS' }],
            ['A partir do Android [[13]], notificar exige a permissão [[POST_NOTIFICATIONS]], pedida em tempo de execução.', ['8', '6', 'INTERNET', 'WAKE_LOCK']],
            ['O envio que devolve [[UNREGISTERED]] indica destino inválido, que deve ser apagado do servidor.', ['ACCEPTED', 'CREATED', 'DELIVERED']],
          ],
        }),
        missao({
          titulo: 'APIs e notificações push', rotulo: 'JSON, Retrofit e FCM em casos', nivel: 'Difícil', dicas: ['Monte a URL peça por peça.', 'Antes de escolher, anote o estado do app e o tipo da mensagem.'],
          questoes: [
            {
              licoes: [5],
              enunciado: 'Considere o código Kotlin a seguir, com Retrofit. A URL base é https://api.exemplo.jus.br/v1/.',
              codigo: 'interface ProcessoApi {\n  @GET("processos/{id}/movimentos")\n  suspend fun movimentos(\n    @Path("id") processo: Int,\n    @Query("pagina") p: Int\n  ): List<Movimento>\n}\n\n// chamada:\napi.movimentos(15, 2)',
              comando: 'A URL requisitada será',
              alternativas: [
                'https://api.exemplo.jus.br/v1/processos/2/movimentos?pagina=15',
                'https://api.exemplo.jus.br/v1/processos/15/movimentos?pagina=2',
                'https://api.exemplo.jus.br/v1/processos/15/movimentos?p=2',
                'https://api.exemplo.jus.br/v1/processos/15/movimentos/2',
                'https://api.exemplo.jus.br/v1/processos/movimentos?id=15&pagina=2',
              ],
              certa: 'B',
              porque: 'O @Path troca {id} por 15 no caminho. O @Query acrescenta ?pagina=2, com o nome escrito na anotação, e não o nome p do parâmetro Kotlin. Colocar o 2 no caminho confundiria @Query com @Path. O id não vira parâmetro de consulta, porque foi declarado no caminho.',
            },
            {
              licoes: [5],
              enunciado: 'A API devolve o JSON abaixo, e o app iOS tenta decodificá-lo com a estrutura indicada.',
              codigo: '// JSON recebido\n{ "numero": "0801", "data_autuacao": "2026-03-10" }\n\n// Swift\nstruct Processo: Codable {\n  let numero: String\n  let dataAutuacao: String\n}\nlet p = try JSONDecoder().decode(Processo.self, from: dados)',
              comando: 'Sobre essa decodificação, é correto afirmar que ela',
              alternativas: [
                'funciona, e dataAutuacao recebe uma cadeia vazia.',
                'funciona, pois o JSONDecoder converte os nomes por padrão.',
                'falha, pois Codable só aceita estruturas com propriedades var.',
                'falha, e pode ser corrigida com CodingKeys que indique data_autuacao.',
                'falha, pois uma data em JSON não pode ser lida como String.',
              ],
              certa: 'D',
              porque: 'O decodificador procura a chave dataAutuacao, não encontra e lança erro, porque a propriedade não é opcional. O CodingKeys liga a propriedade à chave data_autuacao. A estratégia convertFromSnakeCase também resolveria, mas precisa ser ativada. Propriedades let funcionam, e a data chega como texto comum.',
            },
            {
              licoes: [5],
              enunciado: 'Considere o código Dart a seguir.',
              codigo: 'import \'dart:convert\';\n\nvoid main() {\n  final corpo = \'{"itens":[{"n":4},{"n":6},{"n":9}]}\';\n  final json = jsonDecode(corpo) as Map<String, dynamic>;\n  final notas = (json[\'itens\'] as List)\n      .map((e) => e[\'n\'] as int)\n      .where((n) => n > 5)\n      .toList();\n  print(\'${notas.length} ${notas.last}\');\n}',
              comando: 'A saída impressa será',
              alternativas: ['3 9', '2 6', '2 9', '3 4', '2 15'],
              certa: 'C',
              porque: 'O jsonDecode devolve um mapa, e a chave itens traz uma lista de mapas. O map extrai 4, 6 e 9, e o where mantém os maiores que 5: 6 e 9. A lista final tem 2 elementos e o último é 9. O valor 15 seria a soma, que o código não calcula.',
            },
            {
              licoes: [6],
              enunciado: 'O servidor envia pelo FCM uma mensagem que contém apenas o bloco notification, com título e texto. No momento da entrega, o app Android está em segundo plano, com permissão de notificação concedida. O app usa a forma clássica do SDK, com onMessageReceived.',
              comando: 'Nesse caso,',
              alternativas: [
                'o SDK exibe o aviso na bandeja, sem chamar onMessageReceived.',
                'o SDK chama onMessageReceived, e o app deve montar o aviso.',
                'o SDK chama onNewToken, com o título e o texto da mensagem.',
                'a mensagem é descartada, pois faltou o bloco data.',
                'a mensagem espera o app abrir e então chama onMessageReceived.',
              ],
              certa: 'A',
              porque: 'Com o app em segundo plano, a mensagem só com notification é exibida pelo próprio SDK na bandeja do sistema. O onMessageReceived seria chamado se o app estivesse em primeiro plano ou se a mensagem tivesse apenas data. O onNewToken trata de troca de token, e não de mensagens.',
            },
            {
              licoes: [6],
              enunciado: 'Um advogado reinstalou o app e deixou de receber avisos de intimação. No servidor, o envio para o token salvo devolve o erro UNREGISTERED. O usuário aceitou as notificações no aparelho.',
              comando: 'O tratamento correto é',
              alternativas: [
                'reenviar a mesma mensagem ao token salvo até que o erro cesse.',
                'trocar o bloco notification por data nas mensagens ao token salvo.',
                'renovar a credencial da conta de serviço usada pelo servidor.',
                'aumentar o tempo de vida das mensagens enviadas ao token salvo.',
                'apagar o token salvo e cadastrar o que o app obteve após reinstalar.',
              ],
              certa: 'E',
              porque: 'A reinstalação gera outro token, e o antigo deixa de ser válido. O servidor deve removê-lo e guardar o novo, que o app envia ao se registrar. Repetir o envio, mudar o tipo da mensagem ou o tempo de vida não recupera um destino que não existe mais. Problema de credencial afetaria todos os usuários.',
            },
            {
              licoes: [6],
              enunciado: 'Um app Android que mira a API 34 foi instalado pela primeira vez em um aparelho com Android 14. O canal de notificação existe e o token está correto, mas nenhum aviso aparece. Em um aparelho com Android 11, o mesmo app funciona.',
              comando: 'Para resolver, o app deve',
              alternativas: [
                'declarar a permissão INTERNET e pedi-la em tempo de execução.',
                'declarar POST_NOTIFICATIONS, que passa a valer sem pedido ao usuário.',
                'declarar POST_NOTIFICATIONS e pedi-la ao usuário em tempo de execução.',
                'enviar as mensagens por tópico, que dispensa a permissão.',
                'remover o canal de notificação, que é incompatível com o Android 14.',
              ],
              certa: 'C',
              porque: 'A partir do Android 13, as notificações vêm desligadas em instalação nova até o usuário conceder POST_NOTIFICATIONS. Declarar no manifesto não basta, porque a permissão é de tempo de execução. O envio por tópico muda o destino, e não a permissão. O canal é obrigatório desde o Android 8.',
            },
            {
              licoes: [6],
              enunciado: 'O tribunal quer avisar sobre suspensão de prazos a todos os usuários que marcaram interesse nesse assunto, em Android e iOS. O número de interessados passa de cem mil e muda a todo momento. O servidor não deve manter a lista de aparelhos por assunto.',
              comando: 'No FCM, a forma mais adequada é',
              alternativas: [
                'inscrever as instalações em um tópico e enviar uma mensagem a ele.',
                'gravar os tokens em uma tabela por assunto e enviar um a um.',
                'criar um canal de notificação por assunto e enviar ao canal.',
                'usar um mesmo token para todas as instalações interessadas.',
                'criar um projeto do Firebase para cada assunto de interesse.',
              ],
              certa: 'A',
              porque: 'No envio por tópico, cada instalação assina o assunto e o FCM cuida da distribuição, sem que o servidor guarde a lista. A tabela de tokens por assunto é justamente o que o enunciado evita. O canal do Android organiza a exibição no aparelho e não é destino de envio. O token é próprio de cada instalação.',
            },
            {
              licoes: [6],
              enunciado: 'Uma equipe vai usar o FCM para enviar notificações ao app iOS do tribunal.',
              comando: 'Sobre essa integração, é correto afirmar que',
              alternativas: [
                'o FCM entrega direto ao iPhone e dispensa o serviço de push da Apple.',
                'o usuário do iPhone recebe alertas sem precisar autorizar o app.',
                'o servidor deve enviar a mensagem ao FCM e outra igual ao APNs.',
                'o FCM repassa a mensagem ao APNs, com a chave cadastrada no projeto.',
                'a mensagem precisa levar todo o conteúdo, pois o app não pode usar a API.',
              ],
              certa: 'D',
              porque: 'No iOS, o caminho até o aparelho passa pelo APNs. O FCM faz esse repasse e, para isso, o projeto precisa de uma chave ou certificado do APNs. O servidor envia uma só vez, ao FCM. Os alertas dependem de autorização do usuário. Como o limite é de 4096 bytes, o usual é mandar um identificador e buscar o resto na API.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha
