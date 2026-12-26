import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'rl',
  modulos: [
    {
      titulo: 'Lógica de proposições', tituloCurto: 'Proposições',
      fases: [
        licao({
          titulo: 'Proposições e conectivos', rotulo: 'Proposições e conectivos', incidencia: 'alta', edital: ['RL13', 'RL14'],
          dicas: ['Pergunte se a frase pode ser julgada como V ou F.', 'Ache primeiro o conectivo que liga as partes maiores.'],
          resumo: `
**Proposição** é uma frase declarativa que pode ser julgada como verdadeira (V) ou falsa (F), nunca as duas coisas ao mesmo tempo.

## O que não é proposição
- Pergunta: “Que horas são?”
- Ordem ou pedido: “Feche o chamado.”
- Exclamação: “Que belo sistema!”
- Sentença aberta: “x + 3 = 10” ou “Ele é analista”. Falta saber quem é x ou quem é ele.

“2 + 2 = 5” é proposição: a frase é declarativa e tem valor F.

## Conectivos
| Símbolo | Nome | Leitura |
| ¬p | negação | não p |
| p ∧ q | conjunção | p e q |
| p ∨ q | disjunção | p ou q |
| p ⊻ q | disjunção exclusiva | ou p, ou q, mas não ambos |
| p → q | condicional | se p, então q |
| p ↔ q | bicondicional | p se, e somente se, q |

As palavras “mas”, “porém” e “embora” têm valor lógico de **e**.

## Suficiente e necessária
Em p → q, p é condição **suficiente** para q, e q é condição **necessária** para p. Outras formas de dizer p → q:
- “q, se p”
- “p somente se q”
- “sempre que p, q”

## Passo a passo para simbolizar
1. Separe as frases simples e dê uma letra a cada uma.
2. Localize o conectivo principal.
3. Monte cada parte e coloque parênteses.

**Exemplo.** “Se o sistema cair e não houver backup, então os dados serão perdidos.”
- p: o sistema cai; q: há backup; r: os dados são perdidos.
- O conectivo principal é o “se, então”.
- Resultado: (p ∧ ¬q) → r.

> Pegadinha FGV: ler “p somente se q” como q → p. O certo é p → q, porque q é a condição necessária.
`,
          lacunas: [
            ['Toda proposição é uma frase [[declarativa]] que pode ser julgada como verdadeira ou falsa.', ['interrogativa', 'imperativa', 'exclamativa']],
            ['Na condicional p → q, a parte p é condição [[suficiente]] para q, e a parte q é condição [[necessária]] para p.', ['contraditória', 'equivalente', 'exclusiva']],
            ['“x + 3 = 10” não é proposição porque é uma sentença [[aberta]]: falta conhecer o valor de x.', ['imperativa', 'falsa', 'composta', 'contraditória']],
            ['Na frase “O sistema é antigo, mas funciona”, a palavra “mas” tem o valor lógico de uma [[conjunção]].', ['disjunção', 'condicional', 'bicondicional', 'negação']],
            ['Considere p: o acesso é liberado; q: a senha é válida. A frase “O acesso é liberado somente se a senha é válida” fica, em símbolos, [[p → q]].', ['q → p', 'p ↔ q', 'p ∧ q', '¬p → q']],
            ['O símbolo ∧ representa a conjunção, o símbolo [[∨]] representa a disjunção e o símbolo [[↔]] representa a bicondicional.', ['→', '¬', '∀']],
          ],
        }),
        licao({
          titulo: 'Tabelas-verdade', rotulo: 'Tabelas-verdade', incidencia: 'alta', edital: ['RL15', 'RL14'],
          dicas: ['Resolva de dentro para fora dos parênteses.', 'Procure o único caso em que a condicional falha.'],
          resumo: `
A tabela-verdade mostra o valor de uma proposição composta em **todas** as combinações das proposições simples. Com n proposições simples, há **2ⁿ linhas**: 2 geram 4, 3 geram 8, 4 geram 16.

| p | q | p ∧ q | p ∨ q | p ⊻ q | p → q | p ↔ q |
| V | V | V | V | F | V | V |
| V | F | F | V | V | F | F |
| F | V | F | V | V | V | F |
| F | F | F | F | F | V | V |

## Guarde pela exceção
- **p ∧ q** só é V com as duas verdadeiras.
- **p ∨ q** só é F com as duas falsas.
- **p → q** só é F quando a primeira é V e a segunda é F.
- **p ↔ q** é V quando os valores são iguais.
- **p ⊻ q** é V quando os valores são diferentes.

Sem parênteses, a ordem é ¬, depois ∧, ∨, → e ↔.

## Passo a passo
1. Escreva as linhas na ordem VV, VF, FV, FF.
2. Calcule as negações.
3. Resolva os parênteses.
4. Aplique o conectivo principal.

**Exemplo.** Coluna de (p ∧ ¬q) → ¬p:

| p | q | p ∧ ¬q | ¬p | resultado |
| V | V | F | F | V |
| V | F | V | F | F |
| F | V | F | V | V |
| F | F | F | V | V |

## Classificação
- **Tautologia**: todas as linhas V, como p ∨ ¬p.
- **Contradição**: todas as linhas F, como p ∧ ¬p.
- **Contingência**: há linhas V e linhas F.

## Condicional falsa
Se “Se chove, então a rede cai” é falsa, sabemos os dois valores: chove **e** a rede não cai.

> Pegadinha FGV: achar que a condicional é falsa quando a primeira parte é falsa. Nesse caso ela é verdadeira.
`,
          lacunas: [
            ['Para que a condicional p → q tenha valor F, a primeira parte precisa ser [[verdadeira]] e a segunda precisa ser [[falsa]].', ['aberta', 'composta', 'equivalente']],
            ['Com 5 proposições simples, a tabela-verdade tem [[32]] linhas.', ['10', '16', '25', '64']],
            ['Uma proposição composta verdadeira em todas as linhas é uma [[tautologia]]. A que é falsa em todas as linhas é uma [[contradição]].', ['contingência', 'conjunção', 'equivalência', 'disjunção']],
            ['A disjunção p ∨ q só tem valor F quando [[as duas partes são falsas]].', ['só a primeira parte é falsa', 'só a segunda parte é falsa', 'as duas partes são verdadeiras', 'as partes têm valores diferentes']],
            ['A [[bicondicional]] é V somente nas linhas em que as duas partes têm o mesmo valor. A [[disjunção exclusiva]] é V somente nas linhas em que os valores são diferentes.', ['conjunção', 'condicional', 'disjunção inclusiva']],
            ['Na tabela de (p ∧ ¬q) → ¬p, com as linhas na ordem VV, VF, FV, FF, a coluna final é [[V, F, V, V]].', ['V, V, F, V', 'V, F, F, V', 'F, V, V, V', 'V, F, V, F']],
          ],
        }),
        missao({
          titulo: 'Proposições e tabelas-verdade', rotulo: 'Símbolos e valores lógicos', nivel: 'Fácil', dicas: ['Atribua letras às frases simples.', 'Teste os valores antes de olhar as alternativas.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'A analista Lívia leu cinco frases no quadro de avisos do setor de TI de um tribunal. A frase que é uma proposição lógica é',
              alternativas: ['“Reinicie o servidor antes das 8 horas.”', '“Quantos chamados estão abertos?”', '“O triplo de 7 é igual a 24.”', '“Que painel bem organizado!”', '“x é um número maior que 10.”'],
              certa: 'C',
              porque: '“O triplo de 7 é igual a 24” é declarativa e pode ser julgada: ela é falsa, já que o triplo de 7 é 21. Ser falsa não impede que seja proposição. Ordem, pergunta e exclamação não recebem valor lógico. A frase sobre x é uma sentença aberta, pois depende do valor de x.',
            },
            {
              licoes: [1],
              enunciado: ['O analista Davi precisa escrever em linguagem simbólica a regra: “Se o acesso é remoto e o usuário não usa VPN, então a sessão é bloqueada”.', 'Ele definiu p: o acesso é remoto; q: o usuário usa VPN; r: a sessão é bloqueada.'],
              comando: 'A regra é representada por',
              alternativas: ['(p ∨ ¬q) → r.', '(p ∧ q) → ¬r.', 'r → (p ∧ ¬q).', '(p ∧ ¬q) ↔ r.', '(p ∧ ¬q) → r.'],
              certa: 'E',
              porque: 'A primeira parte junta “p” e “não q” com o conectivo “e”, o que dá p ∧ ¬q. O “se, então” liga essa parte a r. Escrever r → (p ∧ ¬q) inverte a condicional, e a bicondicional diria que só esse caso bloqueia a sessão, o que a regra não afirma.',
            },
            {
              licoes: [2],
              enunciado: 'Sejam p e q duas proposições simples. Considere a tabela-verdade de (p → q) ∧ ¬q, com as linhas na ordem VV, VF, FV e FF.',
              comando: 'Os valores lógicos obtidos, de cima para baixo, são',
              alternativas: ['F – F – F – V.', 'V – F – V – V.', 'F – V – F – V.', 'F – F – V – V.', 'V – F – F – V.'],
              certa: 'A',
              porque: 'A conjunção exige as duas partes verdadeiras. ¬q é V só nas linhas VF e FF. Em VF, a condicional p → q é F, então resta apenas a linha FF. A coluna V – F – V – V é a de p → q sozinha, sem o ¬q.',
            },
            {
              licoes: [2],
              enunciado: 'Uma regra de acesso é uma proposição composta que depende de 6 proposições simples distintas. A testadora Marina vai executar um teste para cada combinação possível de valores V e F dessas proposições.',
              comando: 'O número de testes que Marina vai executar é',
              alternativas: ['12.', '32.', '36.', '64.', '128.'],
              certa: 'D',
              porque: 'Cada proposição simples tem 2 valores possíveis, e as escolhas são independentes. Com 6 proposições, são 2⁶ = 64 combinações. O resultado 12 vem de multiplicar 2 por 6, e 36 vem de elevar 6 ao quadrado; nenhum dos dois conta as linhas da tabela.',
            },
            {
              licoes: [2],
              enunciado: 'O gestor Otávio constatou que é falsa a afirmação “Se Rafael validou o script, então a carga terminou”.',
              comando: 'É correto concluir que',
              alternativas: ['Rafael não validou o script e a carga terminou.', 'Rafael validou o script e a carga não terminou.', 'Rafael não validou o script e a carga não terminou.', 'Rafael validou o script e a carga terminou.', 'Rafael não validou o script ou a carga terminou.'],
              certa: 'B',
              porque: 'A condicional só é falsa quando a primeira parte é verdadeira e a segunda é falsa. Logo, Rafael validou o script e a carga não terminou. Se Rafael não tivesse validado, a condicional seria verdadeira. A frase com “ou” equivale à própria condicional, que é falsa.',
            },
            {
              licoes: [1],
              enunciado: 'O manual de um sistema informa: “Ter certificado digital válido é condição necessária para assinar o documento”.',
              comando: 'Essa informação tem o mesmo significado lógico de',
              alternativas: ['Se a pessoa tem certificado digital válido, então assina o documento.', 'Se a pessoa não assina o documento, então não tem certificado digital válido.', 'A pessoa assina o documento se, e somente se, tem certificado digital válido.', 'Se a pessoa não tem certificado digital válido, então assina o documento.', 'Se a pessoa assina o documento, então tem certificado digital válido.'],
              certa: 'E',
              porque: 'A condição necessária fica na segunda parte da condicional: quem assina tem certificado válido. Colocar o certificado na primeira parte faria dele uma condição suficiente, mas é possível ter certificado e não assinar. A bicondicional exigiria que o certificado fosse necessário e suficiente.',
            },
            {
              licoes: [2, 1],
              enunciado: ['Sabe-se que as proposições p e r são verdadeiras e que a proposição q é falsa. Avalie as proposições compostas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) (p ∧ q) → r', '( ) r → (p ∧ q)', '( ) (q ∨ ¬p) ↔ q'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – F – V.', 'F – V – F.', 'V – F – V.', 'V – F – F.'],
              certa: 'D',
              porque: 'p ∧ q é F. Na primeira, F → V é verdadeira. Na segunda, V → F é falsa. Na terceira, q ∨ ¬p é F ∨ F, ou seja, F; como q também é F, os dois lados são iguais e a bicondicional é verdadeira.',
            },
            {
              licoes: [2],
              enunciado: ['Sejam p e q proposições simples. Analise as afirmativas a seguir.', 'I. p → (p ∨ q) é uma tautologia.', 'II. (p ∧ q) ∧ ¬p é uma contradição.', 'III. p ↔ ¬p é uma contingência.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'Em I, se p é V, então p ∨ q também é V, e a condicional nunca falha. Em II, p e ¬p teriam de ser verdadeiras juntas, o que não ocorre. Em III, p e ¬p têm sempre valores diferentes, então a bicondicional é sempre F: é contradição, e não contingência.',
            },
          ],
        }),
        licao({
          titulo: 'Equivalências e negações', rotulo: 'Equivalências e negações', incidencia: 'alta', edital: ['RL16', 'RL14'],
          dicas: ['Veja se o comando pede negação ou equivalência.', 'Mexa primeiro no conectivo principal.'],
          resumo: `
Duas proposições são **equivalentes** quando têm a mesma coluna na tabela-verdade. A **negação** tem a coluna oposta em todas as linhas.

## Equivalências da condicional
| Regra | Resultado |
| Contrapositiva | p → q equivale a ¬q → ¬p |
| Troca por “ou” | p → q equivale a ¬p ∨ q |
| Bicondicional | p ↔ q equivale a (p → q) ∧ (q → p) |

**Não** equivalem a p → q: a recíproca (q → p) e a inversa (¬p → ¬q).

## Negações
| Original | Negação |
| p ∧ q | ¬p ∨ ¬q |
| p ∨ q | ¬p ∧ ¬q |
| p → q | p ∧ ¬q |
| p ↔ q | p ⊻ q |

As duas primeiras são as **leis de De Morgan**: nega cada parte e troca “e” por “ou”, ou o contrário. Na condicional, mantenha a primeira parte **e** negue a segunda.

Em comparações, a negação de “x > 5” é “x ≤ 5”, e a de “x ≥ 5” é “x < 5”.

## Passo a passo
1. Dê letras às partes e ache o conectivo principal.
2. Confirme se o comando pede negação ou equivalência.
3. Aplique a regra do conectivo principal.
4. Se uma parte for composta, aplique a regra dela também.

**Exemplo.** “Se o teste passa e a revisão termina, então a versão é publicada.” A forma é (p ∧ q) → r.
- Negação: p ∧ q ∧ ¬r. “O teste passa, a revisão termina e a versão não é publicada.”
- Contrapositiva: ¬r → (¬p ∨ ¬q). “Se a versão não é publicada, então o teste não passa ou a revisão não termina.”

> Pegadinha FGV: negar “se p, então q” com outro “se, então”. A negação da condicional usa o conectivo **e**.
`,
          lacunas: [
            ['A negação de p ∧ q é [[¬p ∨ ¬q]], e a negação de p ∨ q é [[¬p ∧ ¬q]].', ['¬p → ¬q', 'p ∧ ¬q', '¬p ∨ q']],
            ['A negação de “Se o teste falha, então o gerente avisa” é “O teste falha [[e o gerente não avisa]]”.', ['e o gerente avisa', 'ou o gerente não avisa', 'ou o gerente avisa']],
            ['A contrapositiva de p → q é [[¬q → ¬p]].', ['q → p', '¬p → ¬q', 'p → ¬q', '¬q → p']],
            ['A condicional “Se p, então q” equivale à disjunção [[¬p ∨ q]].', ['p ∨ ¬q', '¬p ∨ ¬q', 'p ∨ q']],
            ['A negação de “x é maior que 5” é “x é [[menor ou igual a 5]]”.', ['menor que 5', 'diferente de 5', 'igual a 5', 'maior ou igual a 5']],
            ['Duas proposições são equivalentes quando têm [[a mesma coluna]] na tabela-verdade.', ['o mesmo conectivo', 'as mesmas letras', 'o mesmo número de linhas', 'a mesma primeira linha']],
          ],
        }),
        licao({
          titulo: 'Quantificadores e suas negações', rotulo: 'Todo, algum e nenhum', incidencia: 'alta', edital: ['RL16', 'RL13'],
          dicas: ['Para derrubar uma regra geral, basta um caso.', 'Troque o quantificador e negue o que vem depois dele.'],
          resumo: `
Quantificador diz **a quantos** elementos a frase se aplica. O símbolo ∀ significa “para todo” e ∃ significa “existe pelo menos um”.

| Frase | Em símbolos |
| Todo A é B | ∀x: (A(x) → B(x)) |
| Algum A é B | ∃x: (A(x) ∧ B(x)) |
| Nenhum A é B | ∀x: (A(x) → ¬B(x)) |
| Algum A não é B | ∃x: (A(x) ∧ ¬B(x)) |

Repare: ∀ costuma vir com **→**, e ∃ costuma vir com **∧**. “Existe”, “há” e “pelo menos um” valem o mesmo que “algum”. “Nem todo A é B” vale “algum A não é B”.

## Negações
| Frase | Negação |
| Todo A é B | Algum A não é B |
| Algum A não é B | Todo A é B |
| Algum A é B | Nenhum A é B |
| Nenhum A é B | Algum A é B |

Em símbolos: a negação de ∀x: p(x) é ∃x: ¬p(x), e a negação de ∃x: p(x) é ∀x: ¬p(x).

## Passo a passo
1. Troque ∀ por ∃, ou ∃ por ∀.
2. Negue o que vem depois, com as regras dos conectivos.
3. Volte para o português.

**Exemplo.** “Todo servidor que acessa o sistema usa senha forte ou token.”
- Troque “todo” por “algum”.
- Negue “usa senha forte ou token”: não usa senha forte **e** não usa token.
- Resultado: “Algum servidor que acessa o sistema não usa senha forte nem token.”

## Com números
A negação de “pelo menos 3” é “no máximo 2”. A negação de “no máximo 5” é “pelo menos 6”.

> Pegadinha FGV: negar “Todo A é B” com “Nenhum A é B”. As duas podem ser falsas ao mesmo tempo, então uma não é a negação da outra.
`,
          lacunas: [
            ['A negação de “Todo processo é digital” é “[[Algum]] processo não é digital”.', ['Todo', 'Nenhum', 'Qualquer', 'Cada'], { titulo: 'Negação de frases gerais' }],
            ['A negação de “Algum servidor faltou” é “[[Nenhum servidor faltou]]”.', ['Todo servidor faltou', 'Algum servidor não faltou', 'Nem todo servidor faltou']],
            ['Em símbolos, “Todo A é B” usa o quantificador [[∀]] com o conectivo [[→]], enquanto “Algum A é B” usa o quantificador [[∃]] com o conectivo [[∧]].', ['∄', '↔', '∨']],
            ['A negação de ∃x: p(x) é [[∀x: ¬p(x)]].', ['∃x: ¬p(x)', '∀x: p(x)', '¬∀x: p(x)']],
            ['“Nem todo analista programa” quer dizer que [[pelo menos um analista não programa]].', ['nenhum analista programa', 'todo analista programa', 'pelo menos um analista programa']],
            ['A negação de “Pelo menos 3 testes falharam” é “[[No máximo 2]] testes falharam”.', ['No máximo 3', 'Exatamente 2', 'Menos de 2', 'Mais de 3']],
          ],
        }),
        missao({
          titulo: 'Equivalências, negações e quantificadores', rotulo: 'Negar e reescrever', nivel: 'Médio', dicas: ['Escreva a frase em símbolos antes de negar.', 'Desconfie da alternativa que só coloca “não” em tudo.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'A gestora Renata registrou em ata: “Se o contrato vence em janeiro, então a equipe renova a licença ou migra o sistema”.',
              comando: 'A negação lógica dessa afirmação é',
              alternativas: ['se o contrato não vence em janeiro, então a equipe não renova a licença e não migra o sistema.', 'se o contrato vence em janeiro, então a equipe não renova a licença e não migra o sistema.', 'o contrato vence em janeiro, e a equipe não renova a licença ou não migra o sistema.', 'o contrato vence em janeiro, e a equipe não renova a licença e não migra o sistema.', 'o contrato não vence em janeiro, e a equipe renova a licença ou migra o sistema.'],
              certa: 'D',
              porque: 'A negação de p → q é p ∧ ¬q: mantém a primeira parte e nega a segunda. A segunda parte é um “ou”, e sua negação usa “e”: não renova e não migra. Trocar por “não renova ou não migra” esquece a lei de De Morgan. As opções com “se, então” não negam a condicional.',
            },
            {
              licoes: [3],
              enunciado: 'O analista Caio escreveu no relatório: “Se o servidor está atualizado, então a falha não ocorre”.',
              comando: 'Uma afirmação logicamente equivalente à de Caio é',
              alternativas: ['Se a falha ocorre, então o servidor não está atualizado.', 'Se a falha não ocorre, então o servidor está atualizado.', 'Se o servidor não está atualizado, então a falha ocorre.', 'O servidor está atualizado e a falha ocorre.', 'O servidor está atualizado ou a falha não ocorre.'],
              certa: 'A',
              porque: 'A contrapositiva inverte a ordem e nega as duas partes: de “atualizado → não falha” chega-se a “falha → não atualizado”. As outras condicionais são a recíproca e a inversa, que não equivalem à original. A frase com “e” é a negação, e a forma correta com “ou” seria “não está atualizado ou a falha não ocorre”.',
            },
            {
              licoes: [4, 3],
              enunciado: 'Em uma reunião, Tânia declarou: “Todo analista da equipe domina Java ou Python”. O colega Hugo quer dizer exatamente a negação lógica dessa declaração.',
              comando: 'Para isso, Hugo deve dizer que',
              alternativas: ['nenhum analista da equipe domina Java ou Python.', 'pelo menos um analista da equipe não domina Java nem Python.', 'pelo menos um analista da equipe não domina Java ou não domina Python.', 'todo analista da equipe domina Java, mas não domina Python.', 'pelo menos um analista da equipe domina Java e Python.'],
              certa: 'B',
              porque: 'A negação de “todo” usa “pelo menos um”, e a negação de “Java ou Python” é “não Java e não Python”. Dizer que nenhum analista domina as linguagens é mais forte do que a negação. Já “não domina Java ou não domina Python” é mais fraca: ela se cumpre com quem domina só uma das linguagens, e isso não desmente Tânia.',
            },
            {
              licoes: [4],
              enunciado: ['Considere, para cada sistema x de um tribunal:', 'p(x): x é crítico.', 'q(x): x tem backup.', 'A auditora Sílvia quer representar, em símbolos, a negação de “Existe um sistema que é crítico e não tem backup”.'],
              comando: 'A representação correta é',
              alternativas: ['∀x: (p(x) ∧ q(x))', '∀x: (¬p(x) ∧ q(x))', '∃x: (p(x) ∧ q(x))', '∃x: (p(x) → q(x))', '∀x: (p(x) → q(x))'],
              certa: 'E',
              porque: 'A frase original é ∃x: (p(x) ∧ ¬q(x)). Ao negar, ∃ vira ∀, e a negação de p ∧ ¬q é p → q. Em português: todo sistema crítico tem backup. A opção ∀x: (p(x) ∧ q(x)) diria que todos os sistemas são críticos, o que é outra afirmação.',
            },
            {
              licoes: [3],
              enunciado: ['Considere a afirmação “Se Bruno programa, então Carla testa” e as frases a seguir.', 'I. Bruno não programa ou Carla testa.', 'II. Se Carla testa, então Bruno programa.', 'III. Se Carla não testa, então Bruno não programa.'],
              comando: 'São logicamente equivalentes à afirmação as frases',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'A frase I usa a troca de p → q por ¬p ∨ q. A frase III é a contrapositiva, ¬q → ¬p. A frase II é a recíproca: ela falha quando Carla testa e Bruno não programa, caso em que a afirmação original é verdadeira.',
            },
            {
              licoes: [3],
              enunciado: 'O desenvolvedor Igor encontrou a condição a seguir em um sistema, na qual idade é um número inteiro e ativo é um valor lógico.',
              codigo: 'if (!(idade >= 18 && ativo)) {\n  bloquear();\n}',
              comando: 'Para manter o mesmo comportamento sem a negação externa, a condição deve ser reescrita como',
              alternativas: ['idade < 18 && !ativo', 'idade <= 18 || !ativo', 'idade < 18 || !ativo', 'idade < 18 || ativo', 'idade >= 18 || !ativo'],
              certa: 'C',
              porque: 'Pela lei de De Morgan, negar um “e” gera um “ou” com as partes negadas. A negação de idade >= 18 é idade < 18, e a de ativo é !ativo. Manter o && bloquearia menos gente do que o original. Usar <= bloquearia também quem tem 18 anos e está ativo.',
            },
            {
              licoes: [4],
              enunciado: 'Os 12 chamados de um lote já foram encerrados. O técnico Vítor afirmou: “Nenhum chamado do lote foi encerrado fora do prazo”. A supervisora provou que a afirmação de Vítor é falsa.',
              comando: 'Com base apenas nisso, é correto concluir que',
              alternativas: ['pelo menos um chamado do lote foi encerrado fora do prazo.', 'todos os chamados do lote foram encerrados fora do prazo.', 'exatamente um chamado do lote foi encerrado fora do prazo.', 'pelo menos um chamado do lote foi encerrado no prazo.', 'a maioria dos chamados do lote foi encerrada fora do prazo.'],
              certa: 'A',
              porque: 'A negação de “nenhum” é “pelo menos um”. Pode ter havido 1 chamado fora do prazo ou até os 12, e a informação não decide isso. Por esse motivo, “todos”, “exatamente um” e “a maioria” afirmam demais. Também não se garante que algum tenha sido encerrado no prazo.',
            },
            {
              licoes: [3],
              enunciado: 'A regra de monitoramento de um datacenter diz: “O alerta dispara se, e somente se, a temperatura passa de 30 graus”. Um teste mostrou que essa regra foi descumprida em certo instante.',
              comando: 'Nesse instante, é correto afirmar que',
              alternativas: ['o alerta disparou e a temperatura não passava de 30 graus.', 'ou o alerta disparou, ou a temperatura passava de 30 graus, mas não ambos.', 'o alerta não disparou e a temperatura passava de 30 graus.', 'o alerta não disparou e a temperatura não passava de 30 graus.', 'o alerta disparou se, e somente se, a temperatura passava de 30 graus.'],
              certa: 'B',
              porque: 'A bicondicional é falsa quando as duas partes têm valores diferentes, e isso é a disjunção exclusiva. Disparo sem calor e calor sem disparo são casos possíveis, mas nenhum deles é garantido sozinho. Disparo com calor e ausência dos dois são os casos em que a regra é cumprida.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Argumentos e diagramas', tituloCurto: 'Argumentos',
      fases: [
        licao({
          titulo: 'Argumentação lógica', rotulo: 'Premissas e conclusão', incidencia: 'média', edital: ['RL17'],
          dicas: ['Trate todas as premissas como verdadeiras.', 'Comece pela informação que já vem fechada.'],
          resumo: `
Um **argumento** tem premissas e uma conclusão. Ele é **válido** quando a conclusão é verdadeira em todos os casos em que as premissas são todas verdadeiras. O que conta é a forma, não se as frases combinam com o mundo real.

## Formas válidas
| Forma | Premissas | Conclusão |
| Modus ponens | p → q; p | q |
| Modus tollens | p → q; ¬q | ¬p |
| Silogismo disjuntivo | p ∨ q; ¬p | q |
| Silogismo hipotético | p → q; q → r | p → r |

## Falácias comuns
- De p → q e **q**, concluir p. O efeito pode ter outra causa.
- De p → q e **¬p**, concluir ¬q. A segunda parte pode ocorrer por outro motivo.

## Passo a passo
1. Escreva as premissas em símbolos e considere todas V.
2. Comece pela premissa simples ou pela conjunção, que já fixa valores.
3. Leve esses valores para as outras premissas, uma por vez.
4. Confira a alternativa com os valores achados.

**Exemplo.**
- P1: Se Ana viaja, Beto assume o plantão.
- P2: Se Beto assume o plantão, Caio folga.
- P3: Caio não folga.

P3 diz que “Caio folga” é F. Para P2 ser V, “Beto assume” é F. Para P1 ser V, “Ana viaja” é F. Conclusão: Ana não viaja e Beto não assume o plantão.

## Para testar a validade
Tente montar um caso com premissas V e conclusão F. Se conseguir, o argumento é inválido. Se for impossível, é válido.

A **dedução** garante a conclusão. A **indução** parte de casos e chega a uma regra provável, sem garantia.

> Pegadinha FGV: “Se o link cai, o site para. O site parou. Logo, o link caiu.” Parece bom, mas é falácia: o site pode ter parado por outro motivo.
`,
          lacunas: [
            ['A forma “p → q; p; logo, q” é o [[modus ponens]], e a forma “p → q; ¬q; logo, ¬p” é o [[modus tollens]].', ['silogismo disjuntivo', 'silogismo hipotético', 'raciocínio indutivo']],
            ['Um argumento é [[válido]] quando não existe caso com todas as premissas verdadeiras e a conclusão [[falsa]].', ['inválido', 'indutivo', 'verdadeira', 'aberta']],
            ['Premissas: “Se chove, então a rede cai” e “A rede cai”. Concluir que chove é [[uma falácia]].', ['uma dedução válida', 'um modus ponens', 'um modus tollens']],
            ['De “A falha está na rede ou no banco” e “A falha não está na rede”, conclui-se que a falha [[está no banco]].', ['não está no banco', 'está na rede e no banco', 'pode não estar no banco']],
            ['De p → q e q → r, conclui-se [[p → r]].', ['r → p', '¬p → ¬r', 'p ∧ r', 'q → p']],
            ['Para achar a conclusão, comece pela premissa [[simples ou pela conjunção]], porque ela fixa valores de imediato.', ['condicional mais longa', 'disjunção mais longa', 'bicondicional']],
          ],
        }),
        licao({
          titulo: 'Diagramas lógicos', rotulo: 'Todo, algum e nenhum em conjuntos', incidencia: 'média', edital: ['RL18', 'RL17'],
          dicas: ['Desenhe primeiro o que é geral.', 'Tente fazer um desenho em que a conclusão falhe.'],
          resumo: `
Frases com “todo”, “algum” e “nenhum” viram desenhos de conjuntos.

| Frase | Desenho |
| Todo A é B | A fica dentro de B |
| Nenhum A é B | A e B ficam separados |
| Algum A é B | há pelo menos um elemento na parte comum |
| Algum A não é B | há pelo menos um elemento de A fora de B |

## O que pode inverter
- “Nenhum A é B” equivale a “Nenhum B é A”.
- “Algum A é B” equivale a “Algum B é A”.
- “Todo A é B” **não** autoriza “Todo B é A”. Vale a contrapositiva: quem não é B não é A.

## Passo a passo
1. Desenhe primeiro as frases com “todo” e “nenhum”.
2. Marque com um x os elementos das frases com “algum”.
3. Se o x couber em mais de uma região, nada está garantido sobre elas.
4. Aceite a conclusão só se ela valer em **todos** os desenhos possíveis.

**Exemplo 1.** Todo estagiário é estudante. Nenhum estudante é aposentado.
- Estagiários ficam dentro de estudantes, e estudantes ficam separados de aposentados.
- Conclusão: nenhum estagiário é aposentado.

**Exemplo 2.** Todo backup é cifrado. Algum arquivo é backup.
- O arquivo marcado está em backup, que está dentro de cifrado.
- Conclusão: algum arquivo é cifrado.

**Exemplo 3.** Todo analista é servidor. Algum servidor é professor.
- O servidor professor pode ser analista ou não. Existem os dois desenhos.
- Nada se conclui sobre analistas professores.

**Exemplo 4.** Nenhum A é B. Algum C é B.
- O elemento marcado está em B, logo fora de A.
- Conclusão: algum C não é A.

> Pegadinha FGV: usar um conhecimento do dia a dia para completar o desenho. Só valem as frases dadas.
`,
          lacunas: [
            ['No diagrama de “Todo A é B”, o conjunto A fica [[dentro de]] B. No de “Nenhum A é B”, os dois conjuntos ficam [[separados]].', ['em volta de', 'cruzados', 'acima de', 'iguais']],
            ['De “Todo perito é servidor” e “Nenhum servidor é terceirizado”, conclui-se que [[nenhum perito é terceirizado]].', ['algum perito é terceirizado', 'todo terceirizado é perito', 'todo servidor é perito']],
            ['Premissas: todo analista é servidor; algum servidor é professor. Quanto à frase “Algum analista é professor”, ela [[pode ser verdadeira ou falsa]].', ['é verdadeira em todos os casos', 'é falsa em todos os casos', 'contradiz as premissas']],
            ['“Nenhum A é B” equivale a “[[Nenhum B é A]]”.', ['Todo A é B', 'Algum A não é B', 'Todo B é A']],
            ['Uma conclusão só é aceita se for verdadeira em [[todos os desenhos possíveis]].', ['pelo menos um desenho possível', 'metade dos desenhos possíveis', 'apenas um dos desenhos']],
            ['De “Todo contrato é público” e “Algum documento é contrato”, conclui-se que [[algum documento é público]].', ['todo documento é público', 'nenhum documento é público', 'todo documento é contrato']],
          ],
        }),
        missao({
          titulo: 'Argumentos e diagramas', rotulo: 'O que se pode concluir', nivel: 'Difícil', dicas: ['Procure a premissa que já fixa um valor.', 'Tente derrubar cada conclusão com um contraexemplo.'],
          questoes: [
            {
              licoes: [5],
              enunciado: ['Considere verdadeiras as afirmações a seguir.', '• Se o edital sai, então Davi estuda à noite.', '• Se Davi estuda à noite, então Elisa cuida do jantar.', '• Elisa não cuida do jantar ou Fábio chega cedo.', '• Fábio não chega cedo.'],
              comando: 'É correto concluir que',
              alternativas: ['o edital sai e Davi não estuda à noite.', 'Elisa cuida do jantar ou o edital sai.', 'Davi estuda à noite ou Fábio chega cedo.', 'o edital não sai e Davi não estuda à noite.', 'Elisa cuida do jantar e Davi não estuda à noite.'],
              certa: 'D',
              porque: 'Como Fábio não chega cedo, a terceira afirmação obriga que Elisa não cuide do jantar. Então Davi não estuda à noite, e o edital não sai, por duas aplicações do modus tollens. As demais opções dependem de Elisa cuidar do jantar, de o edital sair, de Davi estudar ou de Fábio chegar cedo, e tudo isso é falso.',
            },
            {
              licoes: [5],
              enunciado: ['Sobre os cargos de quatro colegas, sabe-se que:', '• Gustavo é analista ou Helena é juíza.', '• Se Gustavo é analista, então Igor é técnico.', '• Se Helena é juíza, então Joana não é escrivã.', '• Joana é escrivã.'],
              comando: 'Com base nessas informações, conclui-se que',
              alternativas: ['Igor é técnico e Helena não é juíza.', 'Igor não é técnico e Helena é juíza.', 'Gustavo não é analista e Joana é escrivã.', 'Gustavo é analista e Helena é juíza.', 'Igor não é técnico ou Gustavo não é analista.'],
              certa: 'A',
              porque: 'Joana é escrivã, então a terceira frase só é verdadeira se Helena não é juíza. Pela primeira frase, Gustavo é analista. Pela segunda, Igor é técnico. A opção que faz Gustavo analista e Helena juíza ao mesmo tempo contraria a terceira frase, já que Joana é escrivã.',
            },
            {
              licoes: [5, 6],
              enunciado: 'A professora Lúcia apresentou cinco argumentos aos alunos de um curso para concursos.',
              comando: 'Assinale a opção que apresenta um argumento válido.',
              alternativas: ['Se chove, então o trânsito para. O trânsito para. Logo, chove.', 'Se o certificado expira, então o acesso é negado. O certificado não expira. Logo, o acesso não é negado.', 'Todo gerente tem senha-mestra. Rui tem senha-mestra. Logo, Rui é gerente.', 'Algum técnico fala inglês. Paula é técnica. Logo, Paula fala inglês.', 'Se a fila cresce, então o robô inicia. O robô não inicia. Logo, a fila não cresce.'],
              certa: 'E',
              porque: 'O argumento da fila é um modus tollens: nega a segunda parte e conclui a negação da primeira. O do trânsito afirma a segunda parte e o do certificado nega a primeira, duas falácias conhecidas. Rui pode ter a senha sem ser gerente. “Algum técnico” não garante nada sobre Paula.',
            },
            {
              licoes: [6],
              enunciado: ['Em um tribunal, são verdadeiras as afirmações:', '• Todo sistema crítico é monitorado.', '• Nenhum sistema monitorado é hospedado fora do país.', '• Alguns sistemas antigos são críticos.'],
              comando: 'É correto concluir que',
              alternativas: ['nenhum sistema antigo é hospedado fora do país.', 'todo sistema monitorado é crítico.', 'alguns sistemas antigos não são hospedados fora do país.', 'alguns sistemas antigos não são monitorados.', 'todos os sistemas críticos são antigos.'],
              certa: 'C',
              porque: 'Os sistemas antigos que são críticos também são monitorados, e por isso não estão fora do país. Isso vale para alguns, não para todos: um sistema antigo que não é crítico pode estar hospedado fora. “Todo monitorado é crítico” inverte a primeira frase, o que não é permitido.',
            },
            {
              licoes: [6],
              enunciado: ['Considere verdadeiras as frases “Nenhum estagiário assina laudos” e “Algum médico assina laudos”. Analise as conclusões a seguir.', 'I. Algum médico não é estagiário.', 'II. Nenhum médico é estagiário.', 'III. Quem assina laudos não é estagiário.'],
              comando: 'Decorre necessariamente das frases o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'O médico que assina laudos está fora do grupo dos estagiários, o que garante I. A conclusão III é a primeira frase lida no outro sentido, e “nenhum” aceita essa inversão. A conclusão II não é garantida, pois pode haver outro médico que não assina laudos e é estagiário.',
            },
            {
              licoes: [5],
              enunciado: ['O auditor Nélio quer montar um argumento válido cuja conclusão seja “A nota não é aprovada”. Ele já tem duas premissas:', '• Se a nota é aprovada, então o pagamento é feito.', '• Se o pagamento é feito, então o fornecedor entrega o equipamento.'],
              comando: 'Para que o argumento seja válido, Nélio deve acrescentar a premissa',
              alternativas: ['O fornecedor entrega o equipamento.', 'O fornecedor não entrega o equipamento.', 'O pagamento é feito.', 'Se o fornecedor entrega o equipamento, então a nota é aprovada.', 'A nota não é aprovada ou o pagamento é feito.'],
              certa: 'B',
              porque: 'As duas premissas formam uma corrente: nota aprovada leva à entrega. Se o fornecedor não entrega, o pagamento não é feito e a nota não é aprovada. Saber que houve entrega ou pagamento não permite voltar na corrente. “A nota não é aprovada ou o pagamento é feito” só repete a primeira premissa em outra forma.',
            },
            {
              licoes: [6],
              enunciado: ['Considere verdadeiras as afirmações “Todo perito é concursado” e “Algum advogado não é concursado”.', 'Em relação às frases a seguir, assinale (V) para a que decorre necessariamente dessas afirmações e (F) para a que não decorre.', '( ) Algum advogado não é perito.', '( ) Algum perito não é advogado.', '( ) Nenhum advogado é perito.'],
              comando: 'A sequência correta é',
              alternativas: ['V – F – F.', 'V – F – V.', 'V – V – F.', 'F – V – F.', 'F – F – V.'],
              certa: 'A',
              porque: 'O advogado que não é concursado não pode ser perito, pois todo perito é concursado. Isso garante a primeira frase. É possível que todos os peritos sejam advogados, o que derruba a segunda. Nada impede que outro advogado seja concursado e perito, o que derruba a terceira.',
            },
            {
              licoes: [5, 2],
              enunciado: ['A operadora Yara monitora quatro serviços, A, B, C e D. Cada um deles está ativo ou inativo. Ela sabe que:', '• A está ativo se, e somente se, B está ativo.', '• Ou B está ativo, ou C está ativo, mas não ambos.', '• Se D não está ativo, então C está ativo.', '• D não está ativo.'],
              comando: 'O número de serviços ativos é',
              alternativas: ['0.', '1.', '2.', '3.', '4.'],
              certa: 'B',
              porque: 'D está inativo, então a condicional obriga C a estar ativo. Pela disjunção exclusiva, B está inativo. Pela bicondicional, A tem o mesmo valor de B e também está inativo. Só C está ativo. Quem trata a disjunção como inclusiva admite A e B ativos também e chega a 3.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Números, porcentagem e equações', tituloCurto: 'Números',
      fases: [
        licao({
          titulo: 'Conjuntos numéricos e operações', rotulo: 'Conjuntos numéricos', incidencia: 'alta', edital: ['RL1', 'RL18'],
          dicas: ['Em problema de grupos, preencha a parte comum primeiro.', 'Liste os primeiros elementos de cada conjunto.'],
          resumo: `
## Os conjuntos
| Conjunto | O que contém |
| ℕ naturais | 0, 1, 2, 3… |
| ℤ inteiros | os naturais e os negativos: −2, −1, 0, 1… |
| ℚ racionais | tudo o que é fração de inteiros: 3/4, 0,5, 0,333… |
| Irracionais | decimais infinitas sem período: √2, π |
| ℝ reais | racionais e irracionais |

Cada natural é inteiro, cada inteiro é racional e cada racional é real. Dízima periódica é racional: 0,777… = 7/9 e 0,1212… = 12/99.

## Operações
- **A ∪ B**: está em A ou em B.
- **A ∩ B**: está em A e em B.
- **A − B**: está em A e não está em B. A ordem importa.

Para dois conjuntos: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

## Problema de grupos, passo a passo
1. Comece pela parte comum.
2. Tire a parte comum de cada total para achar o “só A” e o “só B”.
3. Some as regiões e compare com o total de pessoas.

**Exemplo.** Em 40 pessoas, 25 leem o edital, 20 fazem simulados e 8 fazem as duas coisas.
- Só edital: 25 − 8 = 17. Só simulados: 20 − 8 = 12.
- Ao menos uma: 17 + 8 + 12 = 37. Nenhuma: 40 − 37 = 3.

Com três conjuntos, comece pela região comum aos três e vá para fora.

## MMC e MDC
- **MMC**: menor múltiplo comum. Serve para saber quando ciclos voltam a coincidir. Os múltiplos comuns de 4 e 6 são os múltiplos de 12.
- **MDC**: maior divisor comum. Serve para dividir em partes iguais do maior tamanho possível, sem sobra. O MDC de 18 e 30 é 6.

**Exemplo.** Múltiplos de 4 que são múltiplos de 6 e não são de 24: são 12, 36, 60… Deixam resto 12 na divisão por 24.

> Pegadinha FGV: chamar toda raiz de irracional. √16 = 4 é natural. Outra: contar a parte comum duas vezes ao somar os grupos.
`,
          lacunas: [
            ['A dízima periódica 0,333… é um número [[racional]], e √2 é um número [[irracional]].', ['natural', 'inteiro', 'primo']],
            ['A interseção dos múltiplos positivos de 4 com os múltiplos positivos de 6 é o conjunto dos múltiplos positivos de [[12]].', ['2', '10', '24', '36']],
            ['Para dois conjuntos, n(A ∪ B) = n(A) + n(B) [[− n(A ∩ B)]].', ['+ n(A ∩ B)', '− n(A ∪ B)', '× n(A ∩ B)']],
            ['Em um grupo de 50 pessoas, 28 usam Java, 19 usam Python e 7 usam as duas linguagens. Usam só Java [[21]] pessoas, e [[10]] pessoas não usam nenhuma das duas.', ['3', '12', '35', '40']],
            ['O conjunto A − B reúne os elementos que estão [[em A e não em B]].', ['em B e não em A', 'em A e em B', 'em A ou em B', 'fora de A e de B']],
            ['Para cortar cabos de 24 m e 36 m em pedaços iguais, do maior tamanho possível e sem sobra, use o [[MDC]], que dá pedaços de [[12 m]].', ['MMC', '6 m', '72 m', '18 m']],
          ],
        }),
        licao({
          titulo: 'Razão, proporção e regra de três', rotulo: 'Proporção e regra de três', incidencia: 'alta', edital: ['RL2', 'RL3'],
          dicas: ['Pergunte: se uma grandeza cresce, a outra cresce ou diminui?', 'Troque a proporção por múltiplos de k.'],
          resumo: `
**Razão** é uma divisão: 12 para 20 é 12/20 = 3/5. **Proporção** é a igualdade de duas razões: 3/5 = 12/20, e os produtos cruzados são iguais (3 × 20 = 5 × 12).

## Método do k
Se a razão entre homens e mulheres é 3/5, escreva homens = 3k e mulheres = 5k. Com 64 pessoas, 8k = 64, k = 8: são 24 homens e 40 mulheres.

## Divisão proporcional
- **Direta** a 3, 4 e 5: as partes são 3k, 4k e 5k. Para dividir 1.200: 12k = 1.200, k = 100. Partes: 300, 400 e 500.
- **Inversa** a 2 e 3: use 1/2 e 1/3. Multiplique pelo MMC (6) e fique com 3 e 2. Quem tem o número menor recebe mais.

## Regra de três simples
1. Monte duas colunas, uma por grandeza.
2. Decida se são diretas (crescem juntas) ou inversas (uma cresce, a outra cai).
3. Direta: iguale as razões. Inversa: iguale os produtos.

**Exemplo inverso.** 4 técnicos levam 15 dias. Com 6 técnicos: 4 × 15 = 6 × x, x = 10 dias.

## Regra de três composta
Calcule o rendimento por unidade de trabalho.

**Exemplo.** 6 analistas, 8 h por dia, fazem 240 análises em 10 dias. Em quantos dias 4 analistas, a 6 h por dia, fazem 180?
1. Horas gastas: 6 × 8 × 10 = 480 horas.
2. Cada análise custa 480/240 = 2 horas.
3. 180 análises custam 360 horas.
4. A nova equipe faz 4 × 6 = 24 horas por dia: 360/24 = 15 dias.

## Trabalho conjunto
Some as frações feitas por hora. Uma máquina faz em 6 h e outra em 3 h: 1/6 + 1/3 = 1/2 por hora. Juntas, terminam em 2 h.

> Pegadinha FGV: montar como direta uma relação inversa. Mais gente trabalhando não pode dar mais dias.
`,
          lacunas: [
            ['Na mesma tarefa, mais servidores significam menos dias: as grandezas são [[inversamente]] proporcionais. Mais horas de trabalho geram mais páginas digitalizadas: as grandezas são [[diretamente]] proporcionais.', ['igualmente', 'raramente', 'parcialmente']],
            ['Dividindo 900 em partes diretamente proporcionais a 2, 3 e 4, a maior parte é [[400]].', ['100', '200', '300', '450']],
            ['Se 5 técnicos atendem uma fila em 12 dias, 6 técnicos, no mesmo ritmo, atendem a mesma fila em [[10]] dias.', ['8', '11', '14', '15']],
            ['A razão entre homens e mulheres é 2/7 e o grupo tem 72 pessoas. São [[16]] homens e [[56]] mulheres.', ['14', '20', '36', '52']],
            ['Uma máquina faz o serviço em 12 horas e outra faz em 6 horas. Juntas, elas terminam em [[4]] horas.', ['3', '8', '9', '18']],
            ['Ao dividir 100 em partes inversamente proporcionais a 2 e 3, quem tem o número 2 recebe [[60]] e quem tem o número 3 recebe [[40]].', ['20', '30', '50', '80']],
          ],
        }),
        missao({
          titulo: 'Conjuntos e proporções', rotulo: 'Grupos, razões e regra de três', nivel: 'Fácil', dicas: ['Preencha a parte comum antes das outras.', 'Defina se a relação é direta ou inversa.'],
          questoes: [
            {
              licoes: [7],
              enunciado: ['Considere os conjuntos:', 'A: múltiplos inteiros e positivos de 6.', 'B: múltiplos inteiros e positivos de 9.'],
              comando: 'O número de elementos de A ∩ B que são menores que 200 é',
              alternativas: ['3.', '11.', '22.', '33.', '44.'],
              certa: 'B',
              porque: 'Os múltiplos comuns de 6 e 9 são os múltiplos do MMC, que é 18. De 18 até 198 há 198/18 = 11 números. Usar 54, que é 6 × 9, em vez do MMC dá 3. O valor 33 conta só os múltiplos de 6, e 44 é o tamanho da união.',
            },
            {
              licoes: [7],
              enunciado: 'Dos 90 servidores de um fórum, 54 fizeram o curso de segurança da informação, 47 fizeram o curso de LGPD e 12 não fizeram nenhum dos dois.',
              comando: 'O número de servidores que fizeram exatamente um desses cursos é',
              alternativas: ['23.', '31.', '43.', '55.', '78.'],
              certa: 'D',
              porque: 'Fizeram ao menos um curso 90 − 12 = 78 pessoas. A parte comum é 54 + 47 − 78 = 23. Então 31 fizeram só segurança e 24 fizeram só LGPD, num total de 55. O valor 23 é o dos dois cursos, e 78 é o de ao menos um.',
            },
            {
              licoes: [7],
              enunciado: ['A respeito dos números reais, analise as afirmativas a seguir.', 'I. O número 0,121212… é racional.', 'II. O produto de √50 por √2 é irracional.', 'III. A soma de dois números irracionais pode ser racional.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.'],
              certa: 'D',
              porque: 'A dízima 0,121212… é igual a 12/99, logo é racional. O produto √50 × √2 é √100 = 10, um número natural, o que derruba II. Em III, basta um exemplo: √2 + (−√2) = 0, que é racional.',
            },
            {
              licoes: [8],
              enunciado: 'Um tribunal vai dividir R$ 78.000,00 entre três núcleos de TI, em partes inversamente proporcionais ao tempo médio de atendimento de cada um. Os tempos são de 2 horas no núcleo Norte, 3 horas no núcleo Sul e 4 horas no núcleo Leste.',
              comando: 'O valor que o núcleo Norte vai receber é',
              alternativas: ['R$ 18.000,00.', 'R$ 24.000,00.', 'R$ 26.000,00.', 'R$ 30.000,00.', 'R$ 36.000,00.'],
              certa: 'E',
              porque: 'As partes são proporcionais a 1/2, 1/3 e 1/4. Multiplicando por 12, ficam 6, 4 e 3, com soma 13. Cada parte vale 78.000/13 = 6.000, e o Norte recebe 6 × 6.000 = 36.000. Os valores 24.000 e 18.000 são os dos núcleos Sul e Leste. Dividir por três partes iguais daria 26.000.',
            },
            {
              licoes: [8],
              enunciado: 'Uma equipe de 8 pessoas, trabalhando 6 horas por dia, digitalizou 36.000 páginas em 15 dias. Uma nova equipe de 10 pessoas, com o mesmo rendimento e 8 horas de trabalho por dia, vai digitalizar 48.000 páginas.',
              comando: 'O número de dias necessários para a nova equipe é',
              alternativas: ['9.', '10.', '12.', '15.', '20.'],
              certa: 'C',
              porque: 'A primeira equipe gastou 8 × 6 × 15 = 720 horas de trabalho, o que dá 50 páginas por hora. Para 48.000 páginas são 960 horas. A nova equipe soma 10 × 8 = 80 horas por dia, então precisa de 960/80 = 12 dias. O valor 9 aparece quando se esquece que a quantidade de páginas aumentou.',
            },
            {
              licoes: [8],
              enunciado: 'Com um consumo de 350 folhas por dia, o estoque de papel de uma secretaria dura 24 dias. O consumo vai subir para 420 folhas por dia.',
              comando: 'Com o novo consumo, o mesmo estoque vai durar',
              alternativas: ['20 dias.', '22 dias.', '26 dias.', '28 dias.', '30 dias.'],
              certa: 'A',
              porque: 'O estoque é de 350 × 24 = 8.400 folhas. Com 420 por dia, dura 8.400/420 = 20 dias. As grandezas são inversas: se o consumo aumenta, a duração tem de diminuir. Por isso, qualquer resposta acima de 24 dias pode ser descartada de início.',
            },
            {
              licoes: [8],
              enunciado: 'Em um arquivo, a razão entre o número de processos físicos e o de processos digitais é 2/7. Há 600 processos digitais a mais do que físicos.',
              comando: 'O número total de processos desse arquivo é',
              alternativas: ['240.', '840.', '1.080.', '1.200.', '1.350.'],
              certa: 'C',
              porque: 'Escreva físicos = 2k e digitais = 7k. A diferença é 5k = 600, então k = 120. O total é 9k = 1.080. Os valores 240 e 840 são, nessa ordem, o de físicos e o de digitais, e não o total.',
            },
            {
              licoes: [7],
              enunciado: 'Em um servidor, o backup roda a cada 12 horas, a verificação de vírus a cada 18 horas e a sincronização a cada 8 horas. As três rotinas rodaram juntas à meia-noite, no início de uma segunda-feira.',
              comando: 'As três rotinas vão rodar juntas de novo, pela primeira vez, depois de',
              alternativas: ['36 horas.', '72 horas.', '144 horas.', '216 horas.', '1.728 horas.'],
              certa: 'B',
              porque: 'O intervalo é o MMC de 12, 18 e 8, que é 72. Em 36 horas coincidem o backup e a verificação de vírus, mas 36 não é múltiplo de 8. Em 144 e 216 horas elas também coincidem, só que não pela primeira vez. O valor 1.728 é o produto dos três números.',
            },
          ],
        }),
        licao({
          titulo: 'Porcentagem e juros', rotulo: 'Porcentagem e juros', incidencia: 'alta', edital: ['RL4', 'RL5'],
          dicas: ['Transforme cada variação em um fator.', 'Pergunte: porcentagem de qual total?'],
          resumo: `
x% é x/100. Para achar 30% de 250: 0,30 × 250 = 75.

## Fatores
| Variação | Multiplique por |
| aumento de 20% | 1,20 |
| desconto de 20% | 0,80 |
| aumento de 5% | 1,05 |

Em variações seguidas, **multiplique os fatores**. Subir 20% e depois cair 20%: 1,20 × 0,80 = 0,96, queda de 4%.

Para voltar ao **valor original**, divida pelo fator. Se um preço com 20% de desconto é R$ 80,00, o original é 80/0,80 = R$ 100,00.

## Variação percentual
Variação = (novo − antigo) / antigo. De 50 para 60: 10/50 = 20%.

**Ponto percentual** é a diferença simples entre duas taxas. De 20% para 30% são 10 pontos percentuais, mas o crescimento é de 10/20 = 50%.

## Porcentagem de porcentagem
**Exemplo.** Em uma equipe, 70% são analistas, e 20% dos analistas são gestores. Gestores analistas: 0,20 × 0,70 = 0,14, ou 14% da equipe.

## Juros
C é o capital, i é a taxa, t é o tempo e M é o montante.
- **Simples**: J = C × i × t. A taxa incide só sobre o capital.
- **Compostos**: M = C × (1 + i)ᵗ. A taxa incide sobre o montante do período anterior.

**Exemplo.** C = R$ 1.000,00, i = 10% ao mês, t = 3 meses.
- Simples: J = 1.000 × 0,10 × 3 = 300. M = R$ 1.300,00.
- Compostos: M = 1.000 × 1,1³ = R$ 1.331,00.

Em um único período, os dois regimes dão o mesmo resultado.

## Passo a passo
1. Ponha taxa e tempo na mesma unidade: ao mês com meses, ao ano com anos.
2. Troque a porcentagem por decimal.
3. Veja se a pergunta pede o juro ou o montante.

> Pegadinha FGV: somar porcentagens seguidas. Dois aumentos de 10% dão 21%, porque 1,10 × 1,10 = 1,21.
`,
          lacunas: [
            ['Para aumentar um valor em 30%, multiplique por [[1,30]]. Para dar desconto de 30%, multiplique por [[0,70]].', ['0,30', '1,03', '0,97', '1,70']],
            ['Um aumento de 30% seguido de um desconto de 30% resulta em queda de [[9%]].', ['3%', '6%', '15%', '60%']],
            ['Um produto com 25% de desconto custa R$ 150,00. O preço original era R$ [[200,00]].', ['112,50', '175,00', '187,50', '225,00']],
            ['R$ 2.000,00 a juros simples de 3% ao mês, por 5 meses, rendem R$ [[300,00]] de juros.', ['30,00', '60,00', '318,55', '2.300,00']],
            ['R$ 1.000,00 a juros compostos de 20% ao mês formam, em 2 meses, o montante de R$ [[1.440,00]].', ['1.200,00', '1.400,00', '1.040,00', '1.728,00']],
            ['Se uma taxa passa de 40% para 50%, ela sobe [[10 pontos percentuais]], o que representa um crescimento de [[25%]].', ['10%', '20%', '50 pontos percentuais', '90%']],
          ],
        }),
        licao({
          titulo: 'Equações, sistemas e idades', rotulo: 'Equações e problemas de idades', incidencia: 'alta', edital: ['RL6', 'RL19'],
          dicas: ['Escreva tudo em função de uma só pessoa.', 'O tempo passa igual para todos.'],
          resumo: `
## Equação do 1º grau
Isole a incógnita. 3x + 5 = 20 → 3x = 15 → x = 5.

## Equação do 2º grau
Em ax² + bx + c = 0, calcule Δ = b² − 4ac. Depois, x = (−b ± √Δ) / 2a.
- Δ > 0: duas raízes reais diferentes.
- Δ = 0: duas raízes reais iguais.
- Δ < 0: nenhuma raiz real.

A soma das raízes é −b/a e o produto é c/a.

**Exemplo.** x² − 7x + 10 = 0. Δ = 49 − 40 = 9. x = (7 ± 3)/2, ou seja, 5 e 2.

## Sistemas
- **Substituição**: isole uma incógnita e troque na outra equação.
- **Adição**: some as equações para eliminar uma incógnita.

**Exemplo.** x + y = 20 e x − y = 6. Somando: 2x = 26, x = 13 e y = 7.

## Problema de idades, passo a passo
1. Escolha a pessoa mais citada e chame a idade dela de x.
2. Escreva as outras idades em função de x.
3. Se houver passado ou futuro, some ou subtraia os mesmos anos **para todos**.
4. Monte a equação, resolva e confira no texto.
5. Releia a pergunta: ela pede a idade de quem, e em que ano?

**Exemplo 1.** Hoje Marta tem o triplo da idade de Nilo. Daqui a 10 anos, terá o dobro.
- Hoje: Nilo x, Marta 3x. Daqui a 10 anos: x + 10 e 3x + 10.
- 3x + 10 = 2(x + 10) → x = 10. Nilo tem 10 anos e Marta tem 30.

**Exemplo 2.** Três irmãos somam 51 anos. Bia tem 3 a mais que Ari, e Caio tem 6 a mais que Bia.
- Ari x, Bia x + 3, Caio x + 9. Soma: 3x + 12 = 51 → x = 13.
- Ari tem 13, Bia tem 16 e Caio tem 22.

A diferença entre duas idades é constante.

> Pegadinha FGV: somar os anos só para uma pessoa, ou parar no valor de x quando a pergunta é sobre outra idade.
`,
          lacunas: [
            ['Em ax² + bx + c = 0, a soma das raízes é [[−b/a]] e o produto das raízes é [[c/a]].', ['b/a', '−c/a', 'a/c']],
            ['A equação do 2º grau tem duas raízes reais diferentes quando Δ é [[positivo]] e não tem raiz real quando Δ é [[negativo]].', ['zero', 'ímpar', 'par']],
            ['Hoje a idade de Rosa é o quádruplo da idade de Téo. Daqui a 12 anos, será o dobro. Hoje Téo tem [[6]] anos e Rosa tem [[24]] anos.', ['8', '10', '32', '48']],
            ['As raízes de x² − 8x + 15 = 0 são 3 e [[5]].', ['2', '4', '7', '12']],
            ['Se x + y = 30 e x − y = 8, então x vale [[19]] e y vale [[11]].', ['12', '15', '18', '22']],
            ['Com o passar dos anos, a diferença entre as idades de duas pessoas [[não muda]].', ['aumenta', 'diminui', 'dobra a cada década']],
          ],
        }),
        missao({
          titulo: 'Porcentagem, juros e equações', rotulo: 'Dinheiro, taxas e idades', nivel: 'Médio', dicas: ['Use fatores em vez de somar porcentagens.', 'Confira o resultado no texto do problema.'],
          questoes: [
            {
              licoes: [9],
              enunciado: 'O valor mensal de um contrato de suporte foi reajustado em 25%. Após negociação, a empresa deu desconto de 12% sobre o valor já reajustado, e a mensalidade ficou em R$ 88.000,00.',
              comando: 'Antes do reajuste, a mensalidade era de',
              alternativas: ['R$ 76.000,00.', 'R$ 77.440,00.', 'R$ 78.000,00.', 'R$ 80.000,00.', 'R$ 82.500,00.'],
              certa: 'D',
              porque: 'Os fatores são 1,25 e 0,88, e o produto é 1,10. O valor original é 88.000/1,10 = 80.000. Aplicar o desconto de 12% sobre 88.000 dá 77.440, mas esse valor já incluía o desconto. Somar 25% e subtrair 12% trataria as duas taxas como se incidissem sobre a mesma base.',
            },
            {
              licoes: [9],
              enunciado: 'Em uma secretaria, 60% dos servidores são mulheres. Estão em teletrabalho 40% das mulheres e 25% dos homens, num total de 51 pessoas.',
              comando: 'O número de homens que não estão em teletrabalho é',
              alternativas: ['15.', '36.', '45.', '54.', '60.'],
              certa: 'C',
              porque: 'Estão em teletrabalho 0,40 × 60% + 0,25 × 40% = 24% + 10% = 34% do total. Se 34% são 51 pessoas, o total é 150. Há 60 homens, e 75% deles não estão em teletrabalho: 45. Os homens em teletrabalho são 15, as mulheres em teletrabalho são 36 e as que não estão são 54.',
            },
            {
              licoes: [9],
              enunciado: 'Um capital de R$ 8.000,00 pode ser aplicado por 3 meses, à taxa de 5% ao mês, em regime de juros simples ou de juros compostos.',
              comando: 'A diferença entre os montantes obtidos nos dois regimes é de',
              alternativas: ['R$ 61,00.', 'R$ 120,00.', 'R$ 400,00.', 'R$ 1.200,00.', 'R$ 1.261,00.'],
              certa: 'A',
              porque: 'Nos juros simples, o rendimento é 8.000 × 0,05 × 3 = 1.200, e o montante é 9.200. Nos compostos, o montante é 8.000 × 1,05³ = 9.261. A diferença é 61. Os valores 1.200 e 1.261 são os juros de cada regime, e 400 é o juro do primeiro mês.',
            },
            {
              licoes: [10],
              enunciado: ['A soma das idades de Otávio, Priscila e Téo é, hoje, 86 anos. Sabe-se que:', '• Otávio é 4 anos mais velho que Priscila;', '• daqui a 6 anos, a idade de Priscila será o dobro da idade de Téo.'],
              comando: 'Quando Téo completar 18 anos, a idade de Priscila será',
              alternativas: ['28 anos.', '32 anos.', '34 anos.', '36 anos.', '38 anos.'],
              certa: 'E',
              porque: 'Chame a idade atual de Téo de x. Daqui a 6 anos, Priscila terá 2(x + 6), então hoje ela tem 2x + 6, e Otávio tem 2x + 10. A soma é 5x + 16 = 86, logo x = 14. Priscila tem 34 anos hoje. Téo faz 18 daqui a 4 anos, quando ela terá 38. O valor 36 supõe que ela já teria o dobro da idade de Téo, mas isso só ocorre 2 anos depois.',
            },
            {
              licoes: [10],
              enunciado: 'A servidora Mônica comprou 20 itens, entre cabos de R$ 15,00 e adaptadores de R$ 40,00, e gastou R$ 500,00.',
              comando: 'O número de adaptadores comprados foi',
              alternativas: ['8.', '9.', '10.', '12.', '14.'],
              certa: 'A',
              porque: 'Se todos os itens fossem cabos, o gasto seria 20 × 15 = 300. Faltam 200, e cada troca de cabo por adaptador soma 25. São 200/25 = 8 adaptadores. O valor 12 é o número de cabos. Conferindo: 12 × 15 + 8 × 40 = 180 + 320 = 500.',
            },
            {
              licoes: [10],
              enunciado: 'A sala retangular de um datacenter tem 84 m² de área, e o comprimento supera a largura em 5 m.',
              comando: 'O perímetro dessa sala, em metros, é',
              alternativas: ['14.', '19.', '24.', '31.', '38.'],
              certa: 'E',
              porque: 'Com largura x, temos x(x + 5) = 84, ou x² + 5x − 84 = 0. Δ = 25 + 336 = 361, cuja raiz é 19. A solução positiva é x = (−5 + 19)/2 = 7. As medidas são 7 m e 12 m, e o perímetro é 2 × 19 = 38. O valor 19 é só a soma de dois lados.',
            },
            {
              licoes: [10],
              enunciado: 'Há 6 anos, a idade de Sônia era o triplo da idade de Tiago. Hoje, a soma das duas idades é 52 anos.',
              comando: 'Hoje, a idade de Sônia é',
              alternativas: ['30 anos.', '36 anos.', '38 anos.', '39 anos.', '40 anos.'],
              certa: 'B',
              porque: 'Há 6 anos, a soma era 52 − 12 = 40. Naquela época, Tiago tinha x e Sônia tinha 3x, então 4x = 40 e x = 10. Sônia tinha 30 e hoje tem 36. O valor 30 é a idade no passado. O valor 39 aparece quando se aplica o triplo às idades de hoje.',
            },
            {
              licoes: [9],
              enunciado: 'Em janeiro, 80 dos 200 chamados de uma central foram resolvidos no prazo. Em fevereiro, foram 150 dos 250 chamados.',
              comando: 'Sobre a taxa de chamados resolvidos no prazo, é correto afirmar que ela aumentou',
              alternativas: ['20%, o que corresponde a 50 pontos percentuais.', '20 pontos percentuais, o que corresponde a um crescimento de 50%.', '50 pontos percentuais, o que corresponde a um crescimento de 25%.', '20 pontos percentuais, o que corresponde a um crescimento de 20%.', '70 pontos percentuais, o que corresponde a um crescimento de 87,5%.'],
              certa: 'B',
              porque: 'A taxa foi de 80/200 = 40% para 150/250 = 60%. A diferença simples é de 20 pontos percentuais. Em relação à taxa inicial, o crescimento é de 20/40 = 50%. O valor 87,5% compara 150 com 80 chamados, sem levar em conta que o total também mudou.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Funções, sequências e matrizes', tituloCurto: 'Funções',
      fases: [
        licao({
          titulo: 'Inequações e funções', rotulo: 'Inequações e funções', incidencia: 'média', edital: ['RL6', 'RL7'],
          dicas: ['Separe a parte fixa da parte que varia.', 'Cuidado ao dividir por número negativo.'],
          resumo: `
## Inequações
Resolva como equação, com uma diferença: ao multiplicar ou dividir por número **negativo**, inverta o sinal da desigualdade.

−3x + 12 > 0 → −3x > −12 → x < 4.

No 2º grau, ache as raízes e estude o sinal. Com a > 0, a expressão é **negativa entre as raízes** e positiva fora delas. Em x² − 6x + 8 < 0, as raízes são 2 e 4, e a solução é 2 < x < 4.

## Função afim: f(x) = ax + b
- **a** é a taxa: quanto f muda quando x aumenta 1.
- **b** é o valor fixo: f(0).
- Com dois pontos, a = (variação de f) / (variação de x).

**Exemplo.** f(1) = 7 e f(4) = 16. a = 9/3 = 3. Como 7 = 3 × 1 + b, b = 4. f(x) = 3x + 4.

## Comparar dois planos
1. Escreva o custo de cada um.
2. Monte a inequação com o que se pede.
3. Isole x e leia o resultado.

**Exemplo.** Plano A: 50 + 2x. Plano B: 20 + 5x. A é mais barato quando 50 + 2x < 20 + 5x → 30 < 3x → x > 10.

## Função quadrática: f(x) = ax² + bx + c
O gráfico é uma parábola. O vértice tem x = −b/2a.
- a < 0: concavidade para baixo e valor **máximo** no vértice.
- a > 0: concavidade para cima e valor **mínimo** no vértice.

**Exemplo.** f(x) = −x² + 6x + 1. O vértice está em x = −6/(−2) = 3, e o máximo é f(3) = −9 + 18 + 1 = 10.

## Função composta e exponencial
Em f(g(x)), calcule g primeiro e aplique f ao resultado. Se algo dobra a cada período, f(t) = inicial × 2ᵗ.

> Pegadinha FGV: tratar função afim como proporção. Se há parte fixa, dobrar x não dobra f(x). Outra: responder o x do vértice quando a pergunta é o valor máximo.
`,
          lacunas: [
            ['Ao multiplicar os dois lados de uma desigualdade por um número negativo, o sinal [[se inverte]].', ['se mantém', 'vira igualdade', 'desaparece']],
            ['A solução de −2x + 6 < 0 é [[x > 3]].', ['x < 3', 'x > −3', 'x < −3']],
            ['Em f(x) = ax² + bx + c, com a < 0, a função tem um valor [[máximo]], que ocorre em x = [[−b/2a]].', ['mínimo', 'b/2a', '−c/a', '−b/a']],
            ['Um plano cobra R$ 40,00 fixos mais R$ 3,00 por gigabyte. O custo de x gigabytes é f(x) = [[3x + 40]].', ['40x + 3', '43x', '3x − 40']],
            ['Se f(x) = 2x + 1 e g(x) = x², então f(g(3)) = [[19]] e g(f(3)) = [[49]].', ['13', '18', '37', '63']],
            ['A desigualdade x² − 5x + 6 < 0 vale para x [[entre 2 e 3]].', ['menor que 2', 'maior que 3', 'menor que 2 ou maior que 3']],
          ],
        }),
        licao({
          titulo: 'Sequências e matrizes', rotulo: 'Sequências, matrizes, determinante', incidencia: 'média', edital: ['RL8', 'RL9'],
          dicas: ['Descubra se a sequência soma, multiplica ou se repete.', 'Em matriz, a linha vem antes da coluna.'],
          resumo: `
## Padrão que se repete
1. Conte o tamanho do ciclo.
2. Divida a posição pelo tamanho.
3. O **resto** indica o lugar no ciclo. Resto 0 é o último elemento.

**Exemplo.** T, J, P, B, T, J, P, B… Posição 2026: 2026 = 4 × 506 + 2. O resto 2 indica a letra J.

## Progressões
| Tipo | Termo de posição n | Soma dos n primeiros |
| PA, razão r | a₁ + (n − 1) × r | (a₁ + aₙ) × n / 2 |
| PG, razão q | a₁ × qⁿ⁻¹ | a₁ × (qⁿ − 1) / (q − 1) |

Na soma da PG, q é diferente de 1.

**Exemplo de PA.** 4, 7, 10… O 10º termo é 4 + 9 × 3 = 31. A soma dos 10 é (4 + 31) × 10 / 2 = 175.

**Exemplo de PG.** 5, 10, 20… O 6º termo é 5 × 2⁵ = 160.

## Matrizes
O elemento aᵢⱼ está na linha i e na coluna j. Matriz 2×3 tem 2 linhas e 3 colunas.

**Produto.** Só existe A × B se o número de colunas de A for igual ao de linhas de B. Uma 2×3 vezes uma 3×4 dá uma 2×4. Cada elemento é linha de A vezes coluna de B:

\`\`\`
A = [1  2]    B = [5  0]
    [3  4]        [1  2]

linha 1 de A × coluna 1 de B: 1×5 + 2×1 = 7
linha 2 de A × coluna 1 de B: 3×5 + 4×1 = 19
\`\`\`

Em geral, A × B é diferente de B × A.

## Determinante 2×2
Diagonal principal menos diagonal secundária. Em A, acima: 1×4 − 2×3 = −2.

Uma matriz quadrada tem inversa quando o determinante é **diferente de zero**.

Na 3×3, use a regra de Sarrus: repita as duas primeiras colunas, some os três produtos no sentido da diagonal principal e subtraia os três no outro sentido.

> Pegadinha FGV: usar n em vez de n − 1. O 10º termo da PA soma a razão 9 vezes, não 10.
`,
          lacunas: [
            ['Na PA 5, 8, 11…, o termo de posição 20 é [[62]].', ['57', '60', '65', '100']],
            ['Na PG 3, 6, 12…, a razão é [[2]] e o sexto termo é [[96]].', ['4', '36', '48', '192']],
            ['Hoje é segunda-feira. Daqui a 100 dias, será [[quarta-feira]].', ['terça-feira', 'quinta-feira', 'sexta-feira', 'domingo']],
            ['O determinante da matriz de linhas (4, 3) e (2, 5) é [[14]].', ['7', '22', '26', '−7']],
            ['O produto de uma matriz 2×3 por uma matriz 3×4 existe e tem ordem [[2×4]].', ['4×2', '3×3', '2×3', '3×4']],
            ['Uma matriz quadrada tem inversa quando o seu determinante é [[diferente de zero]].', ['igual a zero', 'igual ao número de linhas', 'menor que o número de colunas']],
          ],
        }),
        missao({
          titulo: 'Funções, sequências e matrizes', rotulo: 'Padrões, custos e tabelas', nivel: 'Médio', dicas: ['Ache a regra antes de fazer contas grandes.', 'Confira o que é pedido: posição, valor ou soma.'],
          questoes: [
            {
              licoes: [11],
              enunciado: 'Uma empresa oferece dois planos de suporte. O plano A custa R$ 200,00 fixos mais R$ 2,00 por hora de atendimento. O plano B custa R$ 80,00 fixos mais R$ 5,00 por hora de atendimento.',
              comando: 'O plano A é mais barato que o plano B se, e somente se, o número de horas de atendimento é',
              alternativas: ['menor que 40.', 'menor que 60.', 'maior que 17.', 'maior que 40.', 'maior que 60.'],
              certa: 'D',
              porque: 'A condição é 200 + 2h < 80 + 5h, que leva a 120 < 3h e h > 40. Com 40 horas, os dois custam R$ 280,00. Abaixo disso, o plano B vence, porque a parte fixa é menor. Entre 17 e 40 horas o plano A ainda é mais caro, e entre 40 e 60 ele já é mais barato.',
            },
            {
              licoes: [11],
              enunciado: 'O número de requisições por segundo que um servidor atende é dado por f(x) = −x² + 12x + 20, em que x é o número de processos ativos, de 0 a 12.',
              comando: 'O maior número de requisições por segundo que esse servidor atende é',
              alternativas: ['6.', '12.', '20.', '36.', '56.'],
              certa: 'E',
              porque: 'Como o coeficiente de x² é negativo, o vértice é ponto de máximo. Ele ocorre em x = −12/(−2) = 6. O valor máximo é f(6) = −36 + 72 + 20 = 56. O número 6 é a quantidade de processos, e não a de requisições. O valor 36 esquece a parte fixa de 20.',
            },
            {
              licoes: [11],
              enunciado: 'Um disco de 500 GB já tem 140 GB ocupados. A analista Joice vai gravar nele cópias de segurança de 45 GB cada uma e precisa manter pelo menos 60 GB livres.',
              comando: 'O número máximo de cópias que Joice pode gravar é',
              alternativas: ['6.', '7.', '8.', '9.', '11.'],
              certa: 'A',
              porque: 'O espaço livre após n cópias é 500 − 140 − 45n, que deve ser maior ou igual a 60. Logo, 45n ≤ 300 e n ≤ 6,66…, ou seja, no máximo 6. Com 7 cópias sobrariam só 45 GB. Com 8, o disco ficaria cheio, sem a reserva de 60 GB.',
            },
            {
              licoes: [11],
              enunciado: 'O tempo de processamento de um lote, em segundos, é uma função afim do número de arquivos. Um lote com 2 arquivos leva 11 segundos, e um lote com 5 arquivos leva 20 segundos.',
              comando: 'Um lote com 10 arquivos leva',
              alternativas: ['29 segundos.', '32 segundos.', '35 segundos.', '40 segundos.', '55 segundos.'],
              certa: 'C',
              porque: 'A taxa é (20 − 11)/(5 − 2) = 3 segundos por arquivo. De 11 = 3 × 2 + b vem b = 5, o tempo fixo. Então f(10) = 3 × 10 + 5 = 35. Dobrar os 20 segundos do lote de 5 arquivos dá 40, mas isso conta o tempo fixo duas vezes. O mesmo erro, a partir do lote de 2 arquivos, dá 55.',
            },
            {
              licoes: [12],
              enunciado: 'Um painel luminoso pisca em um padrão de seis cores que se repete sempre na mesma ordem: verde, azul, azul, amarelo, branco, vermelho.',
              comando: 'Nas primeiras 2027 piscadas, o número de vezes em que o painel pisca em azul é',
              alternativas: ['337.', '674.', '675.', '676.', '1.013.'],
              certa: 'D',
              porque: 'Como 2027 = 6 × 337 + 5, há 337 ciclos completos, com 2 azuis cada um: 674. As 5 piscadas restantes são verde, azul, azul, amarelo e branco, com mais 2 azuis. O total é 676. Parar em 674 esquece o ciclo incompleto.',
            },
            {
              licoes: [12],
              enunciado: 'No primeiro dia de um mutirão, a equipe julgou 12 processos. A cada dia seguinte, julgou 5 processos a mais do que no dia anterior.',
              comando: 'Ao fim de 15 dias, o total de processos julgados foi',
              alternativas: ['623.', '705.', '780.', '792.', '1.230.'],
              certa: 'B',
              porque: 'É uma PA com primeiro termo 12 e razão 5. O 15º termo é 12 + 14 × 5 = 82. A soma é (12 + 82) × 15 / 2 = 705. O valor 623 é a soma até o 14º dia, 792 é a soma até o 16º, e 1.230 supõe 82 processos em todos os dias.',
            },
            {
              licoes: [12, 10],
              enunciado: 'Considere a matriz quadrada M a seguir, em que x é um número real.',
              codigo: 'M = [ x    3  ]\n    [ 4   x-1 ]',
              comando: 'A matriz M não tem inversa quando x é igual a',
              alternativas: ['−4 ou 3.', '−6 ou 2.', '−3 ou 4.', '−2 ou 6.', '3 ou 4.'],
              certa: 'C',
              porque: 'M não tem inversa quando o determinante é zero. O determinante é x(x − 1) − 3 × 4 = x² − x − 12. As raízes têm soma 1 e produto −12: são 4 e −3. O par −4 e 3 tem o produto certo, mas a soma é −1, resultado de um erro de sinal.',
            },
            {
              licoes: [12],
              enunciado: 'A desenvolvedora Iara escreveu uma função que recebe as matrizes A e B a seguir e devolve o produto C = A × B.',
              codigo: 'A = [ 1   2   0 ]\n    [ 3  -1   4 ]\n\nB = [  2   1 ]\n    [  0   5 ]\n    [ -3   2 ]',
              comando: 'O elemento de C que está na linha 2 e na coluna 1 é',
              alternativas: ['−6.', '2.', '6.', '11.', '18.'],
              certa: 'A',
              porque: 'Multiplica-se a linha 2 de A pela coluna 1 de B: 3 × 2 + (−1) × 0 + 4 × (−3) = 6 − 12 = −6. O valor 11 é o elemento da linha 1 e coluna 2, resultado de trocar os índices. O valor 6 é o da linha 2 e coluna 2, e 18 aparece quando se ignora o sinal de −3.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Contagem, dados e raciocínio', tituloCurto: 'Contagem',
      fases: [
        licao({
          titulo: 'Análise combinatória', rotulo: 'Princípios de contagem', incidencia: 'alta', edital: ['RL11'],
          dicas: ['Trocar a ordem gera um resultado diferente?', 'Comece pela posição que tem restrição.'],
          resumo: `
## Princípio fundamental
Se uma escolha tem 3 opções e a seguinte tem 4, juntas elas têm 3 × 4 = 12. Etapas ligadas por **e** se multiplicam. Casos separados ligados por **ou** se somam.

O fatorial é n! = n × (n − 1) × … × 1. Assim, 5! = 120.

| Situação | Conta | Exemplo |
| Permutação: todos, em ordem | n! | fila com 4 pessoas: 24 |
| Com repetição | n! dividido pelos fatoriais das repetições | anagramas de CASA: 4!/2! = 12 |
| Circular: mesa redonda | (n − 1)! | 4 pessoas: 3! = 6 |
| Arranjo: parte, em ordem | n × (n − 1) × … | pódio de 3 entre 6: 6 × 5 × 4 = 120 |
| Combinação: parte, sem ordem | arranjo dividido por p! | trio entre 6: 120/6 = 20 |

## Passo a passo
1. A ordem importa? Se não, é combinação.
2. Pode repetir? Se pode, cada posição mantém todas as opções.
3. Há restrição? Preencha primeiro a posição restrita.
4. “Pelo menos um” costuma sair pelo complemento: total menos os casos sem nenhum.

**Exemplo com restrição.** Números pares de 3 algarismos distintos com 1, 2, 3, 4, 5: o último pode ser 2 ou 4 (2 opções), e os outros dois têm 4 × 3. Total: 24.

**Exemplo com grupos.** 2 analistas entre 5 e 1 técnico entre 3: 10 × 3 = 30 equipes.

## Posição em ordem alfabética
Conte quantas palavras vêm antes, letra a letra. **Exemplo:** posição de NUVEM entre os anagramas de E, M, N, U, V.
1. Começam com E ou M: 2 × 4! = 48.
2. Começam com N e depois E ou M: 2 × 3! = 12.
3. Começam com NU e depois E ou M: 2 × 2! = 4.
4. Começam com NUV e depois letra antes de E: nenhuma.
5. Vêm antes 64, então NUVEM é a **65ª**.

> Pegadinha FGV: usar arranjo para comissão. Em comissão sem cargos, trocar a ordem das pessoas não cria uma comissão nova.
`,
          lacunas: [
            ['Formar um grupo de 3 entre 8 pessoas, sem cargos, é caso de [[combinação]]. Escolher presidente, vice e secretário entre 8 pessoas é caso de [[arranjo]].', ['permutação circular', 'permutação com repetição', 'progressão']],
            ['O número de comissões de 3 pessoas escolhidas entre 8 é [[56]].', ['24', '112', '336', '512']],
            ['A palavra DADOS tem [[60]] anagramas.', ['20', '24', '30', '120']],
            ['Com os algarismos de 0 a 9, existem [[5.040]] senhas de 4 algarismos distintos.', ['210', '3.024', '6.561', '10.000']],
            ['Em volta de uma mesa redonda, 5 pessoas podem se sentar de [[24]] modos diferentes.', ['12', '25', '60', '120']],
            ['Com 1, 2, 3, 4 e 5, sem repetir algarismo, formam-se [[48]] números pares de 4 algarismos.', ['24', '60', '72', '120']],
          ],
        }),
        licao({
          titulo: 'Probabilidade', rotulo: 'Probabilidade', incidencia: 'alta', edital: ['RL10'],
          dicas: ['Defina o total de casos antes dos favoráveis.', 'Veja se há reposição entre as retiradas.'],
          resumo: `
Com casos igualmente prováveis, a probabilidade é **favoráveis / total**, um número de 0 a 1.

## Regras
| Situação | Conta |
| A não ocorre | 1 − P(A) |
| A ou B | P(A) + P(B) − P(A ∩ B) |
| A e B independentes | P(A) × P(B) |
| A, sabendo que B ocorreu | P(A ∩ B) / P(B) |

Dois eventos são **independentes** quando a ocorrência de um não muda a chance do outro.

## Retiradas em sequência
Sem reposição, o total e os favoráveis mudam a cada retirada.

**Exemplo.** Uma caixa tem 3 canetas pretas e 2 azuis. Tiram-se duas sem reposição. Qual a chance de saírem cores diferentes?
1. Preta e depois azul: 3/5 × 2/4 = 6/20.
2. Azul e depois preta: 2/5 × 3/4 = 6/20.
3. Some os caminhos: 12/20 = 3/5.

## “Pelo menos um”
Use o complemento: 1 menos a chance de nenhum.

**Exemplo.** Dois sensores falham de modo independente, com chances de 10% e 20%. A chance de pelo menos um falhar é 1 − 0,90 × 0,80 = 0,28.

## “Exatamente um”
Some os caminhos. Com os mesmos sensores: 0,10 × 0,80 + 0,90 × 0,20 = 0,26.

## Condicional com tabela
**Exemplo.** Em 100 chamados, 40 são de rede, e 10 desses são urgentes. Fora da rede, há 15 urgentes.
- Sendo de rede, a chance de ser urgente é 10/40 = 25%.
- Sendo urgente, a chance de ser de rede é 10/25 = 40%.

O que vem depois de “sabendo que” é o novo total.

## Passo a passo
1. Identifique o total de casos, já com a informação dada.
2. Liste os caminhos que servem.
3. Multiplique dentro de cada caminho e some os caminhos.

> Pegadinha FGV: contar só uma ordem. “Uma de cada cor” inclui preta e azul, mas também azul e preta.
`,
          lacunas: [
            ['Em dois lançamentos de uma moeda honesta, a chance de sair pelo menos uma cara é [[3/4]].', ['1/4', '1/2', '2/3', '1/3']],
            ['Se A e B são independentes, então P(A ∩ B) = [[P(A) × P(B)]].', ['P(A) + P(B)', 'P(A) − P(B)', 'P(A) ÷ P(B)']],
            ['Para quaisquer eventos, P(A ∪ B) = P(A) + P(B) [[− P(A ∩ B)]].', ['+ P(A ∩ B)', '× P(A ∩ B)', '− P(A ∪ B)']],
            ['Uma caixa tem 6 peças boas e 4 com defeito. Em duas retiradas sem reposição, a chance de as duas serem boas é [[1/3]].', ['9/25', '3/5', '1/2', '2/15']],
            ['São de rede 30% dos chamados, e 12% do total são de rede e urgentes. Sabendo que um chamado é de rede, a chance de ele ser urgente é [[40%]].', ['3,6%', '18%', '36%', '42%']],
            ['A chance de ocorrer pelo menos um evento é 1 menos a chance de [[nenhum ocorrer]].', ['todos ocorrerem', 'apenas um ocorrer', 'dois ocorrerem']],
          ],
        }),
        missao({
          titulo: 'Contagem e probabilidade', rotulo: 'Quantos casos e qual a chance', nivel: 'Médio', dicas: ['Decida se a ordem importa.', 'No “pelo menos um”, pense no complemento.'],
          questoes: [
            {
              licoes: [13],
              enunciado: 'Uma diretoria tem 5 analistas e 4 técnicos. Será formada uma comissão de 4 pessoas, sem cargos definidos, com pelo menos um técnico.',
              comando: 'O número de comissões diferentes que podem ser formadas é',
              alternativas: ['60.', '80.', '120.', '121.', '126.'],
              certa: 'D',
              porque: 'O total de comissões com 4 das 9 pessoas é 126. As que não têm técnico usam só os 5 analistas: são 5. Restam 126 − 5 = 121. O valor 126 ignora a condição, e 60 conta apenas as comissões com 2 analistas e 2 técnicos.',
            },
            {
              licoes: [13],
              enunciado: ['Um sistema gera códigos com 3 letras seguidas de 2 algarismos, de acordo com as regras:', '• as letras são distintas e escolhidas entre A, B, C, D e E;', '• os algarismos vão de 0 a 9 e podem se repetir;', '• o último algarismo é ímpar.'],
              comando: 'O número de códigos diferentes que o sistema pode gerar é',
              alternativas: ['1.200.', '2.700.', '3.000.', '6.000.', '6.250.'],
              certa: 'C',
              porque: 'Para as letras, há 5 × 4 × 3 = 60 opções. Para os algarismos, 10 no primeiro e 5 no último: 50. O total é 60 × 50 = 3.000. O valor 2.700 proíbe repetir algarismo, 6.000 ignora que o último é ímpar, e 6.250 permite repetir letra.',
            },
            {
              licoes: [13],
              enunciado: 'Todas as sequências formadas pelas 5 letras da palavra REDIS, sem repetir letra, foram escritas em ordem alfabética.',
              comando: 'Nessa lista, a sequência REDIS ocupa a posição de número',
              alternativas: ['78.', '79.', '80.', '84.', '85.'],
              certa: 'B',
              porque: 'Em ordem, as letras são D, E, I, R, S. Antes de R vêm 3 letras, cada uma com 4! = 24 sequências: 72. Com R no início, a segunda letra D gera mais 3! = 6. Depois de RE, as letras D, I, S já estão na ordem inicial. Vêm antes 78 sequências, então REDIS é a 79ª. Responder 78 esquece de contar a própria palavra.',
            },
            {
              licoes: [13],
              enunciado: 'Com os algarismos 1, 2, 3, 4, 5 e 6 serão formados números de 4 algarismos distintos, que sejam pares e maiores que 4000.',
              comando: 'A quantidade de números que podem ser formados é',
              alternativas: ['36.', '48.', '60.', '72.', '84.'],
              certa: 'E',
              porque: 'O primeiro algarismo é 4, 5 ou 6. Se for 4 ou 6, sobram 2 pares para o final, e os outros dois lugares têm 4 × 3 opções: 24 números em cada caso. Se for 5, há 3 pares para o final: 36 números. O total é 24 + 36 + 24 = 84. Usar sempre 2 opções no final dá 72, o que erra o caso do 5.',
            },
            {
              licoes: [14, 13],
              enunciado: 'Em uma equipe com 5 mulheres e 4 homens, três pessoas diferentes serão sorteadas para um treinamento.',
              comando: 'A probabilidade de as três pessoas sorteadas serem todas mulheres ou todas homens é',
              alternativas: ['1/6.', '5/21.', '1/3.', '5/14.', '1/2.'],
              certa: 'A',
              porque: 'O total de trios é 84. Há 10 trios só de mulheres e 4 só de homens, num total de 14. A probabilidade é 14/84 = 1/6. Somar apenas 5/9 × 4/8 × 3/7 dá a parte das mulheres, 5/42, e ainda falta a dos homens, 1/21.',
            },
            {
              licoes: [14],
              enunciado: 'Uma gaveta tem 5 tokens de acesso: 3 válidos e 2 expirados. A técnica Olga testa os tokens ao acaso, um a um, sem devolvê-los à gaveta, até encontrar o segundo expirado.',
              comando: 'A probabilidade de o segundo expirado ser encontrado exatamente no 4º teste é',
              alternativas: ['1/10.', '1/5.', '3/10.', '2/5.', '3/5.'],
              certa: 'C',
              porque: 'As posições dos 2 expirados entre os 5 testes formam 10 pares igualmente prováveis. Para o segundo estar na 4ª posição, o primeiro pode estar na 1ª, na 2ª ou na 3ª: são 3 pares. A probabilidade é 3/10. O valor 2/5 é a chance de haver um token expirado no 4º teste, seja ele o primeiro ou o segundo.',
            },
            {
              licoes: [14],
              enunciado: 'Uma central registrou 200 chamados: 80 de rede e 120 de sistemas. Foram classificados como críticos 32 chamados de rede e 28 chamados de sistemas. Um chamado foi sorteado, e verificou-se que ele é crítico.',
              comando: 'A probabilidade de que esse chamado seja de rede é',
              alternativas: ['4/25.', '3/10.', '2/5.', '7/15.', '8/15.'],
              certa: 'E',
              porque: 'Já se sabe que o chamado é crítico, então o total passa a ser 32 + 28 = 60. Destes, 32 são de rede: 32/60 = 8/15. O valor 2/5 é 32/80, a chance de ser crítico sabendo que é de rede. O valor 4/25 é 32/200, que não usa a informação dada.',
            },
            {
              licoes: [14],
              enunciado: 'Um tribunal tem dois links de internet que funcionam de modo independente. Em certo instante, a probabilidade de o link principal estar no ar é 90%, e a de o link reserva estar no ar é 80%.',
              comando: 'A probabilidade de exatamente um dos links estar no ar nesse instante é',
              alternativas: ['2%.', '26%.', '28%.', '72%.', '98%.'],
              certa: 'B',
              porque: 'Há dois caminhos: só o principal, 0,90 × 0,20 = 0,18, e só o reserva, 0,10 × 0,80 = 0,08. A soma é 0,26. O valor 72% é a chance de os dois estarem no ar, 2% é a de nenhum estar, e 98% é a de pelo menos um estar.',
            },
          ],
        }),
        licao({
          titulo: 'Estatística descritiva', rotulo: 'Medidas de centro e dispersão', incidencia: 'média', edital: ['RL12'],
          dicas: ['Coloque os dados em ordem antes de tudo.', 'Trabalhe com a soma, não só com a média.'],
          resumo: `
## Medidas de centro
Use os dados 4, 6, 6, 8, 11.
- **Média**: soma dividida pela quantidade. 35/5 = 7.
- **Mediana**: valor central dos dados **em ordem**. Aqui, 6. Com quantidade par, é a média dos dois centrais.
- **Moda**: valor que mais se repete. Aqui, 6. Pode haver mais de uma ou nenhuma.

**Média ponderada**: some valor × peso e divida pela soma dos pesos. Notas 8 (peso 3) e 6 (peso 1): (24 + 6)/4 = 7,5.

## Medidas de dispersão
- **Amplitude**: maior menos menor. 11 − 4 = 7.
- **Variância**: média dos quadrados dos desvios em relação à média.
- **Desvio padrão**: raiz quadrada da variância. Fica na mesma unidade dos dados.

**Exemplo.** Desvios: −3, −1, −1, 1, 4. Quadrados: 9, 1, 1, 1, 16. Soma: 28.
- Variância da população: 28/5 = 5,6.
- Variância da amostra: 28/4 = 7, porque se divide por n − 1.

## Quando os dados mudam
| Mudança em todos os dados | Média | Desvio padrão | Variância |
| somar k | soma k | não muda | não muda |
| multiplicar por k > 0 | × k | × k | × k² |

Se todos os dados são iguais, o desvio padrão é 0.

## Problemas de média, passo a passo
1. Troque a média pela soma: soma = média × quantidade.
2. Tire ou acrescente os valores do enunciado.
3. Divida pela nova quantidade.

**Exemplo.** A média de 5 tempos é 20. Entra um tempo de 32. Soma: 100 + 32 = 132. Nova média: 132/6 = 22.

Um valor muito alto ou muito baixo mexe bastante na média e pouco na mediana.

> Pegadinha FGV: achar a mediana sem ordenar os dados. Em 9, 2, 5, a mediana é 5, não 2.
`,
          lacunas: [
            ['A média dos tempos 2, 3, 7, 8 e 10 é [[6]].', ['5', '9', '15', '30']],
            ['O valor que mais se repete é a [[moda]], e o valor central dos dados em ordem é a [[mediana]].', ['média', 'variância', 'amplitude']],
            ['Somar 5 a todos os dados [[aumenta a média em 5]] e não altera o desvio padrão.', ['mantém a média', 'multiplica a média por 5', 'aumenta a média em 25']],
            ['Se todos os dados são dobrados, o desvio padrão é multiplicado por [[2]] e a variância é multiplicada por [[4]].', ['1', '8', '16', '√2']],
            ['A média de 4 notas é 7. Com uma quinta nota igual a 9,5, a média passa a ser [[7,5]].', ['7,2', '7,9', '8', '8,25']],
            ['Na variância amostral, a soma dos quadrados dos desvios é dividida por [[n − 1]].', ['n', 'n + 1', 'n²']],
          ],
        }),
        licao({
          titulo: 'Problemas de raciocínio', rotulo: 'Verdade, associação, escala e área', incidencia: 'alta', edital: ['RL19', 'RL2'],
          dicas: ['Teste cada hipótese até achar uma contradição.', 'Área não cresce como comprimento.'],
          resumo: `
## Verdade e mentira
1. Liste os cenários possíveis, como “o culpado é Ana”.
2. Em cada cenário, marque V ou F em cada fala.
3. Fique com o cenário que respeita a regra do enunciado, como “só um fala a verdade”.

**Atalho:** se uma fala é a negação exata da outra, uma é V e a outra é F.

**Exemplo.** Só um dos três diz a verdade sobre quem apagou o arquivo. Ana: “Não fui eu.” Beto: “Foi Caio.” Caio: “Beto mentiu.”
- As falas de Beto e Caio se negam, então a verdade está com um deles.
- Logo, Ana mente, e foi ela quem apagou.

## Associação
1. Monte uma tabela com pessoas nas linhas e opções nas colunas.
2. Marque as certezas com “sim” e complete com “não” o resto da linha e da coluna.
3. Leia de novo as pistas até fechar.

Em problema de ordem, desenhe as posições e trate “no dia seguinte ao de” como um bloco que não se separa.

## Escala
Escala = medida no desenho / medida real, na **mesma unidade**. Em 1 : 50.000, 1 cm no mapa vale 50.000 cm, ou 500 m.

Quanto maior o segundo número, menor fica o desenho.

## Área
| Figura | Área |
| Retângulo | base × altura |
| Triângulo | base × altura / 2 |
| Círculo | π × raio² |

Se os comprimentos são multiplicados por k, a área é multiplicada por **k²**.

**Exemplo 1.** Planta na escala 1 : 200, sala de 3 cm por 4 cm. Medidas reais: 6 m por 8 m. Área: 48 m².

**Exemplo 2.** Mapas nas escalas 1 : 100.000 e 1 : 300.000. No primeiro, os comprimentos são 3 vezes maiores e as áreas são 9 vezes maiores.

Para uma faixa em volta de uma região, calcule a área total e subtraia a de dentro.

> Pegadinha FGV: usar o fator do comprimento para comparar áreas. Eleve o fator ao quadrado.
`,
          lacunas: [
            ['Se todas as medidas de comprimento de uma figura triplicam, a área fica multiplicada por [[9]].', ['3', '6', '12', '27']],
            ['Na escala 1 : 50.000, uma distância de 4 cm no mapa vale [[2 km]] no terreno.', ['200 m', '4 km', '12,5 km', '20 km']],
            ['Se uma pessoa diz “Foi Caio” e outra diz “Não foi Caio”, então [[uma fala a verdade e a outra mente]].', ['as duas falam a verdade', 'as duas mentem', 'as duas podem mentir']],
            ['Uma sala mede 5 cm por 6 cm em uma planta na escala 1 : 100. A área real da sala é [[30 m²]].', ['30 cm²', '3 m²', '11 m²', '300 m²']],
            ['Dois mapas mostram a mesma região, nas escalas 1 : 100.000 e 1 : 400.000. A área no primeiro é [[16]] vezes a área no segundo.', ['2', '4', '8', '40']],
            ['Quatro pessoas dão plantão em quatro dias, uma por dia. Na tabela, marcar “sim” para Ana na terça obriga a marcar [[“não” no resto da linha e da coluna]].', ['“sim” no resto da linha', '“sim” no resto da coluna', '“não” em toda a tabela']],
          ],
        }),
        missao({
          titulo: 'Estatística e problemas de raciocínio', rotulo: 'Desafio final de raciocínio', nivel: 'Difícil', dicas: ['Faça uma tabela com os cenários.', 'Troque médias por somas.'],
          questoes: [
            {
              licoes: [16],
              enunciado: ['Uma de cinco pessoas deixou aberta a sala de servidores. Perguntadas sobre quem foi, elas responderam:', '• Alice: “Foi Célia ou Davi.”', '• Breno: “Não fui eu.”', '• Célia: “Foi Davi.”', '• Davi: “Célia está mentindo.”', '• Elaine: “Foi Alice ou Célia.”', 'Sabe-se que exatamente uma dessas pessoas mentiu.'],
              comando: 'Quem deixou a sala aberta foi',
              alternativas: ['Alice.', 'Breno.', 'Célia.', 'Davi.', 'Elaine.'],
              certa: 'C',
              porque: 'As falas de Célia e Davi se negam, então a única mentira está entre elas. Alice, Breno e Elaine dizem a verdade. Alice aponta Célia ou Davi, e Elaine aponta Alice ou Célia: o único nome comum é Célia. Nesse cenário, a mentira é a fala da própria Célia. Se fosse Davi, Elaine também teria mentido.',
            },
            {
              licoes: [16],
              enunciado: ['Nina, Otto, Paula, Quirino e Rita vão dar plantão de segunda a sexta-feira, uma pessoa por dia. Sabe-se que:', '• Quirino dá plantão no dia seguinte ao de Nina;', '• Nina dá plantão antes de Paula;', '• Paula dá plantão antes de Otto;', '• Rita dá plantão depois de Otto.'],
              comando: 'Quem dá plantão na quinta-feira é',
              alternativas: ['Nina.', 'Otto.', 'Paula.', 'Quirino.', 'Rita.'],
              certa: 'B',
              porque: 'As pistas formam a ordem Nina, Paula, Otto, Rita. Quirino vem logo depois de Nina, então fica entre Nina e Paula. A escala é Nina na segunda, Quirino na terça, Paula na quarta, Otto na quinta e Rita na sexta. Quem esquece o bloco Nina e Quirino pode colocar Rita na quinta.',
            },
            {
              licoes: [16, 8],
              enunciado: 'O terreno do novo fórum ocupa 6 cm² em uma planta na escala 1 : 5.000. A arquiteta Vera vai desenhar o mesmo terreno em outra planta, na escala 1 : 2.000.',
              comando: 'Na nova planta, o terreno vai ocupar uma área de',
              alternativas: ['0,96 cm².', '2,4 cm².', '15 cm².', '37,5 cm².', '93,75 cm².'],
              certa: 'D',
              porque: 'Os comprimentos na nova planta são 5.000/2.000 = 2,5 vezes maiores. A área é multiplicada por 2,5² = 6,25, e 6 × 6,25 = 37,5 cm². O valor 15 usa o fator 2,5 sem elevar ao quadrado. Os valores 0,96 e 2,4 fazem o desenho diminuir, mas a escala 1 : 2.000 gera um desenho maior.',
            },
            {
              licoes: [16],
              enunciado: 'Uma praça quadrada tem 20 m de lado. Junto às bordas, do lado de dentro, será feita uma calçada com 2 m de largura em toda a volta. O restante será gramado.',
              comando: 'A área da calçada, em metros quadrados, será',
              alternativas: ['144.', '152.', '160.', '176.', '256.'],
              certa: 'A',
              porque: 'A calçada tira 2 m de cada lado, então o gramado é um quadrado de 20 − 4 = 16 m de lado, com 256 m². A praça tem 400 m², e a calçada tem 400 − 256 = 144 m². Somar quatro faixas de 20 × 2 dá 160, porque conta cada canto duas vezes. O valor 176 seria o de uma calçada feita por fora da praça.',
            },
            {
              licoes: [15],
              enunciado: 'O tempo médio de resposta de 10 requisições foi de 48 ms. A analista Bruna retirou da amostra o maior valor, 120 ms, e o menor, 8 ms.',
              comando: 'A média das requisições restantes, em milissegundos, é',
              alternativas: ['35.', '38.', '40.', '42.', '44.'],
              certa: 'E',
              porque: 'A soma das 10 requisições é 480. Retirados 120 e 8, sobram 352, divididos entre 8 requisições: 44. Dividir 352 por 10 daria 35,2, pois a quantidade também mudou. A média cai porque o valor retirado de 120 estava bem mais distante da média do que o de 8.',
            },
            {
              licoes: [15],
              enunciado: 'Cinco números inteiros positivos têm média 8, mediana 9 e uma única moda, que é 10.',
              comando: 'O maior valor possível para a amplitude desse conjunto é',
              alternativas: ['4.', '5.', '6.', '7.', '8.'],
              certa: 'D',
              porque: 'A soma é 40. Em ordem, o terceiro número é 9, e o 10 só pode aparecer nas duas últimas posições. Os dois primeiros somam 40 − 9 − 10 − 10 = 11. O segundo não pode ser 9, pois haveria duas modas. A menor escolha para o primeiro é 3, com o segundo igual a 8. A amplitude máxima é 10 − 3 = 7. Quem usa 2 e 9 chega a 8, mas cria a moda 9.',
            },
            {
              licoes: [15],
              enunciado: ['A estatística Fátima analisa os tempos, em minutos, de 30 atendimentos. Os tempos não são todos iguais. Assinale (V) para a afirmativa verdadeira e (F) para a falsa.', '( ) Se todos os tempos dobrarem, a variância também dobrará.', '( ) Se cada tempo aumentar 10 minutos, o desvio padrão não mudará.', '( ) Se apenas o maior tempo aumentar, a mediana não mudará.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'F – V – F.', 'F – V – V.'],
              certa: 'E',
              porque: 'Quando os dados dobram, o desvio padrão dobra e a variância fica multiplicada por 4. Somar 10 a todos desloca os dados sem mudar as distâncias até a média, então o desvio padrão se mantém. Com 30 dados, a mediana depende do 15º e do 16º valores em ordem, que não mudam se só o maior aumenta.',
            },
            {
              licoes: [16],
              enunciado: 'No início do 1º dia, uma fila tem 520 processos. Durante cada dia, um robô conclui até 100 processos da fila. À noite, se a fila ainda não estiver vazia, chegam 40 processos novos.',
              comando: 'A fila fica vazia, pela primeira vez, ao longo do',
              alternativas: ['5º dia.', '8º dia.', '9º dia.', '10º dia.', '13º dia.'],
              certa: 'B',
              porque: 'A cada dia completo, com a noite, a fila cai 60. Depois de 7 dias e 7 noites, restam 520 − 420 = 100 processos, e o robô conclui todos durante o 8º dia. Dividir 520 por 60 leva ao 9º dia, porque desconta uma chegada noturna que não ocorre. Dividir 520 por 40 dá 13, que não tem relação com a queda da fila.',
            },
          ],
        }),
      ],
    },
  ],
}

export default trilha
