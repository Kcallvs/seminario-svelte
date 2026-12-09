# Fluxo de Testes — SvelteKit + Express

## 1. Objetivo

Este documento apresenta os procedimentos utilizados para verificar o funcionamento dos servidores, a autenticação e a comunicação entre o SvelteKit e o Express/SistAut.

Os testes também verificam se outros computadores conseguem acessar e consumir a API disponibilizada.

# 2. Preparação do ambiente

Antes de iniciar os testes, é necessário ter os dois repositórios clonados:

- https://github.com/Kcallvs/seminario-svelte
- https://github.com/Kcallvs/servidor-express

A estrutura esperada é:

```text
projetos/
├── seminario-svelte/
└── servidor-express/
```

# 3. Configuração do Express

Entrar na pasta do Express:

```bash
cd servidor-express
```

Criar o arquivo `.env` a partir do modelo.

Windows CMD:

```cmd
copy .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux:

```bash
cp .env.example .env
```

Configurar uma chave secreta própria no arquivo `.env`, seguindo a estrutura apresentada em `.env.example`.

Instalar as dependências:

```bash
npm install
```

Iniciar o servidor:

```bash
npm start
```

O servidor deverá apresentar a mensagem:

```text
Back-End do SistAut Executando...
```

O Express utiliza a porta 3000.

Manter o terminal aberto durante os testes.

# 4. Configuração do SvelteKit

Abrir outro terminal e entrar na pasta do SvelteKit:

```bash
cd seminario-svelte
```

Instalar as dependências:

```bash
npm install
```

Iniciar o servidor:

```bash
npx vite --host 0.0.0.0
```

O SvelteKit utiliza a porta 5173.

Manter esse terminal aberto também.

# 5. Testes de autenticação

## 5.1. Cadastro

Acessar o Swagger do Express:

`http://localhost:3000/api-docs`

Executar a operação:

`POST /usuarios/signup`

Enviar os dados do usuário no formato JSON.

Resultado esperado: cadastro realizado com sucesso.

## 5.2. Login

Executar:

`POST /usuarios/signin`

Enviar o e-mail e a senha cadastrados.

Resultado esperado:
- Resposta HTTP de sucesso.
- Retorno de um token JWT.

O token será utilizado nas operações protegidas.

# 6. Testes pelo SvelteKit

Acessar a aplicação:

`http://localhost:5173`

Realizar o login utilizando o usuário cadastrado.

Após a autenticação, verificar se o usuário consegue acessar o painel.

Também devem ser testadas as operações de tarefas pela interface da aplicação:

- Criar uma tarefa.
- Consultar tarefas.
- Editar uma tarefa.
- Excluir uma tarefa.

# 7. Testes dos endpoints pelo Swagger

Acessar:

`http://localhost:5173/api-docs`

Utilizar o botão Authorize para inserir o JWT recebido no login, quando necessário.

Depois, testar os endpoints:

| Método | Endpoint | Resultado esperado |
|---|---|---|
| GET | /api/dados | Listar tarefas |
| POST | /api/dados | Criar tarefa |
| GET | /api/dados/{id} | Consultar tarefa |
| PUT | /api/dados/{id} | Atualizar tarefa |
| DELETE | /api/dados/{id} | Excluir tarefa |

As respostas HTTP ajudam a verificar o resultado das operações.

Exemplos:
- 200: requisição realizada com sucesso.
- 201: recurso criado.
- 204: operação concluída sem conteúdo na resposta.
- 400: requisição inválida.
- 401: não autorizado.
- 404: recurso não encontrado.

# 8. Teste de comunicação entre computadores

Para verificar se outros grupos conseguem consumir os serviços, realizar os seguintes procedimentos:

1. Iniciar os servidores Express e SvelteKit no computador principal.
2. Identificar o endereço IP da máquina na rede local.
3. Abrir a documentação Swagger do Express a partir de outro computador.
4. Realizar o cadastro ou login e obter um JWT.
5. Abrir o Swagger do SvelteKit.
6. Utilizar o botão Authorize para inserir o token.
7. Executar as operações disponíveis na API.

No laboratório, o endereço utilizado foi:

Express:

`http://10.41.1.34:3000/api-docs`

SvelteKit:

`http://10.41.1.34:5173/api-docs`

O endereço IP é específico da rede do laboratório e pode mudar em outros ambientes.

# 9. Resultados dos testes realizados

Durante os testes no laboratório, foram obtidos os seguintes resultados:

| Teste | Resultado |
|---|---|
| Inicialização do Express | Concluído |
| Inicialização do SvelteKit | Concluído |
| Cadastro de usuário | Concluído |
| Login e geração de JWT | Concluído |
| Login pela aplicação SvelteKit | Concluído |
| Criação de tarefas pela aplicação | Concluído |
| Consulta de tarefas pela aplicação | Concluído |
| Atualização de tarefas pela aplicação | Concluído |
| Exclusão de tarefas pela aplicação | Concluído |
| Acesso ao Swagger por outro computador | Concluído |
| GET externo | Concluído |
| POST externo | Concluído |
| DELETE externo | Concluído |
| PUT externo | Não confirmado separadamente |

# 10. Observações importantes

- Os dois servidores precisam estar em execução para que a integração funcione.
- O endereço IP utilizado no Swagger deve corresponder ao computador que hospeda os servidores.
- O SvelteKit utiliza `localhost:3000` para se comunicar internamente com o Express quando ambos estão na mesma máquina.
- A porta 5173 e a porta 3000 precisam estar acessíveis na rede local para os testes externos.
- O token JWT não deve ser compartilhado publicamente.
- O arquivo `.env` deve permanecer fora do GitHub.
- Na implementação atual, os dados são armazenados em memória e podem ser perdidos quando o Express é reiniciado.

# 11. Conclusão

Os testes demonstraram que o SvelteKit e o Express conseguem trabalhar de forma integrada, utilizando HTTP, JSON e autenticação JWT.

Também foi possível acessar a documentação Swagger a partir de outro computador e executar operações externas de consulta, criação e exclusão de tarefas.

Dessa forma, a solução disponibiliza serviços que podem ser compreendidos e consumidos por aplicações desenvolvidas com outros frameworks.