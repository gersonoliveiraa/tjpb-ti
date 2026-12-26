import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'Uma aplicação que só consulta dados acessa o banco com uma conta que também pode apagar tabelas. Um invasor explorou uma falha da aplicação e, com essa conta, apagou duas tabelas.',
    comando: 'O princípio que, se adotado na conta do banco, teria impedido a exclusão mesmo com a falha presente é o de',
    alternativas: ['não repúdio.', 'shift left.', 'menor privilégio.', 'codificação da saída.', 'validação no navegador.'],
    certa: 'C',
    porque: 'Pelo menor privilégio, cada conta recebe só o necessário: aqui, permissão de leitura. O invasor ainda exploraria a falha, mas o banco recusaria a exclusão. O shift left antecipa verificações e não limita a conta. A codificação da saída protege contra XSS, e a validação no navegador pode ser contornada.',
  },
  {
    nivel: 'Fácil', licoes: [2],
    enunciado: [
      'Relacione as etapas do pipeline aos controles de segurança típicos de cada uma.',
      '1. Commit',
      '2. Construção',
      '3. Empacotamento',
      '4. Teste',
      '( ) SCA sobre as dependências do projeto.',
      '( ) DAST contra a aplicação publicada em homologação.',
      '( ) Busca de senhas e tokens no código recém-enviado.',
      '( ) Varredura da imagem de contêiner e assinatura do artefato.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['1 – 4 – 2 – 3.', '2 – 4 – 1 – 3.', '2 – 3 – 1 – 4.', '3 – 4 – 1 – 2.', '4 – 2 – 1 – 3.'],
    certa: 'B',
    porque: 'As dependências são analisadas na construção, junto com o SAST. O DAST precisa da aplicação em execução, o que ocorre na etapa de teste. A busca de segredos vem logo no commit, para que a chave não siga adiante. A imagem só existe no empacotamento, onde é varrida e assinada.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'Entre a construção e a implantação, um invasor trocou a imagem de um serviço, no registro de contêineres, por outra adulterada com a mesma tag. O pipeline implantou a imagem trocada sem nenhum aviso.',
    comando: 'O controle que teria barrado diretamente essa implantação é',
    alternativas: ['repetir o SAST a cada commit do serviço.', 'guardar as senhas do serviço em um cofre com rotação.', 'nomear um security champion na equipe do serviço.', 'publicar o SBOM do serviço junto com o código-fonte.', 'conferir, ao implantar, a assinatura feita na construção.'],
    certa: 'E',
    porque: 'A imagem trocada não teria uma assinatura válida do pipeline, e a conferência na implantação a recusaria. O SAST examina o código-fonte, que não foi alterado. O SBOM lista componentes e ajuda a localizar versões vulneráveis, mas sozinho não prova que a imagem é a original. O cofre protege segredos, e o security champion difunde a prática no time.',
  },
  {
    nivel: 'Médio', licoes: [3],
    enunciado: 'A rota a seguir devolve uma página HTML. Em um teste autorizado, a analista Zoé enviou a um colega um link com código JavaScript no parâmetro q. Ao abrir o link, o código foi executado no navegador dele.',
    codigo: `@app.get('/busca', response_class=HTMLResponse)
def busca(q: str = ''):
    return f'<h1>Resultados para {q}</h1>'`,
    comando: 'A vulnerabilidade e a correção adequada são, respectivamente,',
    alternativas: ['XSS refletido e codificação do termo ao montar o HTML.', 'XSS armazenado e exclusão periódica dos termos gravados.', 'injeção de SQL e consulta parametrizada na busca.', 'CSRF e atributo SameSite no cookie de sessão.', 'SSRF e allowlist dos endereços chamados pelo servidor.'],
    certa: 'A',
    porque: 'O código vem na própria requisição e volta na resposta, sem ser gravado: é o XSS refletido. A defesa principal é codificar o valor conforme o contexto, para que o navegador o trate como texto. No XSS armazenado, o código ficaria salvo no servidor. A rota não monta SQL e não chama outro endereço, e o ataque não depende de forjar uma ação com o cookie da vítima.',
  },
  {
    nivel: 'Fácil', licoes: [3],
    enunciado: 'Em uma revisão baseada no OWASP Top 10:2025, os achados a seguir são exemplos de Security Misconfiguration, à exceção de um.',
    comando: 'Assinale-o.',
    alternativas: ['Console de administração com a senha de fábrica.', 'Cabeçalhos de segurança ausentes nas respostas HTTP.', 'Parser XML configurado para aceitar entidades externas.', 'Troca do id na URL que abre o processo de outra pessoa.', 'Serviços sem uso habilitados no servidor de produção.'],
    certa: 'D',
    porque: 'Trocar o identificador e ver o registro de outra pessoa é IDOR, um caso de Broken Access Control: falta conferir a permissão no servidor. Os demais achados são ajustes inseguros do ambiente, que se previnem com hardening repetível. O parser XML que aceita entidades externas, o XXE, também fica em Security Misconfiguration.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'O monitoramento de um portal registrou 80 mil tentativas de login em uma noite. Cada conta recebeu só uma ou duas tentativas, com pares de e-mail e senha que tinham vazado de uma loja virtual. Algumas centenas funcionaram.',
    comando: 'O ataque e uma medida que reduz o seu sucesso são, respectivamente,',
    alternativas: ['fixação de sessão e cookie com HttpOnly.', 'credential stuffing e exigência de MFA.', 'força bruta sobre uma conta e bloqueio dessa conta.', 'SSRF e restrição dos destinos por allowlist.', 'desserialização insegura e conferência de assinatura.'],
    certa: 'B',
    porque: 'Testar em um site as senhas vazadas de outro é credential stuffing, que explora a repetição de senhas. Com MFA, a senha certa não basta para entrar. Não se trata de força bruta sobre uma conta, pois cada uma recebeu poucas tentativas, e o bloqueio por conta quase não seria acionado. A fixação de sessão usa um identificador de sessão imposto à vítima, não senhas.',
  },
  {
    nivel: 'Difícil', licoes: [4],
    enunciado: 'A rota a seguir importa arquivos enviados por usuários. O módulo pickle reconstrói objetos Python e pode executar código durante a leitura.',
    codigo: `@app.post('/importar')
async def importar(req: Request):
    corpo = await req.body()
    dados = pickle.loads(corpo)
    salvar(dados)`,
    comando: 'No OWASP Top 10:2025, a categoria da falha e a correção adequada são, respectivamente,',
    alternativas: ['Injection e consulta parametrizada na função salvar.', 'Cryptographic Failures e envio do arquivo por TLS.', 'Software or Data Integrity Failures e uso de JSON com validação.', 'Security Logging and Alerting Failures e registro de cada importação.', 'Mishandling of Exceptional Conditions e try em volta da leitura.'],
    certa: 'C',
    porque: 'Desserializar dado não confiável está em Software or Data Integrity Failures. Um formato só de dados, como JSON, com validação do conteúdo, evita que o arquivo crie objetos arbitrários. O TLS protege o caminho, mas o arquivo malicioso chegaria intacto. O try não ajuda, porque o código do invasor já teria rodado durante a leitura.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Um invasor gravou, durante meses, conexões TLS de um portal. Depois, obteve a chave privada do certificado do servidor. Mesmo assim, não conseguiu decifrar as gravações, porque cada sessão combinou o segredo com ECDHE, com chaves efêmeras já descartadas.',
    comando: 'A propriedade que protegeu as conversas antigas é',
    alternativas: ['o não repúdio.', 'a autenticidade.', 'a resistência a colisões.', 'o sigilo futuro.', 'a integridade.'],
    certa: 'D',
    porque: 'O sigilo futuro vem das chaves efêmeras: a chave de longo prazo autentica o servidor, mas não permite refazer o segredo de sessões passadas. A autenticidade diz quem é o servidor e, com a chave vazada, até ficou comprometida dali em diante. A integridade detecta alteração, e a resistência a colisões é propriedade de funções hash.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: [
      'Relacione os mecanismos criptográficos às necessidades que atendem.',
      '1. AES-GCM',
      '2. HMAC-SHA-256',
      '3. Argon2id',
      '4. ECDH',
      '( ) Guardar no banco as senhas dos usuários.',
      '( ) Cifrar um arquivo grande e, na mesma operação, permitir detectar adulteração.',
      '( ) Chegar a um segredo comum por meio de um canal aberto.',
      '( ) Conferir a integridade e a origem de uma mensagem em texto claro, com chave compartilhada.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['3 – 1 – 4 – 2.', '3 – 2 – 4 – 1.', '2 – 1 – 4 – 3.', '3 – 1 – 2 – 4.', '4 – 1 – 3 – 2.'],
    certa: 'A',
    porque: 'O Argon2id é uma função lenta com salt, feita para senhas. O AES-GCM cifra e autentica ao mesmo tempo. O ECDH permite combinar um segredo sem transmiti-lo. O HMAC junta hash e chave secreta para mostrar que a mensagem não mudou e veio de quem tem a chave, mas não a esconde, por isso não serve para cifrar o arquivo.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'Um portal quer que o navegador receba prova recente de que o certificado do site não foi revogado, sem ter de consultar a autoridade certificadora. O próprio servidor do portal deve entregar essa prova, assinada, durante a conexão.',
    comando: 'O recurso que atende a essa necessidade é',
    alternativas: ['a CRL.', 'o carimbo do tempo.', 'a AC intermediária.', 'o certificado autoassinado.', 'o OCSP stapling.'],
    certa: 'E',
    porque: 'No OCSP stapling, o servidor obtém a resposta OCSP assinada e a entrega ao navegador, que não precisa consultar ninguém e não revela sua visita. A CRL é uma lista que o cliente teria de baixar e pode estar desatualizada. O carimbo do tempo prova a data de um documento. A AC intermediária e o certificado autoassinado não informam a revogação.',
  },
  {
    nivel: 'Difícil', licoes: [6, 5],
    enunciado: 'O juiz Paulo assinou digitalmente um ofício e o enviou à servidora Rita. No caminho, um invasor mudou uma data no texto, recalculou o hash do novo texto e manteve a assinatura original. Ele conhece os algoritmos e a chave pública de Paulo, mas não a chave privada.',
    comando: 'Ao conferir a assinatura com o certificado de Paulo, é correto afirmar que Rita',
    alternativas: ['aceita o ofício, pois o invasor recalculou o hash corretamente.', 'recusa o ofício, pois a assinatura não corresponde ao novo hash.', 'aceita o ofício, pois a chave pública de Paulo continua válida.', 'recusa o ofício, pois a assinatura digital exige que o texto seja cifrado.', 'não consegue conferir, pois precisaria da chave privada de Paulo.'],
    certa: 'B',
    porque: 'A assinatura está ligada ao hash do texto original. Rita calcula o hash do texto recebido, e a verificação com a chave pública falha. Recalcular o hash não basta ao invasor: ele precisaria da chave privada de Paulo para gerar outra assinatura. A conferência usa só a chave pública, e assinar não exige cifrar o texto.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: [
      'Sobre a ICP-Brasil e as assinaturas eletrônicas, analise as afirmativas a seguir.',
      'I. A AC-Raiz emite certificados diretamente para magistrados e servidores.',
      'II. O par de chaves é gerado pelo próprio titular, que controla com exclusividade a chave privada.',
      'III. Pela Lei nº 14.063/2020, a assinatura eletrônica avançada pode usar certificado não emitido pela ICP-Brasil.',
    ],
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
    certa: 'D',
    porque: 'A AC-Raiz é proibida de emitir certificado para o usuário final: ela certifica as AC do nível seguinte. A geração do par de chaves cabe ao titular, conforme a MP 2.200-2/2001. A assinatura avançada admite outros certificados e meios de comprovação. Quem exige certificado da ICP-Brasil é a assinatura qualificada.',
  },
  {
    nivel: 'Difícil', licoes: [8],
    enunciado: 'Uma API aceita até 100 requisições por minuto de cada cliente e usa janela fixa, que recomeça a cada minuto do relógio. Um cliente sem requisições anteriores envia 100 às 10:00:59 e outras 100 às 10:01:01.',
    comando: 'Sobre esse caso, é correto afirmar que',
    alternativas: ['as 200 são aceitas, e uma janela deslizante de 60 segundos recusaria as 100 últimas.', 'as 100 últimas são recusadas, pois chegaram a menos de um minuto das primeiras.', 'as 200 são aceitas, e uma janela deslizante de 60 segundos também aceitaria todas.', 'as 100 últimas recebem o código 403, pois o cliente perdeu a permissão de acesso.', 'as 200 são recusadas com o código 429, pois a soma passa do limite por minuto.'],
    certa: 'A',
    porque: 'Cada grupo cai em um minuto diferente do relógio, e nenhum passa de 100. É a rajada na virada da janela, ponto fraco da janela fixa. A janela deslizante olharia os últimos 60 segundos, já veria 100 requisições e recusaria as seguintes. Quando há recusa por excesso, o código é 429, e não 403, que trata de permissão.',
  },
  {
    nivel: 'Fácil', licoes: [8, 3],
    enunciado: 'Em um teste de segurança, um script injetado em uma página leu o cookie de sessão por meio de document.cookie. O cabeçalho enviado pelo servidor é o que segue.',
    codigo: `Set-Cookie: sessao=9f3c71; Secure; SameSite=Lax`,
    comando: 'O atributo que impede essa leitura pelo JavaScript é',
    alternativas: ['Path.', 'Max-Age.', 'HttpOnly.', 'Domain.', 'Expires.'],
    certa: 'C',
    porque: 'Com HttpOnly, o navegador envia o cookie ao servidor, mas não o mostra ao JavaScript. Os atributos já presentes têm outro papel: Secure limita o envio a HTTPS, e SameSite reduz o CSRF. Path e Domain definem para onde o cookie é enviado, e Max-Age e Expires, por quanto tempo ele vale. A falha de XSS ainda precisa ser corrigida.',
  },
  {
    nivel: 'Fácil', licoes: [9],
    enunciado: 'O painel de audiências roda em uma TV sem teclado e precisa acessar uma API em nome do servidor responsável. A TV mostra um código curto. O servidor abre um endereço no celular, faz login, informa o código e autoriza o acesso.',
    comando: 'O fluxo do OAuth 2.0 descrito é o',
    alternativas: ['client credentials.', 'implicit.', 'password.', 'device authorization.', 'refresh token.'],
    certa: 'D',
    porque: 'O device authorization foi criado para aparelhos sem teclado: a autorização ocorre em outro dispositivo, com um código. O client credentials serve para acesso entre sistemas, sem usuário, e aqui há um. No password, o aplicativo receberia a senha, o que é desaconselhado. O refresh token só renova um acesso já concedido.',
  },
  {
    nivel: 'Difícil', licoes: [9],
    enunciado: 'No fluxo authorization code com PKCE, um cliente que usou o método S256 na primeira etapa envia ao servidor de autorização o pedido a seguir, com quebras de linha para leitura.',
    codigo: `POST /token

grant_type=authorization_code
&client_id=agenda-tj
&code=c7Qm2x
&redirect_uri=https%3A%2F%2Fagenda.exemplo%2Fvolta
&code_verifier=K9rT...w4Z`,
    comando: 'Para validar o PKCE, o servidor deve',
    alternativas: ['decifrar o code_verifier com a chave pública do cliente.', 'calcular o hash do code_verifier e compará-lo ao code_challenge.', 'comparar o code_verifier ao valor de state da primeira etapa.', 'usar o code_verifier como senha para autenticar o usuário.', 'repassar o code_verifier à API para que ela confirme o scope.'],
    certa: 'B',
    porque: 'Na primeira etapa, o cliente enviou só o hash do segredo, o code_challenge. Agora ele revela o segredo, e o servidor refaz o hash e compara os dois. Quem interceptou apenas o code não tem o code_verifier e não obtém o token. O state protege contra CSRF e é conferido pelo cliente, e não há cifragem nem senha do usuário nessa etapa.',
  },
  {
    nivel: 'Médio', licoes: [10],
    enunciado: 'Um portal vai gravar, no cadastro local, a referência que permitirá reconhecer o mesmo usuário nos próximos logins por OpenID Connect. O ID token recebido tem o conteúdo a seguir.',
    codigo: `{
  "iss": "https://id.exemplo",
  "sub": "u-58231",
  "aud": "portal",
  "email": "eva@exemplo",
  "jti": "b71f",
  "iat": 1799996400,
  "exp": 1800000000
}`,
    comando: 'A referência adequada é o valor de',
    alternativas: ['email, sem outra claim.', 'jti, junto com iat.', 'sub, junto com iss.', 'aud, junto com iss.', 'aud, junto com exp.'],
    certa: 'C',
    porque: 'A claim sub identifica o usuário de forma única dentro do emissor, e iss diz qual é o emissor. Juntas, elas não se repetem entre provedores. O e-mail pode mudar ou passar a outra pessoa. O jti identifica o token e muda a cada emissão, e aud indica o aplicativo de destino, igual para todos os usuários do portal.',
  },
  {
    nivel: 'Difícil', licoes: [10, 5],
    enunciado: 'Doze APIs validam, cada uma por conta própria, os JWTs de um servidor de identidade. Os tokens usam HS256, com a mesma chave em todas. Uma das APIs foi invadida, e o invasor passou a criar tokens que as outras aceitam.',
    comando: 'A mudança que mantém a validação local e impede que a invasão de uma API permita criar tokens é',
    alternativas: ['codificar o payload dos tokens em base64url.', 'guardar a chave do HS256 em variável de ambiente.', 'reduzir a validade dos tokens para cinco minutos.', 'assinar com RS256 e dar às APIs só a chave pública.', 'aceitar o algoritmo indicado no header de cada token.'],
    certa: 'D',
    porque: 'No HS256, a chave que confere é a mesma que assina, então toda API invadida pode criar tokens. No RS256, só o servidor de identidade tem a chave privada, e a pública serve apenas para conferir. Reduzir a validade não ajuda, porque o invasor escolhe o exp dos tokens que cria. Quem invade a API também alcança a variável de ambiente, e o payload já usa base64url.',
  },
  {
    nivel: 'Médio', licoes: [11],
    enunciado: 'Um assistente público baseado em LLM recebeu, de poucos usuários, milhares de pedidos com textos enormes. A fatura do mês triplicou, e o serviço ficou lento para os demais.',
    comando: 'Na lista OWASP para aplicações com LLM de 2025, o risco e o controle adequado são, respectivamente,',
    alternativas: ['System Prompt Leakage e retirada de segredos do prompt.', 'Misinformation e revisão humana das respostas.', 'Vector and Embedding Weaknesses e permissão na busca.', 'Excessive Agency e redução das permissões das ferramentas.', 'Unbounded Consumption e limites de requisições e de tokens.'],
    certa: 'E',
    porque: 'O uso sem limite que gera custo e lentidão é o Unbounded Consumption, contido com limites por usuário e por tamanho do pedido. O Excessive Agency trata de agentes com poder demais para agir, e o caso não cita nenhuma ação indevida. O Misinformation é a resposta falsa que parece confiável. Os outros dois tratam da exposição do prompt de sistema e de falhas na base vetorial.',
  },
  {
    nivel: 'Fácil', licoes: [12],
    enunciado: 'Um teste automatizado sobe um PostgreSQL em contêiner, grava um processo por meio da classe de repositório e confere se a leitura devolve os mesmos dados. Telas e outros serviços ficam de fora.',
    comando: 'Quanto ao nível, trata-se de um teste',
    alternativas: ['de integração.', 'unitário.', 'de sistema.', 'de aceitação.', 'de ponta a ponta.'],
    certa: 'A',
    porque: 'O teste verifica a conversa entre duas partes, o repositório e o banco real, o que caracteriza a integração. No unitário, a classe seria isolada, com um dublê no lugar do banco. Os testes de sistema e de ponta a ponta percorreriam a aplicação completa. O de aceitação confere se o sistema atende ao usuário e ao negócio.',
  },
  {
    nivel: 'Médio', licoes: [12],
    enunciado: 'O desenvolvedor Raul escreveu, em Python, o teste a seguir para a classe Avisos, que recebe um serviço de correio no construtor. O teste passou.',
    codigo: `def test_avisa_a_parte():
    correio = Mock()
    servico = Avisos(correio)

    servico.avisar('Ana')

    correio.enviar.assert_called_once_with('Ana')`,
    comando: 'Sobre esse teste, é correto afirmar que ele',
    alternativas: ['verifica o estado, pois confere o valor devolvido por avisar.', 'é de ponta a ponta, pois envia a mensagem pelo correio real.', 'verifica o comportamento, pois confere a chamada à dependência.', 'usa um fake, pois o correio guarda mensagens em um banco em memória.', 'mede o desempenho, pois limita o envio a uma única chamada.'],
    certa: 'C',
    porque: 'A última linha não olha resultado algum: ela confere se enviar foi chamado uma vez, com o argumento certo. Isso é verificação de comportamento, típica do mock. A verificação de estado compararia o resultado, em geral com apoio de um stub. O correio é um dublê, então nenhuma mensagem sai, e ele não tem implementação funcional, como teria um fake.',
  },
  {
    nivel: 'Médio', licoes: [13],
    enunciado: 'Um teste unitário passa quando roda sozinho, mas falha quando é executado depois de outro, que deixa registros em uma lista estática usada pelos dois. O código do sistema não mudou.',
    comando: 'A correção que ataca a causa do problema é',
    alternativas: ['repetir o teste no pipeline até que ele passe.', 'fazer cada teste criar os próprios dados, sem a lista comum.', 'fixar a ordem em que os testes são executados.', 'aumentar o tempo limite de execução do teste.', 'retirar o teste do pipeline e mantê-lo só no editor.'],
    certa: 'B',
    porque: 'O bom teste unitário é independente: não pode depender do que outro deixou para trás. Se cada um prepara os próprios dados, sem estado compartilhado, a ordem deixa de importar. Fixar a ordem ou repetir até passar esconde a dependência, sem removê-la. O tempo limite não tem relação com a falha.',
  },
  {
    nivel: 'Médio', licoes: [14],
    enunciado: [
      'Sobre as ferramentas de análise de segurança e qualidade, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
      '( ) O DAST examina o código-fonte e aponta a linha em que está a falha.',
      '( ) O SCA compara as bibliotecas usadas pelo projeto com falhas já divulgadas.',
      '( ) No SonarQube, o quality gate é o conjunto de regras ativas para uma linguagem.',
    ],
    comando: 'A sequência correta é',
    alternativas: ['V – V – F.', 'F – V – V.', 'V – F – F.', 'F – F – V.', 'F – V – F.'],
    certa: 'E',
    porque: 'Quem examina o código e aponta a linha é o SAST. O DAST testa a aplicação em execução, por fora. O SCA trata de componentes de terceiros e só encontra falhas conhecidas. No SonarQube, o conjunto de regras é o quality profile, e o quality gate reúne as condições que aprovam ou reprovam o projeto.',
  },
  {
    nivel: 'Difícil', licoes: [15],
    enunciado: 'O serviço Cadastro oferece uma API com um único consumidor. O contrato publicado por esse consumidor no Pact Broker espera só os campos nome e cpf na resposta. A equipe de Cadastro retirou da resposta o campo fax e acrescentou o campo email, sem mexer nos demais.',
    comando: 'Quando o provedor for verificado contra o contrato, o resultado será',
    alternativas: ['aprovação, pois os campos de que o consumidor precisa continuam lá.', 'reprovação, pois a retirada de qualquer campo quebra o contrato.', 'reprovação, pois o campo novo não está previsto no contrato.', 'aprovação, pois o contrato confere só as regras de negócio do provedor.', 'reprovação, pois o contrato deveria listar todos os campos da API.'],
    certa: 'A',
    porque: 'No modelo guiado pelo consumidor, o contrato traz só o que ele usa. Como nome e cpf não mudaram, a verificação passa. O campo fax não estava no contrato, e campos a mais na resposta são tolerados. O teste de contrato confere o formato da conversa, e não as regras de negócio do provedor.',
  },
]

export default treino
