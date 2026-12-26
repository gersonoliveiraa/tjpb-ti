import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'O usuário de um app Android apertou o botão de início e abriu outro app em tela cheia. Minutos depois, voltou ao primeiro app. A Activity dele estava parada (onStop já havia sido chamado), mas não tinha sido destruída.',
    comando: 'Nessa volta, a ordem dos callbacks é',
    alternativas: [
      'onCreate, onStart e onResume.',
      'onStart, onRestart e onResume.',
      'onRestart, onStart e onResume.',
      'onRestart, onCreate e onResume.',
      'onResume, apenas.',
    ],
    certa: 'C',
    porque: 'Uma Activity parada e não destruída volta por onRestart, depois onStart, quando fica visível, e onResume, quando ganha o foco. O onCreate só roda quando a instância é criada, o que não ocorreu. O onResume sozinho aparece quando a tela só tinha perdido o foco, sem deixar de ser visível.',
  },
  {
    nivel: 'Fácil', licoes: [2],
    enunciado: 'Um app Flutter precisa guardar milhares de objetos no aparelho, filtrá-los e ordená-los por vários campos. A equipe quer uma opção NoSQL de objetos, com índices e consultas tipadas, sem escrever SQL.',
    comando: 'Entre as opções a seguir, a que corresponde a essa descrição é o',
    alternativas: ['Hive.', 'Room.', 'SQLite.', 'Core Data.', 'Isar.'],
    certa: 'E',
    porque: 'O Isar é um banco NoSQL de objetos para Flutter, com índices e consultas tipadas, indicado quando é preciso filtrar e ordenar por vários campos. O Hive também é NoSQL para Flutter, mas trabalha com pares de chave e valor. Room e SQLite são relacionais e usam SQL. O Core Data é da Apple.',
  },
  {
    nivel: 'Fácil', licoes: [5],
    enunciado: 'Um app Android usa Retrofit com OkHttp e tem dezoito chamadas à API. Todas precisam enviar o cabeçalho Authorization com o token atual. A equipe não quer repetir esse código em cada método da interface.',
    comando: 'A solução mais adequada é',
    alternativas: [
      'criar um interceptor no OkHttp que inclua o cabeçalho.',
      'usar @Path em cada método para enviar o token.',
      'trocar o conversor de JSON por outro que envie o token.',
      'usar @Query para que o token vá no endereço.',
      'incluir o token em um objeto enviado com @Body.',
    ],
    certa: 'A',
    porque: 'O interceptor do OkHttp atua sobre todas as requisições, então o cabeçalho é incluído em um só lugar. @Path e @Query montam o endereço, onde o token ficaria exposto em registros, e ainda exigiriam mudar cada método. @Body preenche o corpo, e não o cabeçalho. O conversor só trata a passagem entre objeto e JSON.',
  },
  {
    nivel: 'Médio', licoes: [1],
    enunciado: 'Em um app Android, o texto que o usuário digita em um campo de busca fica no ViewModel. Ao girar o aparelho, o texto continua lá. Porém, se o app fica em segundo plano e o sistema encerra o processo por falta de memória, o campo volta vazio.',
    comando: 'Para recuperar também nesse caso esse pequeno estado da tela, a equipe deve',
    alternativas: [
      'mover o texto para um campo comum da Activity.',
      'usar o estado salvo, como rememberSaveable ou onSaveInstanceState.',
      'criar um segundo ViewModel, dedicado apenas ao texto da busca.',
      'gravar o texto no onDestroy, sempre chamado antes do encerramento.',
      'declarar a Activity no arquivo AndroidManifest.xml.',
    ],
    certa: 'B',
    porque: 'O ViewModel sobrevive à rotação, mas se perde quando o processo é encerrado. O estado salvo é guardado fora do processo e devolvido na recriação da tela, o que serve bem a dados pequenos. Um campo da Activity se perde até na rotação. O onDestroy pode não ser chamado quando o sistema encerra o processo. A declaração no manifesto é exigida para a tela abrir.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'No código a seguir, a desenvolvedora Alba errou o nome de uma coluna na consulta: escreveu “clase” no lugar de “classe”. O resto do projeto está correto.',
    codigo: `@Entity
data class Processo(
  @PrimaryKey val id: Int,
  val classe: String
)

@Dao
interface ProcessoDao {
  @Query("SELECT * FROM Processo WHERE clase = :c")
  suspend fun porClasse(c: String): List<Processo>
}`,
    comando: 'Com o Room configurado da forma usual, é correto afirmar que',
    alternativas: [
      'a consulta devolve uma lista vazia, sem indicar erro.',
      'o app só falha quando porClasse é chamado no aparelho.',
      'o Room cria a coluna clase na tabela ao abrir o banco.',
      'o erro é apontado na compilação, antes de o app rodar.',
      'o app só falha ao migrar o banco para a próxima versão.',
    ],
    certa: 'D',
    porque: 'O Room confere o SQL de @Query contra as entidades durante a compilação, e a coluna inexistente impede a geração do código. Falhar só na hora da chamada é o que aconteceria usando o SQLite diretamente, com o SQL em um texto comum. O Room não cria colunas a partir de consultas, e o caso não envolve migração.',
  },
  {
    nivel: 'Médio', licoes: [3],
    enunciado: 'Em um app Android legado, uma rotina que roda fora da thread principal grava uma preferência e, em seguida, precisa saber se a gravação em disco deu certo.',
    codigo: `prefs.edit()
  .putString("idioma", "pt-BR")
  .apply()`,
    comando: 'Mantido o SharedPreferences, a equipe deve',
    alternativas: [
      'manter apply(), que devolve verdadeiro quando o disco confirma.',
      'chamar apply() duas vezes, pois a segunda confirma a primeira.',
      'trocar apply() por commit(), que devolve o resultado da gravação.',
      'ler o valor de volta com getString(), que sempre consulta o disco.',
      'trocar putString() por um método que grave o texto já cifrado.',
    ],
    certa: 'C',
    porque: 'O commit() grava na hora e devolve sucesso ou falha. Como a rotina já roda fora da thread principal, a espera não trava a tela. O apply() muda a memória, grava depois e não devolve resultado. Ler o valor logo em seguida não prova nada sobre o disco, porque a leitura já enxerga a mudança feita em memória.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'Um app Android usa um serviço pago de mapas. A chave secreta do serviço está no código, ofuscado pelo R8. Um pesquisador extraiu a chave do arquivo do app e a usou em seu próprio programa.',
    comando: 'A medida que resolve a causa do problema é',
    alternativas: [
      'gravar a chave no código em base64, para dificultar a leitura.',
      'ativar o pinning na comunicação com o serviço de mapas.',
      'copiar a chave do código para o Android Keystore ao abrir o app.',
      'impedir que o app seja aberto em aparelhos com root.',
      'manter a chave só no servidor do órgão, que chama o serviço.',
    ],
    certa: 'E',
    porque: 'O que está dentro do app pode ser extraído, com ou sem ofuscação. A chave precisa ficar no servidor, que faz a chamada em nome do app. Base64 é só codificação. Copiar a chave para o Keystore não ajuda, porque ela continua no arquivo distribuído. Pinning protege o tráfego, e a detecção de root não impede que alguém analise o arquivo em um computador.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'O desenvolvedor Nilo escreveu, em Dart, o código a seguir. A classe Processo está correta.',
    codigo: `class Processo {
  final String numero;
  Processo.fromJson(Map<String, dynamic> j)
      : numero = j['numero'] as String;
}

void main() {
  final corpo = '{"numero":"0801"}';
  final p = jsonDecode(corpo) as Processo;
  print(p.numero);
}`,
    comando: 'Considerando que dart:convert foi importado, é correto afirmar que o programa',
    alternativas: [
      'falha na conversão, pois jsonDecode devolve um Map, e não um Processo.',
      'imprime 0801, pois jsonDecode chama o construtor fromJson da classe.',
      'imprime null, pois o campo numero não é preenchido por jsonDecode.',
      'falha na leitura do JSON, pois o número está escrito entre aspas.',
      'imprime {numero: 0801}, pois o objeto é convertido em texto.',
    ],
    certa: 'A',
    porque: 'Para um objeto JSON, jsonDecode devolve um Map, e o as Processo falha durante a execução. O jsonDecode não conhece a classe nem chama seu construtor. A correção é passar o mapa a Processo.fromJson, um código escrito pelo desenvolvedor. O valor entre aspas é um texto JSON válido, compatível com o campo do tipo String.',
  },
  {
    nivel: 'Difícil', licoes: [3],
    enunciado: 'Um app iOS guarda o token de sessão no Keychain e a opção de tema no UserDefaults. Em um aparelho compartilhado, uma pessoa desinstalou o app sem sair da conta. A colega que o instalou de novo encontrou o tema padrão, mas a sessão da pessoa anterior estava aberta.',
    comando: 'A explicação e a correção adequadas são, respectivamente:',
    alternativas: [
      'o UserDefaults não é apagado com o app; gravar nele um token cifrado.',
      'o Keychain migra entre aparelhos; usar um atributo ThisDeviceOnly.',
      'o Keychain não é cifrado; passar o token para um arquivo plist do app.',
      'o item do Keychain pode ficar após a desinstalação; apagá-lo na primeira abertura.',
      'o Keychain é lido com o aparelho bloqueado; usar o atributo WhenUnlocked.',
    ],
    certa: 'D',
    porque: 'O item do Keychain pode continuar no aparelho depois da desinstalação, enquanto o UserDefaults é apagado junto com o app. Por isso, o tema voltou ao padrão e a sessão não. Uma marca ausente no UserDefaults revela a primeira abertura, momento de limpar o token antigo. ThisDeviceOnly só evita a migração para outro aparelho, e WhenUnlocked só define quando o item pode ser lido.',
  },
  {
    nivel: 'Difícil', licoes: [6],
    enunciado: 'O servidor envia pelo FCM mensagens com os blocos notification e data. O app Android, que usa a forma clássica do SDK com onMessageReceived, atualiza o banco local nesse método, a partir do bloco data. As notificações estão autorizadas. A equipe notou que o banco não é atualizado quando a mensagem chega com o app em segundo plano.',
    comando: 'Isso ocorre porque, em segundo plano, com os dois blocos,',
    alternativas: [
      'o FCM descarta o bloco data e entrega só o bloco notification.',
      'o aviso vai para a bandeja, e os dados só chegam ao app quando o usuário toca nele.',
      'o método onMessageReceived é chamado, mas sem permissão para gravar no banco.',
      'a mensagem fica retida no servidor do FCM até o app voltar ao primeiro plano.',
      'o token da instalação muda, e a mensagem é devolvida como UNREGISTERED.',
    ],
    certa: 'B',
    porque: 'Com os dois blocos e o app em segundo plano, o SDK mostra o aviso na bandeja e não chama onMessageReceived. Os dados chegam ao app quando o usuário toca no aviso. Para tratar a mensagem em segundo plano, o servidor pode enviar só o bloco data. O bloco não é descartado, a mensagem não fica retida e ir para segundo plano não troca o token.',
  },
]

export default treino
