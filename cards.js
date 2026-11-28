// Flash cards da P2 de Gestão do Ciclo de Vida da Aplicação (UNIFAL-MG).
// Cada cartão: tema (capítulo do roteiro), pergunta (frente) e resposta (verso).
// Para acrescentar cartões, basta copiar um objeto e trocar o texto.

window.BARALHOS = {
  padroes: {
    nome: 'Padrões e conceitos',
    descricao: 'Arquitetura, padrões de projeto e conceitos gerais, inclusive os que o RetroGames não usa.',
    cartoes: [
      // Cap. 1 — Stack
      { tema: 'Stack', pergunta: 'O que é a stack de um sistema?', resposta: 'O conjunto de tecnologias que forma o sistema: front-end, back-end, banco e ferramentas de desenvolvimento, teste e versionamento.' },
      { tema: 'Stack', pergunta: 'Por que escolher a stack é uma decisão de arquitetura?', resposta: 'Porque trocá-la depois que o sistema cresce custa caro: todo o código, os dados e a equipe passam a depender dela.' },
      { tema: 'Stack', pergunta: 'Qual é o trade-off central ao escolher uma ferramenta?', resposta: 'Uma ferramenta que esconde detalhes acelera o trabalho, mas esconde o que acontece por baixo, e isso pesa quando algo dá errado.' },

      // Cap. 2 — Arquitetura
      { tema: 'Arquitetura', pergunta: 'O que é arquitetura de software?', resposta: 'O projeto de mais alto nível: os grandes componentes e como se comunicam. Também são arquiteturais as decisões difíceis de reverter (linguagem, banco, modo de implantação).' },
      { tema: 'Arquitetura', pergunta: 'O que é a grande bola de lama (big ball of mud)?', resposta: 'Um anti-padrão: sistema sem estrutura definida, em que quase tudo depende de quase tudo (alto acoplamento e baixa coesão). Cada mudança traz efeitos inesperados.' },
      { tema: 'Arquitetura', pergunta: 'Cite sinais de que um sistema caminha para a bola de lama.', resposta: 'Regra de negócio no Controller ou na tela, SQL fora do Repository, código duplicado, classes enormes, mudanças pequenas que quebram partes sem relação.' },
      { tema: 'Arquitetura', pergunta: 'Qual debate de 1992 é o exemplo clássico de decisão arquitetural?', resposta: 'Tanenbaum × Torvalds: núcleo monolítico do Linux (Torvalds) × microkernel (Tanenbaum).' },

      // Cap. 3 — Camadas e MVC
      { tema: 'Camadas e MVC', pergunta: 'O que é arquitetura em camadas?', resposta: 'Cada camada oferece serviços à de cima e usa apenas a de baixo. A versão mais comum tem três: interface, regras de negócio e dados.' },
      { tema: 'Camadas e MVC', pergunta: 'O que a regra de dependência entre camadas protege?', resposta: 'Que uma mudança fique numa camada só: mudar o banco afeta só a camada de dados, mudar a tela não toca nas regras. Evita a bola de lama.' },
      { tema: 'Camadas e MVC', pergunta: 'O que é MVC?', resposta: 'Padrão que separa Modelo (dados e regras), Visão (o que o usuário vê) e Controladora (trata as ações do usuário). O modelo não depende da interface.' },
      { tema: 'Camadas e MVC', pergunta: 'Camadas × MVC: qual a diferença?', resposta: 'Os dois separam interface de dados e regras. Camadas são uma pilha com dependência só para baixo e organizam o sistema inteiro. MVC divide a interação com o usuário em três papéis que conversam entre si.' },
      { tema: 'Camadas e MVC', pergunta: 'O que é uma SPA (Single Page Application)?', resposta: 'A interface roda no navegador, guarda o estado da tela e conversa com o servidor de forma assíncrona. A tela muda sem recarregar a página.' },

      // Cap. 4 — Comunicação
      { tema: 'HTTP e REST', pergunta: 'Como funciona o modelo cliente-servidor?', resposta: 'O cliente sempre começa a conversa: faz uma requisição, e o servidor processa e responde. Na Web, a conversa usa HTTP.' },
      { tema: 'HTTP e REST', pergunta: 'O que caracteriza uma API REST?', resposta: 'Expõe recursos por URL, usa os métodos HTTP para as ações, troca dados em JSON e é sem estado (cada requisição traz tudo de que o servidor precisa).' },
      { tema: 'HTTP e REST', pergunta: 'Qual método HTTP corresponde a cada operação do CRUD?', resposta: 'Create → POST · Read → GET · Update → PUT · Delete → DELETE.' },
      { tema: 'HTTP e REST', pergunta: 'O que significa uma API ser stateless (sem estado)?', resposta: 'O servidor não depende da requisição anterior: cada requisição carrega tudo de que ele precisa, inclusive a identidade (ex.: o cookie de sessão).' },
      { tema: 'HTTP e REST', pergunta: 'O que indicam as faixas 2xx, 4xx e 5xx?', resposta: '2xx: deu certo. 4xx: erro do cliente (dados inválidos, sem login, sem permissão, não encontrado). 5xx: erro do servidor.' },
      { tema: 'HTTP e REST', pergunta: '401 × 403: qual a diferença?', resposta: '401: não autenticado ("quem é você?"), falta login. 403: autenticado, mas sem permissão ("você não pode").' },
      { tema: 'HTTP e REST', pergunta: 'Quando usar 400, 404 e 409?', resposta: '400: dados inválidos. 404: recurso não encontrado. 409: conflito com o que está gravado (nome repetido, registro com dependentes, estoque).' },
      { tema: 'HTTP e REST', pergunta: 'O que é a política de mesma origem?', resposta: 'Proteção do navegador: uma página só lê respostas da origem de onde veio. Origem = protocolo + domínio + porta; mudou um, é outra origem.' },
      { tema: 'HTTP e REST', pergunta: 'O que é CORS?', resposta: 'Mecanismo pelo qual o servidor libera origens específicas, com cabeçalhos como Access-Control-Allow-Origin.' },
      { tema: 'HTTP e REST', pergunta: 'Como um chat recebe mensagens sem recarregar, se o servidor não chama o cliente?', resposta: 'Polling (o cliente pergunta de tempos em tempos) ou, melhor, WebSocket / Server-Sent Events: uma conexão aberta pela qual o servidor empurra as mensagens. No celular, push.' },

      // Cap. 5 — Distribuição
      { tema: 'Distribuição', pergunta: 'O que é um monólito?', resposta: 'Uma aplicação única, implantada de uma vez, em geral com um único banco. Todas as funcionalidades rodam no mesmo processo.' },
      { tema: 'Distribuição', pergunta: 'O que são microsserviços?', resposta: 'Cada serviço roda como processo independente, com seus próprios dados, e pode ser implantado e escalado separadamente. Comunicam-se pela rede.' },
      { tema: 'Distribuição', pergunta: 'Cite três desvantagens dos microsserviços.', resposta: 'Complexidade operacional (muitos serviços para implantar e monitorar), rede (latência e falhas parciais) e dados distribuídos (uma operação não cabe numa transação simples).' },
      { tema: 'Distribuição', pergunta: 'Quando microsserviços fazem sentido?', resposta: 'Com várias equipes e partes do sistema que precisam escalar de forma independente. Para equipe pequena e domínio em evolução, o monólito é mais simples.' },
      { tema: 'Distribuição', pergunta: 'Monólito é a mesma coisa que bola de lama?', resposta: 'Não. Monólito é o modo de implantação (tudo junto). Pode ser bem organizado em camadas. Bola de lama é a falta de estrutura.' },
      { tema: 'Distribuição', pergunta: 'Fila × publish/subscribe: qual a diferença?', resposta: 'Fila: cada mensagem vai para um consumidor (tarefa feita uma vez). Pub/sub: um evento vai para todos os assinantes (vários reagem ao mesmo fato).' },
      { tema: 'Distribuição', pergunta: 'O que é desacoplamento no espaço e no tempo?', resposta: 'Espaço: quem envia não conhece quem recebe. Tempo: os dois lados não precisam estar ativos ao mesmo tempo; a mensagem espera.' },

      // Cap. 6 — Dados
      { tema: 'Dados', pergunta: 'O que é um ORM?', resposta: 'Object-Relational Mapping: mapeia classes para tabelas e gera o SQL sozinho (ex.: Entity Framework, Hibernate/JPA com @Entity, @Id, @ManyToOne).' },
      { tema: 'Dados', pergunta: 'SQL à mão × ORM: prós e contras.', resposta: 'SQL à mão: controle e transparência sobre cada comando, mas mais código. ORM: mais produtividade, mas esconde o SQL e pode gerar consultas ineficientes.' },
      { tema: 'Dados', pergunta: 'O que é injeção de SQL?', resposta: "Quando o valor do usuário é colado no texto do comando e muda o seu sentido. Ex.: ' OR '1'='1 faz o WHERE devolver tudo." },
      { tema: 'Dados', pergunta: 'Por que parâmetros impedem a injeção de SQL?', resposta: 'O comando e o valor viajam separados; o banco trata o valor só como dado, nunca como SQL.' },
      { tema: 'Dados', pergunta: 'O que é uma transação?', resposta: 'Um grupo de comandos que acontece por inteiro ou não acontece (atomicidade). Se um falha, todos são desfeitos.' },
      { tema: 'Dados', pergunta: 'Por que a transferência bancária é o exemplo clássico de transação?', resposta: 'Debitar e creditar só fazem sentido juntos. Só o débito: o dinheiro some. Só o crédito: aparece do nada.' },
      { tema: 'Dados', pergunta: 'Que integridade o banco garante e qual fica no sistema?', resposta: 'O banco garante a estrutural (chaves, tipos, obrigatórios, únicos). As regras de negócio, que mudam mais e precisam de mensagens claras, ficam no sistema.' },

      // Cap. 7 — Segurança
      { tema: 'Segurança', pergunta: 'Autenticação × autorização.', resposta: 'Autenticação: "quem é você?" (login). Autorização: "o que você pode fazer?" (permissão). As duas são decididas no servidor.' },
      { tema: 'Segurança', pergunta: 'Por que esconder um botão na tela não protege uma rota?', resposta: 'Qualquer um pode chamar a rota direto (Swagger, F12, outro programa). A proteção precisa estar no servidor.' },
      { tema: 'Segurança', pergunta: 'Por que guardar hash da senha, e para que serve o salt?', resposta: 'Hash é um resumo irreversível: ninguém com acesso ao banco vê a senha. O salt é aleatório por usuário, então senhas iguais geram hashes diferentes (inutiliza rainbow tables).' },
      { tema: 'Segurança', pergunta: 'O que é XSS?', resposta: 'Script injetado na página que roda no navegador da vítima e tenta, por exemplo, roubar a credencial. Defesa: cookie HttpOnly e escapar o que o usuário digita.' },
      { tema: 'Segurança', pergunta: 'O que é CSRF?', resposta: 'Outro site faz o seu navegador enviar uma requisição usando a sua sessão. Defesas: cookie SameSite e/ou token antiforgery.' },
      { tema: 'Segurança', pergunta: 'O que é "seguro por padrão"?', resposta: 'Tudo começa fechado e só é aberto de forma explícita. Se esquecerem uma rota, ela fica fechada, não aberta.' },
      { tema: 'Segurança', pergunta: 'O que é o princípio do menor privilégio?', resposta: 'Cada usuário ou componente tem só o acesso de que precisa, nada além.' },

      // Cap. 8 — Qualidade
      { tema: 'Qualidade', pergunta: 'O que é acoplamento?', resposta: 'O quanto uma parte depende dos detalhes de outra. Baixo acoplamento deixa o código mais fácil de mudar e de testar.' },
      { tema: 'Qualidade', pergunta: 'O que é coesão?', resposta: 'O quanto as responsabilidades de uma classe ou módulo estão relacionadas. Alta coesão: cada parte faz uma coisa bem definida.' },
      { tema: 'Qualidade', pergunta: 'O que é injeção de dependência?', resposta: 'A classe declara do que precisa (de preferência por interface) e quem a cria entrega a implementação. Ela não sabe se recebeu a peça real ou um mock.' },
      { tema: 'Qualidade', pergunta: 'O que é um teste unitário?', resposta: 'Verifica um comportamento isolado do resto, no padrão Arrange, Act, Assert (preparar, executar, verificar).' },
      { tema: 'Qualidade', pergunta: 'O que é um mock (dublê de teste)?', resposta: 'Um objeto falso que substitui uma dependência real: devolve o que o teste mandar e registra as chamadas recebidas.' },
      { tema: 'Qualidade', pergunta: 'Teste com dublê × teste com banco real.', resposta: 'Dublê: verifica a regra isolada, rápido e estável. Banco real: verifica a integração (SQL, UNIQUE, transação), mais lento e frágil.' },

      // Padrões de projeto clássicos
      { tema: 'Padrões de projeto', pergunta: 'O que é um padrão de projeto?', resposta: 'Uma solução comprovada para um problema recorrente de projeto, com nome conhecido, que facilita a comunicação entre desenvolvedores.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Repository: o que faz?', resposta: 'Esconde o acesso a dados atrás de uma interface com métodos do domínio (BuscarPorId, Inserir). Quem usa não sabe se há SQL, ORM ou um mock por trás.' },
      { tema: 'Padrões de projeto', pergunta: 'O que é um DTO (Data Transfer Object)?', resposta: 'Objeto só com dados, usado para transportar informação entre camadas ou pela rede, sem regras. Separa o formato da API do modelo interno.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Singleton: o que faz?', resposta: 'Garante uma única instância de uma classe com acesso global. Cuidado: vira um estado global difícil de testar.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Factory: o que faz?', resposta: 'Centraliza a criação de objetos: quem pede não precisa saber qual classe concreta será instanciada.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Strategy: o que faz?', resposta: 'Encapsula algoritmos intercambiáveis atrás de uma interface (ex.: diferentes cálculos de frete) e permite trocar o algoritmo sem mudar quem o usa.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Observer: o que faz?', resposta: 'Um objeto avisa automaticamente todos os interessados quando muda. É a ideia por trás do publish/subscribe e dos eventos.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Adapter: o que faz?', resposta: 'Converte a interface de uma classe na interface que o cliente espera, como um adaptador de tomada. Útil para integrar bibliotecas externas.' },
      { tema: 'Padrões de projeto', pergunta: 'Padrão Facade: o que faz?', resposta: 'Oferece uma interface simples para um conjunto complexo de classes, escondendo os detalhes de quem usa.' },

      // Cap. 9 — Versionamento
      { tema: 'Versionamento', pergunta: 'Controle de versões centralizado × distribuído.', resposta: 'Centralizado (SVN): um servidor guarda o histórico. Distribuído (Git): cada pessoa tem a cópia completa e pode commitar sem conexão.' },
      { tema: 'Versionamento', pergunta: 'Duas vantagens do controle de versões distribuído.', resposta: 'Trabalhar sem conexão (commit, histórico e branches locais) e não ter ponto único de falha (cada cópia é um backup). Operações locais são mais rápidas.' },
      { tema: 'Versionamento', pergunta: 'O que é o integration hell?', resposta: 'Ramos que vivem muito tempo isolados geram muitos conflitos difíceis na hora de juntar. Solução: integrar com frequência, em ramos curtos.' },
      { tema: 'Versionamento', pergunta: 'Monorepo × multirepo.', resposta: 'Monorepo: vários projetos num repositório, mudanças atômicas e reúso fácil. Multirepo: um repositório por projeto, autonomia das equipes, mas mudanças entre sistemas exigem coordenação.' },
      { tema: 'Versionamento', pergunta: 'O que é um Pull Request?', resposta: 'Pedido para juntar um ramo ao principal, com espaço para revisão e discussão do código antes do merge.' },

      // Cap. 10 — CI/CD
      { tema: 'CI/CD', pergunta: 'O que é DevOps?', resposta: 'Aproximação entre desenvolvimento e operação, automatizando o caminho do código até a produção.' },
      { tema: 'CI/CD', pergunta: 'O que é integração contínua (CI)?', resposta: 'Integrar ao ramo principal com frequência (ao menos uma vez por dia); a cada integração, um servidor compila e roda os testes automaticamente.' },
      { tema: 'CI/CD', pergunta: 'Entrega contínua × deployment contínuo.', resposta: 'Entrega contínua: todo código integrado fica pronto para produção, mas uma pessoa decide publicar. Deployment contínuo: publica automaticamente se passar nos testes.' },
      { tema: 'CI/CD', pergunta: 'Banco ou site de notícias: entrega ou deployment contínuo?', resposta: 'Banco: entrega contínua, com aprovação humana (risco e regulação). Site de notícias: deployment contínuo (erro custa menos, velocidade importa).' },
      { tema: 'CI/CD', pergunta: 'O que acontece quando o build quebra na CI?', resposta: 'Vira prioridade: ninguém integra em cima de um erro até ele ser corrigido.' },
      { tema: 'CI/CD', pergunta: 'O que são feature flags e qual o risco delas?', resposta: 'Chaves que permitem integrar código incompleto sem ativá-lo. Risco: se não forem removidas, enchem o código de ifs e combinações nunca testadas (dívida técnica).' },

      // Cap. 11 — Refatoração com IA
      { tema: 'Refatoração com IA', pergunta: 'O que é refatorar?', resposta: 'Melhorar a estrutura interna do código sem alterar o comportamento.' },
      { tema: 'Refatoração com IA', pergunta: 'Refatorar × corrigir erro × criar funcionalidade.', resposta: 'Refatorar: muda a estrutura, comportamento igual. Corrigir: muda o comportamento (errado → certo). Criar: acrescenta comportamento. Não misturar num commit.' },
      { tema: 'Refatoração com IA', pergunta: 'Cite code smells comuns em código gerado por IA.', resposta: 'Duplicação, métodos longos, regra na camada errada, nomes genéricos e código além do pedido (inclusive dependências desnecessárias).' },
      { tema: 'Refatoração com IA', pergunta: 'Por que os testes são condição para aceitar uma refatoração da IA?', resposta: 'São a prova de que o comportamento não mudou. Se os testes continuam passando, as regras cobertas continuam iguais.' },
      { tema: 'Refatoração com IA', pergunta: 'Como fazer um bom pedido de refatoração à IA?', resposta: 'Nomear a técnica (extrair método, renomear, mover regra), limitar o escopo a um passo e dizer o que não pode mudar. Evitar "melhore o código".' },
      { tema: 'Refatoração com IA', pergunta: 'Quem responde pelo código gerado pela IA?', resposta: 'O estudante/desenvolvedor. A IA gera rápido, mas o julgamento (o que mudar, por que e se ficou melhor) e a responsabilidade são de quem aceita.' },
      { tema: 'Refatoração com IA', pergunta: 'A refatoração funciona, mas você não entende parte dela. E agora?', resposta: 'Não aceita ainda: pede explicação ou simplificação; se continuar obscuro, desfaz. Você precisa conseguir manter e explicar o código.' }
    ]
  },

  retrogames: {
    nome: 'Usado no RetroGames',
    descricao: 'Como cada conceito aparece no projeto: camadas, códigos, segurança, banco, testes e sprint.',
    cartoes: [
      // Stack
      { tema: 'Stack', pergunta: 'Qual é a stack do RetroGames?', resposta: 'Back: C# e .NET 10, ASP.NET Core (controllers), FluentValidation, ADO.NET + MySqlConnector, MySQL 8, xUnit + Moq. Front: React + Vite, Bootstrap, React Router, Axios.' },
      { tema: 'Stack', pergunta: 'O RetroGames usa ORM?', resposta: 'Não. Usa ADO.NET com SQL escrito à mão no Repository. O professor proibiu Entity Framework e Dapper por escolha didática.' },
      { tema: 'Stack', pergunta: 'Onde ficam a connection string e a senha do admin inicial?', resposta: 'No arquivo .env, lido pelo DotNetEnv e fora do Git. Só o .env.example (com SUA_SENHA) é versionado.' },
      { tema: 'Stack', pergunta: 'Para que serve o Swagger no projeto?', resposta: 'Documenta a API (OpenAPI) e permite testar as rotas pelo navegador em /swagger.' },

      // Camadas
      { tema: 'Camadas', pergunta: 'Qual é o fluxo das camadas no back-end?', resposta: 'Controller → Service → Repository → MySQL. A resposta faz o caminho inverso.' },
      { tema: 'Camadas', pergunta: 'O que o Controller faz e não faz?', resposta: 'Recebe a requisição, chama o Service e devolve o envelope com o status HTTP. Não tem regra de negócio nem SQL.' },
      { tema: 'Camadas', pergunta: 'O que o Validator (FluentValidation) confere?', resposta: 'Só o formato: obrigatório, tamanho, faixa (ex.: quantidade de 1 a 10). Não consulta o banco. Falhou → 400, código 3.' },
      { tema: 'Camadas', pergunta: 'O que o Service faz e não faz?', resposta: 'Regras de negócio, transações e junção de tabelas com LINQ. Não conhece HTTP nem SQL: pede dados ao Repository e lança BusinessRuleException quando uma regra falha.' },
      { tema: 'Camadas', pergunta: 'O que o Repository faz e não faz?', resposta: 'Executa SQL parametrizado (@parametro), uma tabela por consulta, e mapeia coluna → propriedade. Não decide regras nem abre transação.' },
      { tema: 'Camadas', pergunta: '"Quantidade até 10" e "quantidade até o estoque": quem confere cada uma?', resposta: 'Até 10 é formato → Validator. Até o estoque depende do banco → Service (erro 111).' },
      { tema: 'Camadas', pergunta: 'Por que o Repository não usa JOIN?', resposta: 'Regra didática: cada consulta lê uma tabela só e o Service combina os dados com LINQ (ex.: PedidoDetalheServiceModel). No mercado o comum é JOIN ou ORM.' },
      { tema: 'Camadas', pergunta: 'Frase para lembrar a separação de responsabilidades.', resposta: 'Ninguém fala de HTTP abaixo do Controller, e ninguém fala de SQL acima do Repository.' },
      { tema: 'Camadas', pergunta: 'O RetroGames é monólito ou microsserviços?', resposta: 'Monólito em camadas: uma API e um banco, implantados juntos. Simples de rodar, testar e depurar, e a compra cabe numa transação.' },
      { tema: 'Camadas', pergunta: 'Se o RetroGames ganhasse um app de celular, o que seria reaproveitado?', resposta: 'A API inteira (Controllers, Services, Repositories, banco e regras). Só a interface seria feita de novo.' },

      // API e códigos
      { tema: 'API e códigos', pergunta: 'Qual é o formato de toda resposta da API?', resposta: 'O envelope { responseCode, data, errorMessage }.' },
      { tema: 'API e códigos', pergunta: 'Status HTTP × responseCode: qual a diferença?', resposta: 'O status diz o tipo de erro (409, 404...). O responseCode diz exatamente qual regra falhou (107, 111...).' },
      { tema: 'API e códigos', pergunta: 'Quais são os responseCodes 0 a 6?', resposta: '0 sucesso · 1 erro inesperado (500) · 2 modelo nulo · 3 validação (400) · 4 não autenticado (401) · 5 acesso negado (403) · 6 credenciais inválidas (401).' },
      { tema: 'API e códigos', pergunta: 'Que status a API usa para incluir, consultar e excluir?', resposta: 'Inclusão (POST): 201. Consulta, alteração e exclusão: 200 com envelope. A API nunca usa 204.' },
      { tema: 'API e códigos', pergunta: 'Como um erro de negócio vira resposta HTTP?', resposta: 'O Service lança BusinessRuleException(BusinessErrors.X). Cada erro já tem código, mensagem e status. O GlobalExceptionHandler monta a resposta no envelope.' },
      { tema: 'API e códigos', pergunta: 'Códigos 106 e 107?', resposta: '106: e-mail já cadastrado (409). 107: nome de gênero repetido (409).' },
      { tema: 'API e códigos', pergunta: 'Códigos 105 e 108?', resposta: '105: gênero não encontrado (404). 108: não pode excluir gênero com jogos (409).' },
      { tema: 'API e códigos', pergunta: 'Códigos 109 e 112?', resposta: '109: pedido não encontrado (404). 112: situação de pedido não encontrada (404).' },
      { tema: 'API e códigos', pergunta: 'Códigos 110 e 111?', resposta: '110: jogo inexistente ou inativo no carrinho (400). 111: estoque insuficiente (409).' },
      { tema: 'API e códigos', pergunta: 'Código 113?', resposta: 'Cliente tentando ver o pedido de outro cliente: 403. É barrado pelo Service (regra de negócio), não pelo perfil.' },
      { tema: 'API e códigos', pergunta: 'Códigos 100 a 104 (Catálogo)?', resposta: '100 plataforma não encontrada · 101 plataforma com nome repetido · 102 plataforma com jogos · 103 jogo não encontrado · 104 condição não encontrada.' },
      { tema: 'API e códigos', pergunta: 'Por que o front não precisa de CORS no RetroGames?', resposta: 'O proxy do Vite: o front (5173) chama /api na própria origem e o Vite repassa para a API (5080). Para o navegador é a mesma origem.' },

      // Banco e transação
      { tema: 'Banco e transação', pergunta: 'O que o banco do RetroGames guarda e o que não usa?', resposta: 'Só a estrutura: PK, FK padrão, tipos, NOT NULL e UNIQUE. Sem trigger, CHECK, CASCADE ou SET NULL: as regras ficam no Service.' },
      { tema: 'Banco e transação', pergunta: 'Qual a convenção de nomes do banco?', resposta: 'tb_ (tabela), co_seq_ (PK sequencial), co_ (código/FK), no_ (nome), ds_ (descrição), nu_ (número), vl_ (valor), qt_ (quantidade), dt_ (data), st_ (situação/booleano).' },
      { tema: 'Banco e transação', pergunta: 'Nome repetido: Service confere antes e o banco tem UNIQUE. Por que os dois?', resposta: 'O Service devolve a mensagem certa. Se duas requisições passarem juntas, o banco recusa a segunda (erro 1062), o Repository vira RegistroDuplicadoException e o Service converte no mesmo erro de negócio.' },
      { tema: 'Banco e transação', pergunta: 'O que a transação da compra (C04) agrupa?', resposta: 'Gravar o pedido, gravar os itens e baixar o estoque. Ou tudo acontece, ou nada é gravado.' },
      { tema: 'Banco e transação', pergunta: 'Quem abre a transação e como?', resposta: 'O PedidoService, com TransactionScope (ReadCommitted, TransactionScopeAsyncFlowOption.Enabled) e transactionScope.Complete() no fim.' },
      { tema: 'Banco e transação', pergunta: 'Para que serve o SELECT ... FOR UPDATE na compra?', resposta: 'Trava as linhas dos jogos até o fim da transação, para duas compras do último exemplar não passarem juntas.' },
      { tema: 'Banco e transação', pergunta: 'De onde vem o preço do pedido?', resposta: 'Sempre do banco, nunca do front. Senão o cliente poderia mudar o preço pelo F12.' },
      { tema: 'Banco e transação', pergunta: 'Por que tb_item_pedido guarda vl_unitario?', resposta: 'Para registrar o preço no momento da compra. Se o preço do jogo mudar depois, o pedido antigo continua certo.' },
      { tema: 'Banco e transação', pergunta: 'Quais tabelas o módulo de compras acrescentou?', resposta: 'tb_situacao_pedido, tb_pedido e tb_item_pedido (script 04_modulo_compras.sql).' },
      { tema: 'Banco e transação', pergunta: 'Como o RetroGames exclui um jogo?', resposta: 'Exclusão lógica: marca st_ativo como falso em vez de apagar a linha.' },

      // Segurança
      { tema: 'Segurança', pergunta: 'Como o RetroGames mantém o usuário logado?', resposta: 'Sessão no cookie retrogames.sessao: HttpOnly, SameSite=Strict, expiração deslizante de 2 horas. Nada de token no localStorage.' },
      { tema: 'Segurança', pergunta: 'O que o HttpOnly e o SameSite=Strict protegem?', resposta: 'HttpOnly: o JavaScript não lê o cookie, então XSS não rouba. SameSite=Strict: o cookie não vai em requisições de outros sites, o que bloqueia CSRF.' },
      { tema: 'Segurança', pergunta: 'O RetroGames usa token CSRF?', resposta: 'Não. O SameSite=Strict é a defesa contra CSRF (definido no AGENTS.md).' },
      { tema: 'Segurança', pergunta: 'Como funciona o "seguro por padrão" na API?', resposta: 'A FallbackPolicy exige login em toda rota. Públicas só com [AllowAnonymous]; gravações do admin com [Authorize(Policy = Politicas.Administrador)].' },
      { tema: 'Segurança', pergunta: 'Como as senhas são guardadas?', resposta: 'Com PasswordHasher (PBKDF2 + salt). Nunca em texto.' },
      { tema: 'Segurança', pergunta: 'Por que o login errado dá a mesma mensagem (401 · 6) para e-mail inexistente e senha errada?', resposta: 'Para não revelar quais e-mails existem no sistema.' },
      { tema: 'Segurança', pergunta: 'No cadastro, de onde vem o perfil do usuário?', resposta: 'Do Service, que sempre usa Cliente. O perfil não vem do JSON, senão alguém se cadastraria como admin.' },
      { tema: 'Segurança', pergunta: 'A RotaProtegida do React protege as rotas?', resposta: 'Não. Ela só melhora a navegação (redireciona para o login). Quem protege é a API.' },
      { tema: 'Segurança', pergunta: 'Como é criado o primeiro administrador?', resposta: 'Na subida da API, GarantirAdministradorInicialAsync cria o admin com os dados do .env se ainda não existir nenhum.' },
      { tema: 'Segurança', pergunta: 'Quem vê jogos inativos (RN04)?', resposta: 'Só o administrador. Para os demais, incluirInativos é ignorado e jogo inativo dá 404.' },

      // Testes e DI
      { tema: 'Testes e DI', pergunta: 'O que o PedidoService recebe no construtor?', resposta: 'IRepositorySet (interface que reúne os repositórios) e IUsuarioAtualService (quem está logado).' },
      { tema: 'Testes e DI', pergunta: 'Onde ficam os registros da injeção de dependência?', resposta: 'Em InjecaoDependenciaConfig, com AddScoped<IPedidoService, PedidoService>() (um objeto novo por requisição).' },
      { tema: 'Testes e DI', pergunta: 'Explique a injeção de dependência com a analogia do carro.', resposta: 'O Service é o motor: recebe as peças prontas no construtor. Na API, o .NET encaixa as peças reais; no teste, você encaixa peças falsas (mocks).' },
      { tema: 'Testes e DI', pergunta: 'Para que serve Setup(...).ReturnsAsync(...) no Moq?', resposta: 'Programa o mock: "quando chamarem este método, devolva isto" (ex.: finge que o jogo tem estoque 2).' },
      { tema: 'Testes e DI', pergunta: 'Para que serve Verify(..., Times.Never)?', resposta: 'Confere que um método NÃO foi chamado, por exemplo, que nenhum pedido foi gravado quando faltou estoque.' },
      { tema: 'Testes e DI', pergunta: 'Qual é o formato do nome dos testes?', resposta: 'Metodo_Cenario_Resultado. Ex.: Inserir_EstoqueInsuficiente_LancaEstoqueInsuficiente.' },
      { tema: 'Testes e DI', pergunta: 'Por que testar também o caminho que dá certo?', resposta: 'Um Service que recusasse tudo passaria em todos os testes de erro.' },
      { tema: 'Testes e DI', pergunta: 'Quantos testes o projeto tem e como rodar?', resposta: '41 testes de Services (26 do desafio: 15 de Pedido, 8 de Gênero, 3 de cadastro). Rodam com dotnet test, sem banco.' },
      { tema: 'Testes e DI', pergunta: 'O RetroGames tem integração contínua?', resposta: 'Não. Cada um roda dotnet test e npm run build antes do commit. Um GitHub Actions poderia rodar isso a cada push ou PR.' },

      // Front-end
      { tema: 'Front-end', pergunta: 'Onde fica o carrinho (C03)?', resposta: 'No navegador (localStorage, chave retrogames.carrinho). A API não sabe do carrinho; só recebe os itens na finalização.' },
      { tema: 'Front-end', pergunta: 'Quais as regras do carrinho?', resposta: 'Jogo esgotado não entra; quantidade de 1 a 10, sem passar do estoque; o preço guardado é só para exibir.' },
      { tema: 'Front-end', pergunta: 'O que o front envia ao finalizar a compra?', resposta: 'POST /api/Pedido com { itens: [{ idJogo, quantidade }] }. Nunca o preço.' },
      { tema: 'Front-end', pergunta: 'Cite duas heurísticas de Nielsen no RetroGames.', resposta: 'Visibilidade do status (botão "Finalizando...", contador do carrinho) e prevenção de erros (botão desabilitado "Esgotado").' },
      { tema: 'Front-end', pergunta: 'Como o front sabe quem está logado?', resposta: 'O AutenticacaoProvider chama GET /api/Autenticacao/eu; o cookie de sessão vai junto automaticamente.' },

      // Sprint e Git
      { tema: 'Sprint e Git', pergunta: 'Qual o formato das histórias de usuário?', resposta: '"Como [perfil], quero [ação], para [benefício]", com critérios de aceite em cada história.' },
      { tema: 'Sprint e Git', pergunta: 'Como os commits do desafio deveriam ser escritos?', resposta: 'Citando a história. Ex.: "C04: baixa o estoque na transação do pedido".' },
      { tema: 'Sprint e Git', pergunta: 'Como o grupo organizou os ramos?', resposta: 'Um ramo curto por história (ex.: c01-cadastro), Pull Request para a main, git pull antes de começar, cada um commitando com a própria conta.' },
      { tema: 'Sprint e Git', pergunta: 'O repositório do RetroGames é monorepo ou multirepo?', resposta: 'Monorepo: API, front-end e scripts SQL juntos. Mudar o contrato da API e a tela entra num commit só.' },
      { tema: 'Sprint e Git', pergunta: 'Qual foi a ferramenta e o período da sprint?', resposta: 'GitHub Projects, de 20/11 a 29/11, com colunas Todo → In Progress → Done.' },
      { tema: 'Sprint e Git', pergunta: 'O que é o AGENTS.md?', resposta: 'O contrato de padrões entre a equipe e a IA: camadas, nomes, segurança e "não invente rotas nem códigos".' },
      { tema: 'Sprint e Git', pergunta: 'Quais são as 8 histórias do módulo de compras?', resposta: 'C01 cadastro · C02 menu do cliente · C03 carrinho · C04 finalizar compra · C05 meus pedidos · C06 detalhe do pedido · C07 gestão de pedidos · C08 gêneros.' }
    ]
  }
};
