window.CATALOGO = {
 "titulo": "Do Zero ao Dev",
 "subtitulo": "Plataforma de estudos",
 "descricao": "Cursos gratuitos em português para começar na programação: lógica com Python, terminal e Git, web e redes, segurança, PHP, AWS e uma trilha avançada para programar com IA.",
 "cursos": [
  {
   "id": "aws-cloud",
   "titulo": "AWS e computação em nuvem",
   "nivel": "Para quem está começando",
   "ordem": 6,
   "cor": "#FBBF24",
   "descricao": "Entenda a nuvem e use os serviços mais pedidos da AWS: IAM, S3, EC2, Lambda, bancos de dados e deploy automático, sem levar susto na fatura.",
   "extra": "laboratório local que imita a AWS, sem gastar nada",
   "aulas": [
    {
     "id": "01-o-que-e-nuvem-e-aws",
     "titulo": "O que é nuvem e o que é a AWS",
     "arquivo": "cursos/aws-cloud/01-o-que-e-nuvem-e-aws.html",
     "minutos": 25
    },
    {
     "id": "02-conta-segura-e-custos",
     "titulo": "Conta segura e controle de custos",
     "arquivo": "cursos/aws-cloud/02-conta-segura-e-custos.html",
     "minutos": 25
    },
    {
     "id": "03-iam-usuarios-papeis-e-politicas",
     "titulo": "IAM: usuários, papéis e políticas",
     "arquivo": "cursos/aws-cloud/03-iam-usuarios-papeis-e-politicas.html",
     "minutos": 35
    },
    {
     "id": "04-aws-cli",
     "titulo": "AWS CLI: a AWS pelo terminal",
     "arquivo": "cursos/aws-cloud/04-aws-cli.html",
     "minutos": 30
    },
    {
     "id": "05-s3-armazenamento-e-site-estatico",
     "titulo": "S3: armazenamento e site estático",
     "arquivo": "cursos/aws-cloud/05-s3-armazenamento-e-site-estatico.html",
     "minutos": 30
    },
    {
     "id": "06-ec2-e-redes-vpc",
     "titulo": "EC2 e redes: VPC, sub-redes e security groups",
     "arquivo": "cursos/aws-cloud/06-ec2-e-redes-vpc.html",
     "minutos": 35
    },
    {
     "id": "07-bancos-rds-e-dynamodb",
     "titulo": "Bancos de dados: RDS e DynamoDB",
     "arquivo": "cursos/aws-cloud/07-bancos-rds-e-dynamodb.html",
     "minutos": 30
    },
    {
     "id": "08-serverless-lambda-e-api-gateway",
     "titulo": "Serverless: Lambda e API Gateway",
     "arquivo": "cursos/aws-cloud/08-serverless-lambda-e-api-gateway.html",
     "minutos": 35
    },
    {
     "id": "09-infraestrutura-como-codigo-e-ci-cd",
     "titulo": "Infraestrutura como código e deploy com GitHub Actions",
     "arquivo": "cursos/aws-cloud/09-infraestrutura-como-codigo-e-ci-cd.html",
     "minutos": 35
    },
    {
     "id": "10-monitoramento-e-boas-praticas",
     "titulo": "Monitoramento, boas práticas e certificação",
     "arquivo": "cursos/aws-cloud/10-monitoramento-e-boas-praticas.html",
     "minutos": 30
    },
    {
     "id": "11-projeto-api-serverless",
     "titulo": "Projeto: API serverless com site no S3",
     "arquivo": "cursos/aws-cloud/11-projeto-api-serverless.html",
     "minutos": 45
    }
   ]
  },
  {
   "id": "git-github",
   "titulo": "Terminal, Git e GitHub",
   "nivel": "Para quem está começando",
   "ordem": 2,
   "cor": "#A78BFA",
   "descricao": "Use o terminal sem medo, versione seu código com Git e publique e colabore no GitHub.",
   "extra": "atividades no seu computador",
   "aulas": [
    {
     "id": "01-o-terminal",
     "titulo": "O terminal: o que é e por que usar",
     "arquivo": "cursos/git-github/01-o-terminal.html",
     "minutos": 20
    },
    {
     "id": "02-arquivos-e-pastas-no-terminal",
     "titulo": "Arquivos e pastas pelo terminal",
     "arquivo": "cursos/git-github/02-arquivos-e-pastas-no-terminal.html",
     "minutos": 30
    },
    {
     "id": "03-por-que-controle-de-versao",
     "titulo": "Por que controle de versão",
     "arquivo": "cursos/git-github/03-por-que-controle-de-versao.html",
     "minutos": 15
    },
    {
     "id": "04-primeiro-repositorio-e-commits",
     "titulo": "Primeiro repositório e commits",
     "arquivo": "cursos/git-github/04-primeiro-repositorio-e-commits.html",
     "minutos": 30
    },
    {
     "id": "05-historico-e-desfazer",
     "titulo": "Histórico e como desfazer",
     "arquivo": "cursos/git-github/05-historico-e-desfazer.html",
     "minutos": 25
    },
    {
     "id": "06-branches-e-merge",
     "titulo": "Branches e merge",
     "arquivo": "cursos/git-github/06-branches-e-merge.html",
     "minutos": 30
    },
    {
     "id": "07-github-remotos-push-pull",
     "titulo": "GitHub: remoto, push e pull",
     "arquivo": "cursos/git-github/07-github-remotos-push-pull.html",
     "minutos": 30
    },
    {
     "id": "08-pull-requests-e-colaboracao",
     "titulo": "Pull requests e colaboração",
     "arquivo": "cursos/git-github/08-pull-requests-e-colaboracao.html",
     "minutos": 25
    },
    {
     "id": "09-projeto-publicar-portfolio",
     "titulo": "Projeto: publique seu primeiro repositório",
     "arquivo": "cursos/git-github/09-projeto-publicar-portfolio.html",
     "minutos": 45,
     "tipo": "projeto"
    }
   ]
  },
  {
   "id": "php-web",
   "titulo": "PHP para sistemas web",
   "nivel": "Para quem está começando",
   "ordem": 5,
   "cor": "#818CF8",
   "descricao": "PHP do zero até um sistema web organizado: requisições, JSON, sessões, banco com PDO, segurança, orientação a objetos, Composer, camadas e testes.",
   "extra": "exercícios de PHP no navegador",
   "aulas": [
    {
     "id": "01-o-que-e-php",
     "titulo": "O que é PHP e como ele roda no servidor",
     "arquivo": "cursos/php-web/01-o-que-e-php.html",
     "minutos": 25
    },
    {
     "id": "02-variaveis-tipos-e-strings",
     "titulo": "Variáveis, tipos, strings e constantes",
     "arquivo": "cursos/php-web/02-variaveis-tipos-e-strings.html",
     "minutos": 30
    },
    {
     "id": "03-arrays",
     "titulo": "Arrays: listas, chaves e arrays aninhados",
     "arquivo": "cursos/php-web/03-arrays.html",
     "minutos": 35
    },
    {
     "id": "04-condicoes-e-lacos",
     "titulo": "Condições e laços",
     "arquivo": "cursos/php-web/04-condicoes-e-lacos.html",
     "minutos": 30
    },
    {
     "id": "05-funcoes-include-e-escopo",
     "titulo": "Funções, include/require e escopo",
     "arquivo": "cursos/php-web/05-funcoes-include-e-escopo.html",
     "minutos": 35
    },
    {
     "id": "06-requisicoes-get-post-e-json",
     "titulo": "Requisições: GET, POST e respostas JSON",
     "arquivo": "cursos/php-web/06-requisicoes-get-post-e-json.html",
     "minutos": 35
    },
    {
     "id": "07-sessoes-e-login",
     "titulo": "Sessões e login com senha segura",
     "arquivo": "cursos/php-web/07-sessoes-e-login.html",
     "minutos": 30
    },
    {
     "id": "08-banco-de-dados-com-pdo",
     "titulo": "Banco de dados com PDO",
     "arquivo": "cursos/php-web/08-banco-de-dados-com-pdo.html",
     "minutos": 40
    },
    {
     "id": "09-seguranca-em-php",
     "titulo": "Segurança em PHP",
     "arquivo": "cursos/php-web/09-seguranca-em-php.html",
     "minutos": 35
    },
    {
     "id": "10-orientacao-a-objetos",
     "titulo": "Orientação a objetos: classes e herança",
     "arquivo": "cursos/php-web/10-orientacao-a-objetos.html",
     "minutos": 40
    },
    {
     "id": "11-interfaces-traits-e-excecoes",
     "titulo": "Interfaces, traits e exceções",
     "arquivo": "cursos/php-web/11-interfaces-traits-e-excecoes.html",
     "minutos": 35
    },
    {
     "id": "12-namespaces-composer-e-autoload",
     "titulo": "Namespaces, Composer e autoload (PSR-4)",
     "arquivo": "cursos/php-web/12-namespaces-composer-e-autoload.html",
     "minutos": 30
    },
    {
     "id": "13-camadas-controller-service-repository",
     "titulo": "Organizando em camadas: controller, service e repository",
     "arquivo": "cursos/php-web/13-camadas-controller-service-repository.html",
     "minutos": 40
    },
    {
     "id": "14-testes-e-qualidade",
     "titulo": "Testes (PHPUnit), análise estática e PHP 7.4 → 8",
     "arquivo": "cursos/php-web/14-testes-e-qualidade.html",
     "minutos": 35
    },
    {
     "id": "15-projeto-cadastro-crud",
     "titulo": "Projeto: cadastro completo (CRUD) com API JSON",
     "arquivo": "cursos/php-web/15-projeto-cadastro-crud.html",
     "minutos": 60,
     "tipo": "projeto"
    }
   ]
  },
  {
   "id": "python-basico",
   "titulo": "Lógica e programação com Python",
   "nivel": "Para quem está começando",
   "ordem": 1,
   "cor": "#2DD4BF",
   "descricao": "Do zero ao primeiro programa útil: variáveis, decisões, repetições, listas e funções, com exercícios que rodam no navegador.",
   "extra": "exercícios com correção automática",
   "aulas": [
    {
     "id": "01-o-que-e-programar",
     "titulo": "O que é programar",
     "arquivo": "cursos/python-basico/01-o-que-e-programar.html",
     "minutos": 20
    },
    {
     "id": "02-variaveis-e-tipos",
     "titulo": "Variáveis e tipos de dados",
     "arquivo": "cursos/python-basico/02-variaveis-e-tipos.html",
     "minutos": 25
    },
    {
     "id": "03-entrada-e-operadores",
     "titulo": "Entrada, saída e operadores",
     "arquivo": "cursos/python-basico/03-entrada-e-operadores.html",
     "minutos": 25
    },
    {
     "id": "04-condicoes",
     "titulo": "Decisões com if, elif e else",
     "arquivo": "cursos/python-basico/04-condicoes.html",
     "minutos": 30
    },
    {
     "id": "05-repeticoes",
     "titulo": "Repetições com while e for",
     "arquivo": "cursos/python-basico/05-repeticoes.html",
     "minutos": 30
    },
    {
     "id": "06-listas-e-dicionarios",
     "titulo": "Listas e dicionários",
     "arquivo": "cursos/python-basico/06-listas-e-dicionarios.html",
     "minutos": 35
    },
    {
     "id": "07-funcoes",
     "titulo": "Funções",
     "arquivo": "cursos/python-basico/07-funcoes.html",
     "minutos": 30
    },
    {
     "id": "08-erros-e-depuracao",
     "titulo": "Erros e depuração",
     "arquivo": "cursos/python-basico/08-erros-e-depuracao.html",
     "minutos": 25
    },
    {
     "id": "09-projeto-lista-de-tarefas",
     "titulo": "Projeto: lista de tarefas no terminal",
     "arquivo": "cursos/python-basico/09-projeto-lista-de-tarefas.html",
     "minutos": 60,
     "tipo": "projeto"
    }
   ]
  },
  {
   "id": "seguranca-basica",
   "titulo": "Segurança básica",
   "nivel": "Para quem está começando",
   "ordem": 4,
   "cor": "#FB923C",
   "descricao": "Proteja suas contas e seu código: senhas, golpes, criptografia, segredos e as falhas mais comuns em aplicações web.",
   "extra": "exemplos práticos de ataque e defesa",
   "aulas": [
    {
     "id": "01-fundamentos-de-seguranca",
     "titulo": "Fundamentos de segurança",
     "arquivo": "cursos/seguranca-basica/01-fundamentos-de-seguranca.html",
     "minutos": 20
    },
    {
     "id": "02-senhas-e-autenticacao",
     "titulo": "Senhas, gerenciadores e MFA",
     "arquivo": "cursos/seguranca-basica/02-senhas-e-autenticacao.html",
     "minutos": 25
    },
    {
     "id": "03-phishing-e-engenharia-social",
     "titulo": "Phishing e engenharia social",
     "arquivo": "cursos/seguranca-basica/03-phishing-e-engenharia-social.html",
     "minutos": 20
    },
    {
     "id": "04-criptografia-e-https",
     "titulo": "Criptografia e HTTPS na prática",
     "arquivo": "cursos/seguranca-basica/04-criptografia-e-https.html",
     "minutos": 30
    },
    {
     "id": "05-segredos-no-codigo",
     "titulo": "Segredos no código",
     "arquivo": "cursos/seguranca-basica/05-segredos-no-codigo.html",
     "minutos": 25
    },
    {
     "id": "06-vulnerabilidades-web-owasp",
     "titulo": "Falhas comuns na web (OWASP Top 10)",
     "arquivo": "cursos/seguranca-basica/06-vulnerabilidades-web-owasp.html",
     "minutos": 30
    },
    {
     "id": "07-programando-com-seguranca",
     "titulo": "Programando com segurança",
     "arquivo": "cursos/seguranca-basica/07-programando-com-seguranca.html",
     "minutos": 35
    },
    {
     "id": "08-projeto-checklist-de-seguranca",
     "titulo": "Projeto: auditoria de segurança",
     "arquivo": "cursos/seguranca-basica/08-projeto-checklist-de-seguranca.html",
     "minutos": 45,
     "tipo": "projeto"
    }
   ]
  },
  {
   "id": "web-redes",
   "titulo": "Web e redes",
   "nivel": "Para quem está começando",
   "ordem": 3,
   "cor": "#60A5FA",
   "descricao": "Entenda o caminho de um clique até a resposta: IP, DNS, HTTP, APIs, e crie sua primeira página com HTML e CSS.",
   "extra": "editor de HTML ao vivo",
   "aulas": [
    {
     "id": "01-como-a-internet-funciona",
     "titulo": "Como a internet funciona",
     "arquivo": "cursos/web-redes/01-como-a-internet-funciona.html",
     "minutos": 20
    },
    {
     "id": "02-enderecos-ip-e-portas",
     "titulo": "Endereços IP e portas",
     "arquivo": "cursos/web-redes/02-enderecos-ip-e-portas.html",
     "minutos": 25
    },
    {
     "id": "03-dns",
     "titulo": "DNS: os nomes da internet",
     "arquivo": "cursos/web-redes/03-dns.html",
     "minutos": 20
    },
    {
     "id": "04-http-e-https",
     "titulo": "HTTP e HTTPS",
     "arquivo": "cursos/web-redes/04-http-e-https.html",
     "minutos": 30
    },
    {
     "id": "05-apis-e-json",
     "titulo": "APIs e JSON",
     "arquivo": "cursos/web-redes/05-apis-e-json.html",
     "minutos": 30
    },
    {
     "id": "06-html",
     "titulo": "HTML: a estrutura da página",
     "arquivo": "cursos/web-redes/06-html.html",
     "minutos": 30
    },
    {
     "id": "07-css",
     "titulo": "CSS: o visual da página",
     "arquivo": "cursos/web-redes/07-css.html",
     "minutos": 30
    },
    {
     "id": "08-projeto-pagina-no-github-pages",
     "titulo": "Projeto: sua página no ar",
     "arquivo": "cursos/web-redes/08-projeto-pagina-no-github-pages.html",
     "minutos": 45,
     "tipo": "projeto"
    }
   ]
  },
  {
   "id": "pensar-antes-de-codar",
   "titulo": "Pensar antes de codar",
   "nivel": "Avançado",
   "ordem": 100,
   "cor": "#F472B6",
   "descricao": "SDD com OpenSpec, BDD, TDD, requisitos, ADR, DDD e organização para programar bem com IA.",
   "extra": "vídeos e leituras",
   "painel": "painel.html",
   "aulas": [
    {
     "id": "aula-01-sdd",
     "titulo": "O que é SDD",
     "arquivo": "SDD-OpenSpec/aula-01-sdd.html",
     "minutos": 45
    },
    {
     "id": "aula-02-openspec",
     "titulo": "OpenSpec na prática",
     "arquivo": "SDD-OpenSpec/aula-02-openspec.html",
     "minutos": 45
    },
    {
     "id": "bdd",
     "titulo": "BDD",
     "arquivo": "topicos/bdd/aula.html",
     "minutos": 45
    },
    {
     "id": "context-engineering",
     "titulo": "Context engineering",
     "arquivo": "topicos/context-engineering/aula.html",
     "minutos": 45
    },
    {
     "id": "engenharia-requisitos",
     "titulo": "Engenharia de requisitos",
     "arquivo": "topicos/engenharia-requisitos/aula.html",
     "minutos": 45
    },
    {
     "id": "fatiamento-vertical",
     "titulo": "Fatiamento vertical",
     "arquivo": "topicos/fatiamento-vertical/aula.html",
     "minutos": 45
    },
    {
     "id": "adr",
     "titulo": "ADR",
     "arquivo": "topicos/adr/aula.html",
     "minutos": 40
    },
    {
     "id": "tdd",
     "titulo": "TDD",
     "arquivo": "topicos/tdd/aula.html",
     "minutos": 45
    },
    {
     "id": "ddd-estrategico",
     "titulo": "DDD estratégico",
     "arquivo": "topicos/ddd-estrategico/aula.html",
     "minutos": 45
    },
    {
     "id": "docs-as-code",
     "titulo": "Docs as Code",
     "arquivo": "topicos/docs-as-code/aula.html",
     "minutos": 35
    },
    {
     "id": "escrita-tecnica",
     "titulo": "Escrita técnica clara",
     "arquivo": "topicos/escrita-tecnica/aula.html",
     "minutos": 40
    },
    {
     "id": "pensamento-sistemico",
     "titulo": "Pensamento sistêmico",
     "arquivo": "topicos/pensamento-sistemico/aula.html",
     "minutos": 45
    },
    {
     "id": "para-zettelkasten",
     "titulo": "PARA e Zettelkasten",
     "arquivo": "topicos/para-zettelkasten/aula.html",
     "minutos": 40
    }
   ]
  }
 ]
};
