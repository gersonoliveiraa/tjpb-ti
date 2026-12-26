/** Conteúdo programático do Edital nº 01/2026 (retificado) para Analista Judiciário – TI – Desenvolvimento de Sistemas. */
export interface ItemEdital { codigo: string; texto: string }
export interface BlocoEdital { bloco: string; peso: string; itens: ItemEdital[] }

const bloco = (sigla: string, nome: string, peso: string, itens: string[]): BlocoEdital => ({
  bloco: nome, peso, itens: itens.map((texto, i) => ({ codigo: `${sigla}${i + 1}`, texto })),
})

export const EDITAL: BlocoEdital[] = [
  bloco('PT', 'Língua Portuguesa', '10 questões', [
    'Compreensão e interpretação de textos de gêneros variados', 'Tipos e gêneros textuais', 'Ortografia oficial',
    'Coesão: referenciação, substituição, repetição e conectores', 'Tempos e modos verbais', 'Classes de palavras',
    'Coordenação entre orações e termos', 'Subordinação entre orações e termos', 'Pontuação', 'Concordância verbal e nominal',
    'Regência verbal e nominal', 'Crase', 'Colocação dos pronomes átonos', 'Significação das palavras', 'Substituição de palavras ou trechos',
    'Reorganização de orações e períodos', 'Reescrita em diferentes gêneros e níveis de formalidade', 'Redação oficial',
  ]),
  bloco('RL', 'Raciocínio Lógico e Matemático', '10 questões', [
    'Conjuntos numéricos', 'Razões e proporções', 'Regra de três simples e composta', 'Porcentagem', 'Juros simples e compostos',
    'Equações, inequações e sistemas', 'Funções', 'Sequências', 'Matrizes e determinantes', 'Probabilidade', 'Análise combinatória',
    'Estatística descritiva', 'Proposições lógicas', 'Conectivos', 'Tabelas-verdade', 'Equivalências e negações', 'Argumentação lógica',
    'Diagramas lógicos', 'Resolução de problemas de raciocínio lógico-matemático',
  ]),
  bloco('FT', 'Fundamentos de TI (comum a todos os cargos)', 'parte das 40 específicas', [
    'Arquitetura de computadores', 'Sistemas operacionais', 'Redes e protocolos TCP/IP', 'Fundamentos de bancos de dados', 'Fundamentos de computação em nuvem',
    'Ciclo de vida de sistemas', 'Fundamentos de engenharia de requisitos', 'Arquitetura e integração de sistemas', 'Metodologias ágeis (Scrum e Kanban)', 'Qualidade e testes de software',
    'Confidencialidade, integridade e disponibilidade', 'Controle de acesso', 'Gestão de riscos e incidentes', 'Continuidade de negócios', 'LGPD (Lei nº 13.709/2018)',
    'ISO/IEC 27001, 27002 e 27005', 'COBIT 2019', 'ITIL 4', 'Planejamento estratégico', 'Gestão de projetos, processos e serviços de TI', 'Indicadores de desempenho',
    'Contratações de soluções de TIC', 'Modelagem e governança de dados', 'Fundamentos de SQL', 'Business Intelligence', 'Fundamentos de IA, aprendizado de máquina e IA generativa',
    'Governo digital', 'Automação de processos', 'Interoperabilidade', 'Processo Judicial Eletrônico (PJe)', 'Fundamentos da PDPJ-Br', 'Acessibilidade digital',
    'Resolução CNJ nº 370/2021 (ENTIC-JUD)', 'Resolução CNJ nº 396/2021 (ENSEC-PJ)', 'Resolução CNJ nº 468/2022 (contratações de TIC)', 'Resolução CNJ nº 615/2025 (IA)',
    'MoReq-Jus', 'Gestão documental digital: metadados, ciclo de vida, preservação e RDC-Arq', 'Resolução CNJ nº 522/2023', 'PDTI do TJPB 2024–2026',
  ]),
  bloco('ES', 'Engenharia de Software e Práticas Ágeis', 'parte das 40 específicas', [
    'SDLC: fases e modelos tradicionais (cascata e iterativo)', 'Scrum: papéis, eventos e artefatos', 'Kanban e Lean', 'SAFe e agilidade organizacional',
    'Requisitos: elicitação, análise, especificação e validação', 'Requisitos funcionais, não funcionais e regras de negócio', 'Histórias de usuário, critérios de aceitação e backlog',
    'Análise de Pontos de Função (APF/IFPUG)', 'Métodos ágeis de estimativa', 'Desenvolvimento orientado a especificações (SDD) e harness de engenharia assistida por IA',
  ]),
  bloco('SD', 'Design de Sistemas (System Design)', 'parte das 40 específicas', [
    'Abstração e modelagem de sistemas de grande escala', 'Latência vs. throughput', 'Teorema CAP e PACELC', 'BASE vs. ACID', 'Comunicação síncrona (HTTP/REST, gRPC)',
    'Comunicação assíncrona (mensageria, WebSockets)', 'Escalabilidade horizontal e vertical', 'Alta disponibilidade: tolerância a falhas, failover, clustering',
    'Balanceamento de carga', 'Replicação e particionamento (sharding)', 'Cache em camadas: cliente, CDN e aplicação', 'Bancos em memória e cache distribuído (Redis)',
    'Circuit breaker e graceful degradation', 'NGINX e HAProxy',
  ]),
  bloco('AR', 'Arquitetura de Software e Padrões', 'parte das 40 específicas', [
    'GoF: padrões criacionais', 'GoF: padrões estruturais', 'GoF: padrões comportamentais', 'Padrões de arquitetura corporativa', 'Inversão de controle e injeção de dependência',
    'SOA e web services (REST e SOAP)', 'Microsserviços e decomposição', 'API gateway, service mesh e serverless', 'Arquitetura orientada a eventos (EDA)', 'Kafka e RabbitMQ',
    'Arquitetura Limpa', 'Domain-Driven Design (DDD)', 'Métricas de qualidade de código, cobertura e densidade de defeitos', 'MTTR, prazo para alterações e frequência de liberação', 'Bugs relatados e satisfação do usuário',
  ]),
  bloco('PG', 'Algoritmos e Programação', 'parte das 40 específicas', [
    'Complexidade e notação Big-O', 'Listas, pilhas, filas, árvores e tabelas hash', 'Algoritmos de busca e ordenação', 'Orientação a objetos', 'SOLID', 'Java: Collections e Streams',
    'Java moderno: lambdas, records, sealed, pattern matching, switch expressions e virtual threads', 'Java EE/Jakarta EE', 'Spring Framework e Spring Boot', 'Hibernate/JPA',
    'JavaScript e TypeScript', 'Node.js', 'Angular', 'React', 'Python: sintaxe, tipos e estruturas', 'FastAPI e Django', 'Dart: sintaxe, tipos, erros e assincronismo',
    'Flutter: Stateless e Stateful Widgets e ciclo de vida', 'Flutter: Provider, BLoC, Riverpod e Cubit', 'Flutter: layout responsivo, Material e Cupertino', 'Flutter: navegação e rotas',
  ]),
  bloco('MB', 'Desenvolvimento Mobile', 'parte das 40 específicas', [
    'Ciclo de vida de apps Android e iOS', 'Persistência local: SQLite, Room, Hive/Isar', 'Preferências: SharedPreferences e NSUserDefaults', 'Armazenamento seguro de credenciais',
    'SSL Pinning, TLS e proteção contra engenharia reversa', 'Consumo de APIs REST e JSON', 'Notificações push (FCM)',
  ]),
  bloco('BD', 'Banco de Dados e Persistência', 'parte das 40 específicas', [
    'Modelo relacional: relações, chaves e integridade', 'Álgebra relacional', 'Normalização: DF, 1FN, 2FN e 3FN', 'SQL DML', 'SQL DDL', 'SQL DCL e TCL', 'Subconsultas, agregação, GROUP BY e HAVING',
    'Views, triggers e stored procedures', 'Query tuning: planos, índices, estatísticas e particionamento', 'PostgreSQL, Oracle, MySQL/MariaDB e SQL Server',
    'NoSQL: chave-valor, documentos, colunares e grafos', 'Bancos vetoriais', 'Busca vetorial: embeddings, similaridade e índice',
  ]),
  bloco('DV', 'DevOps, IaC e Nuvem', 'parte das 40 específicas', [
    'CI/CD: Jenkins, GitLab CI/CD e GitHub Actions', 'Git: branches e merge', 'Gitflow e Trunk-Based', 'GitOps', 'Docker: imagens, Dockerfile, Compose, volumes e redes',
    'Kubernetes: Pods, Deployments, Services, Ingress, ConfigMaps e Secrets', 'IaaS, PaaS e SaaS', 'Nuvem pública, privada e híbrida', 'Terraform: providers, módulos e state',
    'Observabilidade: Zabbix, Prometheus e Grafana', 'Logs: ELK Stack/OpenSearch', 'Tracing distribuído e APM',
  ]),
  bloco('IA', 'Inteligência Artificial', 'parte das 40 específicas', [
    'Pré-processamento: tokenização, stemming, lematização e stop words', 'TF-IDF e word embeddings', 'Transformer e LLMs', 'Engenharia de prompt para desenvolvimento',
    'APIs de IA (OpenAI, Hugging Face)', 'Orquestração (LangChain)', 'RAG',
  ]),
  bloco('SG', 'Segurança da Informação e Qualidade de Software', 'parte das 40 específicas', [
    'Codificação segura e modelagem de ameaças', 'DevSecOps', 'OWASP Top 10', 'Criptografia simétrica e assimétrica (AES, RSA, curvas elípticas)', 'Certificados, PKI e ICP-Brasil', 'Assinatura digital',
    'Autenticação, autorização, controle de acesso e rate limiting', 'SAML 2.0, OAuth 2.0, OpenID Connect e JWT', 'Segurança de IA: prompt injection, jailbreak e ataques adversariais',
    'Validação da saída de LLMs, vazamento de contexto e retenção zero', 'Testes unitários, de integração, funcionais, de sistema, de aceitação e de carga', 'Automação de testes e TDD', 'SAST, DAST e IAST',
    'SonarQube', 'Contract testing e mutation testing',
  ]),
  bloco('GR', 'Governança e Regulação do Poder Judiciário', 'parte das 40 específicas', [
    'PDPJ-Br e Resolução CNJ nº 335/2020', 'Marketplace do CNJ e proteção dos serviços digitais', 'Modelo Nacional de Interoperabilidade (MNI)', 'Modelo de Interoperabilidade do Poder Judiciário (MInG)',
    'LGPD: princípios, dados pessoais e sensíveis', 'LGPD: bases legais', 'LGPD: direitos do titular', 'LGPD: controles técnicos e privacidade por padrão', 'Marco Civil da Internet: princípios',
    'Marco Civil: guarda de registros', 'Marco Civil: responsabilidade dos provedores', 'Governança algorítmica: impacto, transparência, explicabilidade, auditabilidade e supervisão humana',
    'Normas do CNJ sobre IA: vedações e limites em atos decisórios',
  ]),
  bloco('UX', 'Design de Interface (UI) e Experiência do Usuário (UX)', 'parte das 40 específicas', [
    'Princípios: clareza, flexibilidade, eficiência, consistência e feedback', 'User flows, wireframes e protótipos', 'Design systems, componentes e style guides', 'Design responsivo e adaptativo (mobile-first)',
    'eMAG', 'WCAG 2.1 e 2.2: princípios e níveis A, AA e AAA', 'HTML5 semântico, ARIA e leitores de tela',
  ]),
  bloco('DC', 'Prova Discursiva', '40 pontos', ['Estudo de caso com até 30 linhas sobre conhecimentos específicos']),
]
export const ITENS_EDITAL = new Map(EDITAL.flatMap((b) => b.itens.map((i) => [i.codigo, { ...i, bloco: b.bloco }] as const)))
