// Perguntas abertas para treinar respostas escritas (perguntas para reflexão do roteiro da Avaliação 2,
// mais algumas aplicadas ao RetroGames). Cada uma: tema, pergunta e uma resposta de referência.

window.PERGUNTAS = [
  {
    "capitulo": 1,
    "tema": "Cap. 1 · Stack",
    "pergunta": "Na stack do RetroGames, o que seria mais fácil de trocar e o que seria mais difícil? Por quê?",
    "resposta": "Mais fácil: o Bootstrap ou o Axios, que ficam só no front e, no caso do Axios, isolados num único arquivo (api.js). Mais difícil: o banco ou a linguagem do back-end. Trocar o MySQL mexe em todo SQL, nos tipos e nos dados gravados; trocar o C# é reescrever a API."
  },
  {
    "capitulo": 1,
    "tema": "Cap. 1 · Stack",
    "pergunta": "Compare escrever SQL à mão com usar uma ferramenta que gera o código (ORM).",
    "resposta": "À mão: controle total, você vê cada comando, mas escreve mais e repete mapeamento. ORM: produtividade e menos código repetido, mas esconde o SQL gerado, o que pode gerar consultas lentas sem você perceber."
  },
  {
    "capitulo": 1,
    "tema": "Cap. 1 · Stack",
    "pergunta": "Que critérios uma empresa com equipe pequena deve usar para escolher a stack?",
    "resposta": "Priorizar o que a equipe já domina, tecnologias maduras com boa comunidade e documentação, e baixo custo de manutenção. Equipe pequena não tem tempo para aprender e manter muitas ferramentas."
  },
  {
    "capitulo": 1,
    "tema": "Cap. 1 · Stack",
    "pergunta": "A equipe quer adotar uma tecnologia da moda que ninguém domina. O que considerar?",
    "resposta": "Pesar o ganho real contra o custo de aprendizado, o risco de a ferramenta ser abandonada e a dificuldade de contratar quem a conheça. Uma saída é testar numa parte pequena e isolada antes de adotar no sistema todo."
  },
  {
    "capitulo": 2,
    "tema": "Cap. 2 · Arquitetura",
    "pergunta": "Por que se diz que arquitetura é o conjunto de decisões difíceis de reverter?",
    "resposta": "Porque elas se espalham pelo sistema inteiro: todo o código, os dados e a equipe passam a depender delas. Mudar depois exige mexer em quase tudo, com o sistema em uso."
  },
  {
    "capitulo": 2,
    "tema": "Cap. 2 · Arquitetura",
    "pergunta": "Cite uma decisão de arquitetura do RetroGames e o custo de revertê-la com o sistema em produção.",
    "resposta": "Exemplo: o MySQL com SQL escrito à mão. Trocar por PostgreSQL exigiria revisar todo SQL de todos os Repositories, migrar os dados sem perder pedidos e testar de novo cada regra. Outro: a sessão por cookie; trocar por JWT mexeria na API, no front e na segurança."
  },
  {
    "capitulo": 2,
    "tema": "Cap. 2 · Arquitetura",
    "pergunta": "Como uma mudança simples se comporta num sistema com regras claras e numa bola de lama?",
    "resposta": "Com regras claras, a mudança fica numa camada só (ex.: nova regra de estoque só no PedidoService) e os testes mostram se algo quebrou. Na bola de lama, a mesma regra está espalhada por vários lugares, e mudar um ponto quebra outro sem aviso."
  },
  {
    "capitulo": 2,
    "tema": "Cap. 2 · Arquitetura",
    "pergunta": "Quais sinais mostram que um sistema está caminhando para a grande bola de lama?",
    "resposta": "Regra de negócio no Controller ou na tela; SQL fora do Repository; código duplicado; classes enormes que fazem de tudo; mudanças pequenas que quebram partes sem relação; ninguém consegue explicar onde fica cada coisa."
  },
  {
    "capitulo": 2,
    "tema": "Cap. 2 · Arquitetura",
    "pergunta": "Um atalho resolveria o problema mais rápido, mas quebra a regra de dependência entre camadas. O que fazer?",
    "resposta": "Não aceitar o atalho: o ganho é de minutos e o custo se acumula. Se a regra estiver mesmo atrapalhando, discutir com o grupo ou o professor e registrar a decisão, em vez de abrir uma exceção calada."
  },
  {
    "capitulo": 3,
    "tema": "Cap. 3 · Camadas e MVC",
    "pergunta": "Explique a regra de dependência da arquitetura em camadas e o que ela protege.",
    "resposta": "Cada camada só chama a de baixo, nunca a de cima nem pula camadas. Protege contra a bola de lama: uma mudança no banco afeta só o Repository, uma mudança de tela não toca nas regras."
  },
  {
    "capitulo": 3,
    "tema": "Cap. 3 · Camadas e MVC",
    "pergunta": "Por que, no RetroGames, o Controller não acessa o banco diretamente?",
    "resposta": "A regra de negócio ficaria espalhada pelos Controllers, duplicada e sem teste. Com o Service no meio, a regra fica num lugar só, sem depender de HTTP, e pode ser testada com mocks."
  },
  {
    "capitulo": 3,
    "tema": "Cap. 3 · Camadas e MVC",
    "pergunta": "Compare a arquitetura em três camadas com o MVC: semelhanças e diferenças.",
    "resposta": "Os dois separam interface de dados e regras. As camadas são uma pilha, com dependência só para baixo, e organizam o sistema inteiro. O MVC divide a interação com o usuário em três papéis que conversam entre si (a controladora atualiza o modelo, a visão mostra o modelo)."
  },
  {
    "capitulo": 3,
    "tema": "Cap. 3 · Camadas e MVC",
    "pergunta": "Se o RetroGames ganhasse um app de celular, o que seria reaproveitado e o que seria refeito?",
    "resposta": "Reaproveita a API inteira: Controllers, Services, Repositories, banco e regras. Faz de novo só a interface (telas e navegação do app). É a vantagem de a API não saber nada de tela."
  },
  {
    "capitulo": 3,
    "tema": "Cap. 3 · Camadas e MVC",
    "pergunta": "Divida um site de notícias em camadas, dizendo o que fica em cada uma.",
    "resposta": "Interface: páginas de lista, matéria e painel do editor. Regras: quem pode publicar, agendar publicação, matéria exclusiva para assinante. Dados: tabelas de matérias, autores, categorias e comentários."
  },
  {
    "capitulo": 4,
    "tema": "Cap. 4 · HTTP e REST",
    "pergunta": "Uma API REST não guarda estado. Então como ela sabe quem está logado?",
    "resposta": "A própria requisição carrega a identidade: o navegador envia o cookie de sessão em toda chamada, e a API lê dele quem é o usuário. O servidor não depende da requisição anterior para responder a atual."
  },
  {
    "capitulo": 4,
    "tema": "Cap. 4 · HTTP e REST",
    "pergunta": "Dê dois exemplos de operações do RetroGames com o verbo HTTP e o status de resposta.",
    "resposta": "Incluir plataforma: POST /api/Plataforma, 201 Created. Excluir plataforma: DELETE /api/Plataforma/{id}, 200 com o envelope. Outras: listar jogos GET 200; finalizar compra POST /api/Pedido 201; trocar situação PUT /api/Pedido/{id}/situacao 200."
  },
  {
    "capitulo": 4,
    "tema": "Cap. 4 · HTTP e REST",
    "pergunta": "Uma API que responde sempre 200 com o erro no corpo × uma que usa os status corretos: quem ganha com os status corretos?",
    "resposta": "O cliente (front, app, outro sistema), que trata o erro pelo status sem ler o corpo; o Axios, que trata 4xx/5xx como falha; ferramentas de monitoramento e cache; e quem depura, que vê o problema na aba Rede. Com 200 em tudo, cada cliente precisa inspecionar o corpo para saber se deu certo."
  },
  {
    "capitulo": 4,
    "tema": "Cap. 4 · HTTP e REST",
    "pergunta": "Por que o navegador bloqueia a leitura de respostas de origens diferentes?",
    "resposta": "Para um site malicioso não conseguir ler, com a sua sessão, dados de outro site em que você está logado (ex.: seu banco). Sem a regra, qualquer página aberta poderia ler respostas de outras origens."
  },
  {
    "capitulo": 4,
    "tema": "Cap. 4 · HTTP e REST",
    "pergunta": "Como fazer um chat que recebe mensagens sem recarregar, se no cliente-servidor o servidor não chama o cliente?",
    "resposta": "Polling: o cliente pergunta de tempos em tempos se há mensagem nova. Melhor: WebSocket (ou Server-Sent Events), uma conexão que o cliente abre e fica aberta, pela qual o servidor empurra as mensagens. No celular, notificações push."
  },
  {
    "capitulo": 5,
    "tema": "Cap. 5 · Distribuição",
    "pergunta": "Cite três desvantagens dos microsserviços.",
    "resposta": "Complexidade operacional: muitos serviços para implantar, monitorar e versionar. Rede: latência e falhas parciais (um serviço cai e os outros precisam lidar com isso). Dados distribuídos: uma operação que toca vários serviços não cabe numa transação simples de banco, e a consistência fica mais difícil."
  },
  {
    "capitulo": 5,
    "tema": "Cap. 5 · Distribuição",
    "pergunta": "Por que o RetroGames é um monólito? Quando faria sentido separá-lo?",
    "resposta": "Equipe pequena, domínio pequeno e prazo curto: um monolito é mais simples de construir, testar (dotnet test) e depurar, e a compra cabe numa única transação. Faria sentido separar se o sistema crescesse muito, com várias equipes, ou se uma parte (ex.: catálogo com muito acesso) precisasse escalar sozinha."
  },
  {
    "capitulo": 5,
    "tema": "Cap. 5 · Distribuição",
    "pergunta": "Fila × publish/subscribe: quando usar cada um?",
    "resposta": "Fila quando cada tarefa deve ser feita uma vez, por um trabalhador (processar pagamentos, gerar notas). Pub/sub quando vários interessados precisam reagir ao mesmo fato (pedido pago → estoque, e-mail, contabilidade)."
  },
  {
    "capitulo": 5,
    "tema": "Cap. 5 · Distribuição",
    "pergunta": "Explique o desacoplamento no espaço e no tempo com o evento \"pedido pronto\" de um app de entrega.",
    "resposta": "Espaço: o restaurante publica \"pedido pronto\" sem saber quem vai reagir (entregador, app do cliente, painel). Tempo: se o serviço de notificação estiver fora por um minuto, a mensagem espera na fila e é entregue quando ele voltar."
  },
  {
    "capitulo": 5,
    "tema": "Cap. 5 · Distribuição",
    "pergunta": "Quando um pedido é pago, o estoque, o e-mail e a contabilidade precisam reagir. Como organizar isso com mensagens?",
    "resposta": "O código do pedido só publica o evento \"pedido pago\". Estoque, e-mail e contabilidade assinam esse evento e cada um faz a sua parte. Adicionar um quarto interessado não muda o código do pedido, e uma falha no e-mail não impede o pagamento."
  },
  {
    "capitulo": 6,
    "tema": "Cap. 6 · Dados",
    "pergunta": "O que é injeção de SQL e por que os parâmetros a impedem?",
    "resposta": "É quando um valor digitado pelo usuário é colado no SQL e muda o comando (ex.: apagar ou ler dados que não devia). Com parâmetros, o comando e o valor viajam separados; o banco nunca interpreta o valor como SQL, só como dado."
  },
  {
    "capitulo": 6,
    "tema": "Cap. 6 · Dados",
    "pergunta": "SQL à mão × ORM: o que cada um esconde e o que cada um mostra?",
    "resposta": "O SQL à mão mostra exatamente o que vai para o banco e dá controle de desempenho, mas exige mais código e mapeamento manual. O ORM esconde o SQL gerado e o mapeamento, acelera o trabalho, mas pode gerar consultas ineficientes (ex.: várias consultas em laço) sem que o desenvolvedor perceba."
  },
  {
    "capitulo": 6,
    "tema": "Cap. 6 · Dados",
    "pergunta": "Na compra do RetroGames sem transação, a gravação dos itens falha. O que acontece com o pedido e o estoque?",
    "resposta": "Fica inconsistente: o pedido pode existir sem itens, ou o estoque de alguns jogos baixa e o de outros não. O cliente vê um pedido quebrado e a loja perde o controle do estoque. Com a transação, a falha desfaz tudo."
  },
  {
    "capitulo": 6,
    "tema": "Cap. 6 · Dados",
    "pergunta": "Por que a transferência bancária é o exemplo clássico de transação?",
    "resposta": "São dois comandos que só fazem sentido juntos: debitar uma conta e creditar outra. Se só o débito acontecer, o dinheiro some; se só o crédito, o dinheiro aparece do nada. A atomicidade garante que ou os dois acontecem ou nenhum."
  },
  {
    "capitulo": 7,
    "tema": "Cap. 7 · Segurança",
    "pergunta": "Diferencie autenticação de autorização com exemplos do RetroGames.",
    "resposta": "Autenticação: o login confere e-mail e senha e cria o cookie; sem ele, a API responde 401. Autorização: a Maria está logada como cliente, mas tenta POST /api/Plataforma; a API responde 403, porque só o administrador pode."
  },
  {
    "capitulo": 7,
    "tema": "Cap. 7 · Segurança",
    "pergunta": "Por que esconder um botão na tela não protege uma rota?",
    "resposta": "Qualquer um pode chamar a rota direto, pelo Swagger, pelo F12 ou por outro programa, sem passar pela tela. A proteção precisa estar no servidor, que confere sessão e perfil em toda requisição."
  },
  {
    "capitulo": 7,
    "tema": "Cap. 7 · Segurança",
    "pergunta": "\"Tudo aberto, fechando\" × \"tudo fechado, abrindo\": o que acontece se esquecerem de configurar uma rota?",
    "resposta": "No primeiro, a rota esquecida fica aberta para qualquer um: uma falha de segurança silenciosa. No segundo, ela fica fechada: o pior que acontece é alguém reclamar que não consegue acessar, e o erro aparece logo."
  },
  {
    "capitulo": 7,
    "tema": "Cap. 7 · Segurança",
    "pergunta": "Por que guardar senha em texto é grave mesmo sem vazamento? Para que serve o salt?",
    "resposta": "Quem tem acesso ao banco (administrador, backup, log) vê as senhas, e as pessoas repetem senha em outros sites. O salt faz senhas iguais virarem hashes diferentes, o que impede descobrir várias de uma vez e inutiliza tabelas prontas de hashes (rainbow tables)."
  },
  {
    "capitulo": 7,
    "tema": "Cap. 7 · Segurança",
    "pergunta": "Guardar o token num local que qualquer script lê facilita qual ataque? Como reduzir o risco?",
    "resposta": "XSS: um script injetado na página lê o token e o envia para o atacante, que se passa pelo usuário. Para reduzir: guardar a credencial em cookie HttpOnly, impedir a injeção de scripts (escapar o que o usuário digita) e usar prazo curto de expiração."
  },
  {
    "capitulo": 8,
    "tema": "Cap. 8 · Qualidade",
    "pergunta": "O que é acoplamento? Dê um exemplo de acoplamento alto e um de acoplamento baixo.",
    "resposta": "É o grau de dependência entre partes. Alto: um Controller que monta o SQL e abre a conexão, preso ao MySQL e impossível de testar sem banco. Baixo: o Service que só conhece a interface IJogoRepository; trocar o banco ou usar um mock não muda uma linha dele."
  },
  {
    "capitulo": 8,
    "tema": "Cap. 8 · Qualidade",
    "pergunta": "Por que depender de uma interface permite testar o Service sem banco?",
    "resposta": "O Service só conhece o contrato (os métodos da interface). No teste, entregamos um mock que cumpre o mesmo contrato e devolve dados prontos, sem conexão. O Service não percebe a diferença."
  },
  {
    "capitulo": 8,
    "tema": "Cap. 8 · Qualidade",
    "pergunta": "Teste com banco real × teste com dublê: o que cada um verifica melhor?",
    "resposta": "Com dublê, verifica a regra isolada, rápido e sem depender de dados ou rede; se falha, a causa está na regra. Com banco real, verifica a integração: se o SQL está certo, se o UNIQUE funciona, se a transação desfaz mesmo. É mais lento e mais frágil."
  },
  {
    "capitulo": 8,
    "tema": "Cap. 8 · Qualidade",
    "pergunta": "Se alguém apagar a conferência de nome duplicado do PlataformaService, o que acontece?",
    "resposta": "O teste de nome duplicado do PlataformaServiceTests falha no dotnet test, e o nome diz qual regra quebrou (foi feito de propósito na Aula 9). Sem testes, o erro só apareceria quando um usuário cadastrasse um nome repetido, e talvez só o UNIQUE salvaria, com uma mensagem pior."
  },
  {
    "capitulo": 8,
    "tema": "Cap. 8 · Qualidade",
    "pergunta": "O frete é calculado por um serviço externo. Como testar o cálculo da loja sem depender dele?",
    "resposta": "Esconder o serviço atrás de uma interface (ex.: IServicoFrete) e injetá-la. No teste, um mock devolve um valor fixo de frete, e o teste confere só o cálculo da loja (total, frete grátis acima de um valor etc.), sem rede."
  },
  {
    "capitulo": 9,
    "tema": "Cap. 9 · Versionamento",
    "pergunta": "Cite duas vantagens de um controle de versões distribuído, como o Git.",
    "resposta": "Trabalhar sem conexão (commit, histórico e branches são locais) e não ter ponto único de falha (cada cópia tem o histórico inteiro e serve de backup). Operações locais também são mais rápidas."
  },
  {
    "capitulo": 9,
    "tema": "Cap. 9 · Versionamento",
    "pergunta": "Qual a vantagem do monorepo quando uma mudança altera a API e a tela ao mesmo tempo?",
    "resposta": "As duas partes mudam juntas num commit (ou num Pull Request) atômico: nunca existe uma versão com a API nova e a tela velha. Fica fácil revisar, testar e desfazer tudo de uma vez."
  },
  {
    "capitulo": 9,
    "tema": "Cap. 9 · Versionamento",
    "pergunta": "Uma empresa com dez equipes e trinta sistemas: monorepo ou multirepo? Compare.",
    "resposta": "Monorepo: reúso de código e mudanças entre sistemas mais fáceis, padrões únicos; exige ferramentas de build e permissões para não ficar lento. Multirepo: cada equipe com autonomia e ciclo próprio; mudanças que atravessam sistemas viram coordenação entre vários repositórios e versões."
  },
  {
    "capitulo": 9,
    "tema": "Cap. 9 · Versionamento",
    "pergunta": "O que acontece se alguém trabalha 40 dias num ramo isolado e depois tenta juntar ao principal?",
    "resposta": "Integration hell: o principal mudou muito nesse tempo, e aparecem muitos conflitos, difíceis de entender e resolver. Pode quebrar funcionalidades que já estavam prontas. A solução é integrar com frequência, em ramos curtos."
  },
  {
    "capitulo": 9,
    "tema": "Cap. 9 · Versionamento",
    "pergunta": "Como organizar ramos e commits para que o histórico conte cada história da sprint?",
    "resposta": "Um ramo curto por história (c04-finalizar-compra), commits pequenos que citam o código (C04: ...), Pull Request revisado para a main e merge assim que a história funciona. Cada um commita com a própria conta."
  },
  {
    "capitulo": 10,
    "tema": "Cap. 10 · CI/CD",
    "pergunta": "Defina integração contínua, entrega contínua e deployment contínuo.",
    "resposta": "CI: integrar ao principal com frequência, com compilação e testes automáticos a cada integração. Entrega contínua: além disso, todo código integrado fica pronto para produção, e uma pessoa decide quando publicar. Deployment contínuo: a publicação é automática, sem decisão humana. A diferença está em até onde vai a automação e em quem aperta o botão."
  },
  {
    "capitulo": 10,
    "tema": "Cap. 10 · CI/CD",
    "pergunta": "Qual dessas práticas adotar primeiro no RetroGames? Por quê?",
    "resposta": "A integração contínua: é a base das outras e já temos os ingredientes (dotnet build, dotnet test, npm run build). Um GitHub Actions rodando isso em cada Pull Request pegaria quebras antes do merge, útil com cinco pessoas mexendo ao mesmo tempo."
  },
  {
    "capitulo": 10,
    "tema": "Cap. 10 · CI/CD",
    "pergunta": "Entrega contínua ou deployment contínuo: o que usar num banco e num site de notícias?",
    "resposta": "Banco: entrega contínua, com uma pessoa aprovando, por causa do risco, da regulação e de janelas de publicação. Site de notícias: deployment contínuo faz sentido, porque o risco de um erro é menor e a velocidade importa."
  },
  {
    "capitulo": 10,
    "tema": "Cap. 10 · CI/CD",
    "pergunta": "Que problemas causam as feature flags que nunca são removidas?",
    "resposta": "O código se enche de ifs, caminhos mortos e combinações de flags que ninguém testou; fica difícil saber qual comportamento está ativo. É dívida técnica e risco de alguém ligar sem querer um código antigo."
  },
  {
    "capitulo": 10,
    "tema": "Cap. 10 · CI/CD",
    "pergunta": "Duas pessoas fazem o carrinho e os pedidos em paralelo. Como integrar sem quebrar?",
    "resposta": "Ramos curtos e merges frequentes na main; git pull todo dia; dotnet test e npm run build passando antes de cada merge (idealmente automático na CI); contrato da API combinado antes, para front e back não se quebrarem; e, se uma parte ainda não estiver pronta, esconder a tela (sem link no menu) até terminar, como uma feature flag."
  },
  {
    "capitulo": 11,
    "tema": "Cap. 11 · Refatoração com IA",
    "pergunta": "Diferencie refatorar, corrigir erro e criar funcionalidade.",
    "resposta": "Refatorar muda a estrutura e mantém o comportamento igual. Corrigir um erro muda o comportamento (de errado para certo). Criar funcionalidade acrescenta comportamento novo. Misturar os três num commit só dificulta a revisão."
  },
  {
    "capitulo": 11,
    "tema": "Cap. 11 · Refatoração com IA",
    "pergunta": "Por que os testes são condição para aceitar uma refatoração feita pela IA?",
    "resposta": "Porque são a prova de que o comportamento não mudou. A IA pode alterar uma regra sem perceber (ex.: tirar a conferência de nome duplicado); se o dotnet test continua passando, as regras cobertas continuam iguais."
  },
  {
    "capitulo": 11,
    "tema": "Cap. 11 · Refatoração com IA",
    "pergunta": "Compare os pedidos à IA \"melhore este código\" e \"extraia a validação para um método separado, sem alterar o comportamento\".",
    "resposta": "O primeiro gera uma mudança grande e imprevisível (renomeia, reorganiza, às vezes muda lógica), difícil de revisar. O segundo produz uma mudança pequena e conhecida: a revisão só confere se a validação saiu inteira para o novo método e se os testes passam."
  },
  {
    "capitulo": 11,
    "tema": "Cap. 11 · Refatoração com IA",
    "pergunta": "Quais sinais mostram que um trecho gerado pela IA precisa ser refatorado antes de entrar?",
    "resposta": "Duplicação, método longo, regra na camada errada (ex.: SQL ou regra no Controller), nomes genéricos (dados, helper, processar), pacote novo que ninguém pediu, ou código que viola o AGENTS.md."
  },
  {
    "capitulo": 11,
    "tema": "Cap. 11 · Refatoração com IA",
    "pergunta": "A refatoração da IA funciona, mas você não entende parte dela. O que fazer?",
    "resposta": "Não aceita ainda. Pede para a IA explicar o trecho ou simplificar; se continuar obscuro, desfaz. Você responde pelo código e precisa conseguir manter e explicar, inclusive na avaliação."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Descreva o caminho de uma requisição de finalizar compra pelas camadas do RetroGames, da chegada até a resposta.",
    "resposta": "A autenticação confere a sessão (sem login: 401). O Validator confere o formato (quantidades na faixa; inválido: 400). O Controller chama o Service, que abre a transação, busca os jogos pelo Repository, confere se estão disponíveis e se há estoque, calcula o total com o preço do banco e grava pedido, itens e baixa de estoque. O Repository executa o SQL parametrizado. Se tudo der certo, a transação é confirmada e o Controller devolve 201 com o pedido no envelope; se uma regra falhar, a exceção de negócio desfaz a transação e o tratador global devolve o erro."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Escolha uma regra de negócio do RetroGames e explique em que camada ela fica, como é garantida e como é testada.",
    "resposta": "Exemplo: estoque insuficiente. Fica no Service, porque depende do estado do banco. Antes de gravar, o Service compara a quantidade pedida com o estoque; se faltar, lança uma exceção de negócio, a transação não grava nada e a API responde 409. No teste unitário, um mock do repositório devolve um jogo com pouco estoque; o teste confere que a exceção foi lançada e que o método de gravação nunca foi chamado."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Por que o RetroGames separa validação de formato e regra de negócio? Dê um exemplo de cada.",
    "resposta": "Porque têm naturezas diferentes. Formato pode ser conferido só olhando a requisição, sem banco (ex.: quantidade de 1 a 10, e-mail válido), e fica no Validator, gerando 400. Regra de negócio depende do estado do sistema (ex.: quantidade até o estoque, nome repetido, gênero com jogos), fica no Service, consulta o banco pelo Repository e gera o erro do catálogo."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Na arquitetura do RetroGames, por que existem dois tipos de 403?",
    "resposta": "Um vem da autorização por perfil: o usuário está logado, mas a rota exige administrador, e a API barra antes de chegar no Service. O outro vem de regra de negócio: o cliente pode usar a rota, mas o recurso não é dele (ex.: pedido de outro cliente), e quem barra é o Service ao comparar o dono com o usuário logado."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Quais decisões do RetroGames mostram que o servidor não confia no cliente?",
    "resposta": "O preço da compra vem do banco, não do front; o perfil no cadastro é definido pelo servidor; a API confere de novo estoque e disponibilidade na finalização, mesmo que o carrinho já tenha validado; e as rotas são protegidas na API, não só escondidas na tela."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Como a sessão é mantida e protegida no RetroGames, e por que não usar token no localStorage?",
    "resposta": "A sessão fica num cookie HttpOnly e SameSite=Strict. HttpOnly impede que scripts da página leiam o cookie, então um XSS não rouba a sessão; SameSite=Strict impede que o cookie seja enviado por outros sites, bloqueando CSRF. Um token no localStorage pode ser lido por qualquer script da página, o que facilita o roubo por XSS."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "Por que o RetroGames usa injeção de dependência, e como isso aparece nos testes?",
    "resposta": "O Service recebe interfaces dos repositórios no construtor em vez de criá-los. Na API, o contêiner do .NET entrega as implementações reais; no teste, entregam-se dublês (mocks) que devolvem o que o teste quer. Assim as regras são testadas isoladas, rápido e sem banco, e o acoplamento entre as camadas fica baixo."
  },
  {
    "capitulo": 12,
    "tema": "Arquitetura do RetroGames",
    "pergunta": "O RetroGames é um monólito. Explique por que essa foi uma boa escolha e quando valeria separar em serviços.",
    "resposta": "É uma aplicação única com um banco, organizada em camadas. Para equipe pequena e domínio pequeno, é mais simples de desenvolver, testar, implantar e depurar, e a compra cabe numa transação local. Valeria separar se várias equipes trabalhassem em partes independentes ou se uma parte (ex.: catálogo) precisasse escalar sozinha, aceitando o custo de rede, implantação e dados distribuídos."
  }
];
