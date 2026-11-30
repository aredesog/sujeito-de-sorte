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
    nome: 'Arquitetura do RetroGames',
    descricao: 'Os padrões de arquitetura que todo RetroGames segue, sem depender de nomes de classes de cada grupo.',
    cartoes: [
      // Visão geral
      { tema: 'Visão geral', pergunta: 'Qual é a arquitetura geral do RetroGames?', resposta: 'Uma SPA (front-end em React) que conversa com uma API REST (back-end em .NET), que acessa um banco relacional (MySQL). O back-end é um monólito organizado em camadas.' },
      { tema: 'Visão geral', pergunta: 'Por que o RetroGames é um monólito, e isso é um problema?', resposta: 'Uma só API e um só banco, implantados juntos. Não é problema: para equipe pequena e domínio pequeno é mais simples de rodar, testar e depurar, e a compra cabe numa transação. Monólito organizado em camadas não é bola de lama.' },
      { tema: 'Visão geral', pergunta: 'Por que separar front-end e back-end numa SPA + API?', resposta: 'A API concentra regras e dados e pode ser usada por qualquer cliente (site, app de celular, outro sistema). O front cuida só da experiência do usuário. Um app novo reaproveitaria toda a API.' },
      { tema: 'Visão geral', pergunta: 'Que decisões do RetroGames seriam caras de reverter?', resposta: 'Banco (todo o SQL e os dados), linguagem do back-end (reescrever a API) e o modo de autenticação. Trocar a biblioteca de estilo do front seria barato.' },
      { tema: 'Visão geral', pergunta: 'Por que o projeto não usa ORM?', resposta: 'Escolha didática: escrever o SQL à mão mostra exatamente o que vai ao banco (parâmetros, consultas, transação). No mercado é comum usar ORM, que gera o SQL e economiza código.' },

      // Camadas
      { tema: 'Camadas', pergunta: 'Quais são as camadas do back-end e a regra entre elas?', resposta: 'Controller → Service → Repository → banco. Cada camada só chama a de baixo; a resposta volta pelo caminho inverso.' },
      { tema: 'Camadas', pergunta: 'Qual é a responsabilidade do Controller?', resposta: 'Receber a requisição HTTP, chamar o Service e devolver a resposta com o status. Não contém regra de negócio nem SQL.' },
      { tema: 'Camadas', pergunta: 'Qual é a responsabilidade do Service?', resposta: 'Aplicar as regras de negócio, controlar transações e combinar dados de várias tabelas. Não conhece HTTP nem SQL: pede os dados ao Repository.' },
      { tema: 'Camadas', pergunta: 'Qual é a responsabilidade do Repository?', resposta: 'Executar o SQL parametrizado e transformar as linhas do banco em objetos. Não decide regras.' },
      { tema: 'Camadas', pergunta: 'Validação de formato × regra de negócio: onde fica cada uma?', resposta: 'Formato (obrigatório, tamanho, faixa) fica no Validator, sem consultar o banco, e gera 400. Regra que depende do estado do sistema (estoque, nome repetido, dono do pedido) fica no Service.' },
      { tema: 'Camadas', pergunta: 'Por que o Controller não acessa o banco direto?', resposta: 'As regras ficariam espalhadas e duplicadas pelos Controllers, a troca do banco afetaria a camada de HTTP e não daria para testar as regras isoladas.' },
      { tema: 'Camadas', pergunta: 'Por que cada consulta lê uma tabela só e o Service junta os dados?', resposta: 'Regra didática para separar acesso a dados (Repository) de montagem do resultado (Service, com LINQ). No mercado o comum é JOIN no SQL ou ORM.' },
      { tema: 'Camadas', pergunta: 'Frase-resumo das responsabilidades das camadas.', resposta: 'Ninguém fala de HTTP abaixo do Controller, e ninguém fala de SQL acima do Repository.' },

      // API
      { tema: 'API', pergunta: 'Como a API do RetroGames segue o REST?', resposta: 'Recursos identificados por URL (/api/Jogo, /api/Pedido), métodos HTTP para as ações (GET, POST, PUT, DELETE), dados em JSON e status HTTP indicando o resultado.' },
      { tema: 'API', pergunta: 'Por que todas as respostas usam o mesmo envelope?', resposta: 'O formato { responseCode, data, errorMessage } é previsível: o front trata sucesso e erro sempre do mesmo jeito.' },
      { tema: 'API', pergunta: 'Status HTTP × código próprio da resposta: por que os dois?', resposta: 'O status diz a categoria do resultado (400, 404, 409...). O código próprio diz exatamente qual regra falhou, para o front mostrar a mensagem certa.' },
      { tema: 'API', pergunta: 'Que status usar para dados inválidos, não encontrado e conflito?', resposta: '400 para formato inválido, 404 para recurso que não existe, 409 para conflito com o que está gravado (nome repetido, registro com dependentes, estoque insuficiente).' },
      { tema: 'API', pergunta: 'Como um erro de regra de negócio vira resposta HTTP?', resposta: 'O Service lança uma exceção de negócio com o erro do catálogo (código, mensagem e status). Um tratador global de exceções transforma isso na resposta no envelope.' },
      { tema: 'API', pergunta: 'Por que centralizar os erros num catálogo?', resposta: 'Cada erro tem um código e uma mensagem únicos, definidos num lugar só. Evita mensagens duplicadas e códigos inventados.' },
      { tema: 'API', pergunta: 'API stateless: como ela sabe quem está logado?', resposta: 'Cada requisição carrega a identidade: o navegador envia o cookie de sessão em toda chamada.' },

      // Dados
      { tema: 'Dados', pergunta: 'O que o banco garante e o que fica no sistema?', resposta: 'O banco garante só a estrutura: chaves, tipos, obrigatórios e únicos. As regras de negócio ficam no Service, onde são testadas e geram mensagens claras.' },
      { tema: 'Dados', pergunta: 'Se o Service já confere nome repetido, por que o banco também tem UNIQUE?', resposta: 'É a segunda proteção: se duas requisições passarem ao mesmo tempo, o banco recusa a segunda, e o sistema converte esse erro no mesmo erro de negócio.' },
      { tema: 'Dados', pergunta: 'Como o RetroGames se protege de injeção de SQL?', resposta: 'Todo valor entra como parâmetro, nunca concatenado no texto do SQL.' },
      { tema: 'Dados', pergunta: 'Por que finalizar a compra precisa de transação?', resposta: 'Gravar o pedido, gravar os itens e baixar o estoque precisam acontecer juntos. Se um falha, tudo é desfeito, e não sobra pedido sem itens nem estoque baixado sem pedido.' },
      { tema: 'Dados', pergunta: 'Em que camada fica a transação e por quê?', resposta: 'No Service, porque é ele que sabe quais operações formam uma unidade de negócio. O Repository só executa cada comando.' },
      { tema: 'Dados', pergunta: 'Por que o item do pedido guarda o preço pago?', resposta: 'Para registrar o valor no momento da compra. Se o preço do jogo mudar depois, o pedido antigo continua correto.' },
      { tema: 'Dados', pergunta: 'Por que o jogo é desativado em vez de apagado?', resposta: 'Exclusão lógica: o jogo pode estar em pedidos antigos. Desativar o tira do catálogo sem quebrar o histórico.' },
      { tema: 'Dados', pergunta: 'Para que servem os scripts numerados na pasta do banco?', resposta: 'Cada mudança de estrutura vira um novo script, em ordem. Qualquer pessoa recria o banco do zero rodando os scripts na sequência.' },

      // Segurança
      { tema: 'Segurança', pergunta: 'Como o RetroGames mantém o usuário logado?', resposta: 'Sessão em cookie HttpOnly e SameSite=Strict, com expiração. Nenhum token no localStorage.' },
      { tema: 'Segurança', pergunta: 'O que o HttpOnly e o SameSite protegem?', resposta: 'HttpOnly: scripts da página não leem o cookie, então XSS não rouba a sessão. SameSite=Strict: o cookie não vai em requisições de outros sites, o que bloqueia CSRF.' },
      { tema: 'Segurança', pergunta: 'Como as senhas são guardadas?', resposta: 'Só o hash com salt. Ninguém com acesso ao banco consegue ver a senha.' },
      { tema: 'Segurança', pergunta: 'Como a API aplica "seguro por padrão"?', resposta: 'Toda rota exige login por padrão. As públicas (catálogo, login, cadastro) são abertas explicitamente, e as de administração exigem o perfil Administrador.' },
      { tema: 'Segurança', pergunta: 'Esconder o menu de administração no front protege o sistema?', resposta: 'Não. Melhora a navegação, mas qualquer um pode chamar a rota direto. Quem protege é a API.' },
      { tema: 'Segurança', pergunta: '401 × 403 no RetroGames.', resposta: '401: sem login (ex.: finalizar compra deslogado). 403: logado, mas sem permissão (ex.: cliente tentando cadastrar um jogo).' },
      { tema: 'Segurança', pergunta: 'Cliente tentando ver o pedido de outro cliente: quem barra?', resposta: 'O Service, por regra de negócio: o cliente tem o perfil certo para a rota, mas o pedido não é dele. É um 403 por regra, não por perfil.' },
      { tema: 'Segurança', pergunta: 'No cadastro, por que o perfil não vem da requisição?', resposta: 'Se viesse do JSON, alguém se cadastraria como administrador. O servidor sempre define o perfil Cliente.' },
      { tema: 'Segurança', pergunta: 'Por que o preço da compra vem do banco e não do front?', resposta: 'O front está nas mãos do usuário: ele poderia mudar o preço pelo F12. O servidor nunca confia em valores que pode calcular sozinho.' },
      { tema: 'Segurança', pergunta: 'Onde ficam senhas e connection string?', resposta: 'Fora do repositório (arquivo de ambiente ou segredos do usuário). Só um arquivo de exemplo, sem valores reais, é versionado.' },
      { tema: 'Segurança', pergunta: 'Por que o login responde igual para e-mail inexistente e senha errada?', resposta: 'Para não revelar quais e-mails estão cadastrados.' },

      // Front-end
      { tema: 'Front-end', pergunta: 'Por que o carrinho fica no navegador e não na API?', resposta: 'É um estado temporário do cliente. A API só recebe os itens na finalização e confere tudo de novo (existência, estoque, preço).' },
      { tema: 'Front-end', pergunta: 'Por que o front não precisa de CORS?', resposta: 'O servidor de desenvolvimento repassa as chamadas /api para a API (proxy). Para o navegador, front e API estão na mesma origem.' },
      { tema: 'Front-end', pergunta: 'O que as rotas protegidas do front fazem?', resposta: 'Redirecionam para o login quem não tem sessão ou perfil. É conveniência de navegação; a proteção real está na API.' },
      { tema: 'Front-end', pergunta: 'Dê exemplos de heurísticas de Nielsen numa loja como o RetroGames.', resposta: 'Visibilidade do status (contador do carrinho, "Finalizando..."), prevenção de erros (botão desabilitado para jogo esgotado), mensagens de erro claras por campo, ajuda (regra da senha embaixo do campo).' },
      { tema: 'Front-end', pergunta: 'Por que tratar os estados de carregando, vazio e erro?', resposta: 'O usuário sempre sabe o que está acontecendo e o que fazer: esperar, ir ao catálogo ou tentar de novo.' },

      // Testes e qualidade
      { tema: 'Testes e qualidade', pergunta: 'Como o Service recebe suas dependências?', resposta: 'Por injeção de dependência: recebe interfaces dos repositórios no construtor. O contêiner do .NET entrega as implementações reais na API.' },
      { tema: 'Testes e qualidade', pergunta: 'Por que depender de interfaces facilita os testes?', resposta: 'No teste, as interfaces recebem dublês (mocks) no lugar dos repositórios reais, e a regra do Service é testada sem banco.' },
      { tema: 'Testes e qualidade', pergunta: 'O que os testes unitários do RetroGames verificam?', resposta: 'As regras de negócio dos Services: cada erro esperado e também o caminho que dá certo.' },
      { tema: 'Testes e qualidade', pergunta: 'Como provar num teste que nada foi gravado quando a regra falha?', resposta: 'Verificando no mock que o método de gravação nunca foi chamado (ex.: Verify com Times.Never no Moq).' },
      { tema: 'Testes e qualidade', pergunta: 'Por que testar também o caminho feliz?', resposta: 'Um Service que recusasse tudo passaria em todos os testes de erro.' },
      { tema: 'Testes e qualidade', pergunta: 'Que padrão os testes seguem?', resposta: 'Arrange, Act, Assert (preparar, executar, verificar) e nomes no formato Metodo_Cenario_Resultado.' },
      { tema: 'Testes e qualidade', pergunta: 'Onde o RetroGames tem baixo acoplamento e alta coesão?', resposta: 'Cada camada tem uma responsabilidade (coesão) e depende da de baixo só por interface (baixo acoplamento): trocar o acesso a dados não muda as regras.' },

      // Processo
      { tema: 'Processo', pergunta: 'Como as histórias de usuário são escritas?', resposta: '"Como [perfil], quero [ação], para [benefício]", cada uma com critérios de aceite verificáveis.' },
      { tema: 'Processo', pergunta: 'Como o histórico do Git conta a sprint?', resposta: 'Um ramo curto por história, commits pequenos que citam a história e Pull Request para o ramo principal.' },
      { tema: 'Processo', pergunta: 'O repositório do RetroGames é monorepo ou multirepo?', resposta: 'Monorepo: API, front-end e scripts do banco juntos. Uma mudança de contrato da API e da tela entra num commit só.' },
      { tema: 'Processo', pergunta: 'O que o quadro da sprint precisa mostrar?', resposta: 'Objetivo e período, uma história por requisito com critérios de aceite, tarefas com responsável e o andamento (a fazer, fazendo, feito).' },
      { tema: 'Processo', pergunta: 'Qual prática de DevOps o RetroGames adotaria primeiro?', resposta: 'Integração contínua: um servidor compila e roda os testes a cada push, porque os testes já existem e é a base para a entrega contínua.' },
      { tema: 'Processo', pergunta: 'Para que serve o arquivo de diretrizes para a IA (AGENTS.md)?', resposta: 'Define os padrões que a IA deve seguir (camadas, nomes, segurança) e proíbe inventar requisitos, rotas e códigos. Quem aceita o código continua responsável por ele.' }
    ]
  }
};
