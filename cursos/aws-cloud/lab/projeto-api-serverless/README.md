# Lista de tarefas serverless na AWS

Uma API de lista de tarefas feita com **AWS Lambda** (Python), **Amazon API Gateway** (HTTP API) e **Amazon DynamoDB**, com um **site estático no Amazon S3** que conversa com a API. A infraestrutura é descrita em código com o **AWS SAM** e o deploy é automático pelo **GitHub Actions**, usando **OIDC** (sem chave de acesso guardada no GitHub).

Projeto final do curso "AWS e computação em nuvem" da plataforma Do Zero ao Dev.

```
navegador ──► site no S3 (index.html, app.js)
    │
    └── fetch() ──► API Gateway (HTTP API) ──► Lambda (src/app.py) ──► DynamoDB
```

## Rotas da API

| Método | Caminho | Corpo | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/tarefas` | nenhum | 200 + lista | 500 |
| POST | `/tarefas` | `{"titulo": "Estudar AWS"}` | 201 + tarefa criada | 400 |
| PATCH | `/tarefas/{id}` | `{"feita": true}` e/ou `{"titulo": "..."}` | 200 + tarefa | 400, 404 |
| DELETE | `/tarefas/{id}` | nenhum | 204 (sem corpo) | 404 |

Uma tarefa tem este formato:

```json
{"id": "3d081a38-...", "titulo": "Estudar Lambda", "feita": false, "criada_em": "2026-12-07T15:43:02+00:00"}
```

## Pastas

```
.
├── src/app.py                 ← o handler da Lambda (toda a lógica da API)
├── tests/                     ← testes com pytest + Moto (imita o DynamoDB)
├── eventos/                   ← eventos de exemplo do API Gateway
├── site/                      ← o site estático (vai para o S3)
├── servidor_local.py          ← roda API + site no seu computador, sem AWS
├── template.yaml              ← infraestrutura (AWS SAM)
├── infra/github-oidc.yaml     ← papel do IAM para o GitHub Actions (criar uma vez)
└── .github/workflows/deploy.yml
```

## 1. Rodar no seu computador (grátis, sem conta AWS)

Precisa de Python 3.10 ou mais novo.

```bash
python3 -m venv .venv
source .venv/bin/activate          # no Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt

python -m pytest -v                # roda os testes
python servidor_local.py           # abra http://localhost:8000
```

Os testes e o servidor local usam o [Moto](https://docs.getmoto.org/), uma biblioteca que **imita** a AWS dentro do Python. As chaves de acesso usadas ali são de mentira e nada sai do seu computador.

## 2. Deploy manual na AWS (opcional, pode gerar custo)

Precisa de conta AWS, AWS CLI configurada e [AWS SAM CLI](https://docs.aws.amazon.com/pt_br/serverless-application-model/latest/developerguide/install-sam-cli.html) instalada. Com pouco uso, os serviços deste projeto costumam ficar dentro do nível gratuito, mas **confira os preços e configure um alerta de orçamento antes**.

```bash
sam build
sam deploy --guided      # na primeira vez; responda as perguntas (nome da pilha: tarefas-serverless)
```

No fim, o SAM mostra as saídas `UrlApi`, `UrlSite` e `BucketSite`. Para publicar o site:

```bash
echo 'window.API_URL = "COLE-AQUI-A-UrlApi";' > site/config.js
aws s3 sync site/ s3://NOME-DO-BucketSite/ --delete
```

> Depois de publicar, **não faça commit** do `site/config.js` alterado: volte o arquivo ao original com `git checkout site/config.js`.

## 3. Deploy automático com GitHub Actions + OIDC

O workflow `.github/workflows/deploy.yml` roda os testes em todo push e pull request. Em push na `main`, se a variável `AWS_ROLE_ARN` existir, ele também faz o deploy.

1. **Descubra o "sub" do seu repositório.** Repositórios criados depois de 15/07/2026 usam o formato com IDs:
   `repo:SEU-USUARIO@ID_USUARIO/SEU-REPO@ID_REPO:ref:refs/heads/main`.
   Os IDs aparecem em `https://api.github.com/repos/SEU-USUARIO/SEU-REPO` (campos `owner.id` e `id`).
   Repositórios mais antigos usam `repo:SEU-USUARIO/SEU-REPO:ref:refs/heads/main`.
2. **Crie o papel na AWS** (uma vez, pelo seu computador):
   ```bash
   aws cloudformation deploy --stack-name github-oidc \
     --template-file infra/github-oidc.yaml --capabilities CAPABILITY_IAM \
     --parameter-overrides SubDoGitHub='repo:SEU-USUARIO@ID_USUARIO/SEU-REPO@ID_REPO:ref:refs/heads/main'
   aws cloudformation describe-stacks --stack-name github-oidc \
     --query "Stacks[0].Outputs[0].OutputValue" --output text
   ```
   Se a sua conta já tiver o provedor OIDC do GitHub, acrescente `CriarProvedor=nao` em `--parameter-overrides`.
3. **No GitHub**, em *Settings → Secrets and variables → Actions → Variables*, crie:
   - `AWS_ROLE_ARN` = o ARN mostrado no passo 2
   - `AWS_REGION` = a sua região (por exemplo `us-east-1`)
4. Faça um push na `main` e acompanhe na aba **Actions**. O último passo mostra o endereço do site.

Nenhuma chave de acesso fica no repositório: o GitHub gera um token temporário a cada execução e a AWS só aceita esse token se ele vier **deste** repositório e **desta** branch.

## 4. Apagar tudo (para não pagar nada depois)

```bash
aws s3 rm s3://NOME-DO-BucketSite/ --recursive   # o bucket precisa estar vazio
sam delete --stack-name tarefas-serverless
aws cloudformation delete-stack --stack-name github-oidc
```

Confira no console da AWS (CloudFormation, S3, Lambda, DynamoDB) que nada ficou para trás. O `sam deploy` também cria um bucket auxiliar com nome começando por `aws-sam-cli-managed-default`; apague-o se não for mais usar o SAM.

## Ideias para ir além

- Separar as tarefas por usuário (Amazon Cognito) e usar `Query` com chave de partição por usuário em vez de `Scan`.
- Servir o site pelo Amazon CloudFront com HTTPS, deixando o bucket privado.
- Alarme no CloudWatch para erros da Lambda.
- Restringir ainda mais as permissões do papel de deploy.
