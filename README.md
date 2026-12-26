# Trilha TJPB TI

Aplicativo de estudos gamificado para o concurso do Tribunal de Justiça da Paraíba, **Analista Judiciário, TI, Desenvolvimento de Sistemas** (FGV, prova em 24/01/2027).

- **15 trilhas**: as 14 matérias do edital e a prova discursiva. Cada lição tem material de estudo e exercícios; cada módulo termina em missões de questões e um baú de revisão.
- **Plano**: divide as fases e as questões entre hoje e a prova. O treino do dia é resolvido no app e os acertos são anotados sozinhos.
- **Questões por matéria**: treino avulso, com correção na hora.
- **Minhas questões**: cole questões que você já tem. Ficam só no aparelho; não vão para o repositório nem para o gist.
- **Simulado** de 60 ou 20 questões, com tempo e correção só no fim.
- **Discursiva**: estudos de caso com espelho de correção.
- **Edital item por item**, com o que já foi estudado.
- **Revisão** espaçada do que você erra.

As questões do app são **inéditas, no estilo da FGV**. Não são questões de prova nem cópia de cursos ou bancos de questões, e este repositório não deve receber material de terceiros.

## Rodar

Precisa do Node 22 ou mais recente.

```bash
npm install
```

```bash
npm run dev
```

Outros comandos: `npm test` (conteúdo e regras), `npm run conferir -- pt bd` (só as matérias citadas), `npm run build` (gera `dist/`), `npm run preview` (serve `dist/`, com uso offline).

## Publicar no GitHub Pages

O arquivo `.github/workflows/publicar.yml` testa, compila e publica o app a cada envio para a branch `main`. É preciso ligar uma vez: no repositório, **Settings → Pages → Source → GitHub Actions**. Se um teste falhar, a versão que está no ar continua valendo.

## Instalar no celular

- **Android (Chrome):** abra o endereço publicado, menu ⋮, "Instalar app".
- **iPhone (Safari):** abra o endereço publicado, Compartilhar, "Adicionar à Tela de Início".

Depois da primeira abertura, o app funciona sem internet. O projeto do APK está em [android/](android/README.md), mas ainda não há APK publicado.

## Salvar o progresso no GitHub

Em **Perfil → Ajustes → Salvar no GitHub**, crie um token (o botão já abre a página com a permissão `gist` marcada) e cole no app. Faça isso uma vez em cada aparelho, com a mesma conta.

- O progresso fica em um gist secreto, no arquivo `tjpb-ti.json`. Secreto não é privado: quem tiver o endereço consegue ler.
- O token fica gravado só no navegador. Qualquer outro site publicado no mesmo endereço `usuario.github.io` consegue ler os dados do navegador, então publique ali só o que for de confiança.
- O que foi feito em dois aparelhos se soma. Um simulado em andamento fica só no aparelho em que começou.

## Onde mexer

| O quê | Onde |
|---|---|
| Conteúdo de cada matéria | `src/data/conteudo/<id>.ts`, no formato de [docs/GUIA_DE_CONTEUDO.md](docs/GUIA_DE_CONTEUDO.md) |
| Questões do treino do dia | `src/data/treino/<id>.ts` |
| Lista de trilhas e divisão do simulado | `src/data/trilhas.ts` |
| Itens do edital | `src/data/edital.ts` |
| Links opcionais para o Gran | `src/data/gran.ts` |
| Estudos de caso | `src/data/casos.ts` |
| Corações, XP, percentual mínimo, revisão | `src/dominio/config.ts` |
| Peso das matérias no plano | `src/dominio/plano.ts` |
| Regras do jogo, sem interface | `src/dominio/` |
| Gravação e sincronização | `src/estado/`; junção em `src/dominio/mesclar.ts` |
| Telas | `src/paginas/`, `src/componentes/`, `src/estilos/` |
| Textos oficiais das normas | `fontes/leis/` |

Rode `npm test` depois de mexer no conteúdo. Ele acusa resposta exposta, texto diferente da norma, gabarito concentrado em uma letra e questão que cobra lição ainda não estudada.

### Ids

Os ids saem da ordem em que o conteúdo foi escrito e ficam gravados no progresso de quem estuda. Depois de publicar, **acrescente só no fim** da trilha, da lição ou da lista. Os ids já publicados estão em `testes/ids-publicados.json`, e o teste acusa se algum sumir.

## Limites

- O edital não diz quantas questões cada assunto específico terá. O peso das matérias e a divisão das 40 específicas são estimativas, feitas com seis provas de TI da FGV.
- Não há servidor próprio. O ranking compara só os perfis do mesmo aparelho.
- As fontes, e os pontos em que o edital diverge das normas em vigor, estão no app, em "Fontes e correções".
