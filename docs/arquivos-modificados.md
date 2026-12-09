# Arquivos Modificados e Suas Funcionalidades

## 1. Introdução

Durante o desenvolvimento da Unidade 2, foram realizadas modificações nos projetos SvelteKit e Express/SistAut para permitir a comunicação entre os servidores, implementar a autenticação e disponibilizar uma API de gerenciamento de tarefas.

Este documento apresenta os principais arquivos envolvidos e suas responsabilidades.

# 2. Arquivos do SvelteKit

## 2.1. `src/routes/login/+page.server.js`

Responsável pelo processamento do formulário de login no servidor SvelteKit.

Principais funções:
- Receber os dados enviados pelo usuário.
- Enviar e-mail e senha ao Express.
- Processar a resposta da autenticação.
- Armazenar o token JWT no cookie de sessão.
- Redirecionar o usuário após o login bem-sucedido.

## 2.2. `src/lib/servidor/autenticacao.js`

Arquivo responsável por recuperar o token de autenticação.

A função `obterToken()` verifica se o token está presente:
- No cabeçalho Authorization, utilizando Bearer.
- No cookie de sessão chamado `sessao`.

Esse mecanismo permite atender tanto à aplicação web quanto às requisições realizadas por clientes externos.

## 2.3. `src/routes/api/dados/+server.js`

Implementa as operações de listagem e cadastro de tarefas.

Métodos utilizados:
- GET: consulta as tarefas.
- POST: cria uma nova tarefa.

As requisições são encaminhadas ao servidor Express com o token de autenticação.

## 2.4. `src/routes/api/dados/[id]/+server.js`

Implementa as operações relacionadas a uma tarefa específica.

Métodos utilizados:
- GET: consulta uma tarefa pelo identificador.
- PUT: atualiza uma tarefa.
- DELETE: exclui uma tarefa.

O identificador da tarefa é recebido pela própria rota.

## 2.5. `src/lib/servidor/swagger.js`

Define a documentação OpenAPI da API do SvelteKit.

Contém:
- Informações gerais da API.
- Endpoints disponíveis.
- Métodos HTTP.
- Parâmetros e estruturas JSON.
- Configuração de autenticação Bearer.
- Endereço do servidor utilizado pelo Swagger.

## 2.6. `src/routes/api/docs/+server.js`

Disponibiliza o documento OpenAPI em formato JSON.

Esse arquivo permite que a interface Swagger carregue as informações definidas em `swagger.js`.

## 2.7. `src/routes/api-docs/+page.svelte`

Responsável por exibir a interface gráfica do Swagger UI.

Permite visualizar e executar requisições diretamente pela documentação da API.

## 2.8. `.gitignore`

Define quais arquivos e pastas não devem ser enviados ao GitHub.

Entre os itens ignorados estão:
- `node_modules/`
- `.svelte-kit/`
- Arquivos `.env`
- Diretórios de uploads.

## 2.9. `package.json`

Registra as dependências utilizadas no projeto e os comandos disponíveis para sua execução.

# 3. Arquivos do Express/SistAut

## 3.1. `index.js`

Arquivo principal do servidor Express.

Responsável por:
- Inicializar a aplicação Express.
- Configurar o servidor.
- Definir a porta 3000.
- Carregar as configurações e rotas.
- Disponibilizar a interface Swagger.

## 3.2. `api/usuarios.js`

Implementa as operações relacionadas aos usuários.

Principais funcionalidades:
- Cadastro de usuários.
- Login.
- Verificação das credenciais.
- Geração do token JWT após autenticação bem-sucedida.

## 3.3. `api/tarefas.js`

Implementa as operações relacionadas ao gerenciamento de tarefas.

É responsável pelo processamento das solicitações recebidas para consultar, criar, atualizar e excluir tarefas.

## 3.4. `config/passport.js`

Configura a autenticação utilizando Passport e JWT.

É responsável por validar o token enviado nas requisições protegidas.

## 3.5. `config/middlewares.js`

Reúne os middlewares utilizados pelo servidor Express.

Esses componentes participam do processamento das requisições antes que elas cheguem às rotas.

## 3.6. `config/routes.js`

Organiza o carregamento e a configuração das rotas da aplicação.

## 3.7. `docs/swagger.js`

Define a documentação OpenAPI do servidor Express.

Apresenta os endpoints de autenticação e suas respectivas informações para utilização e testes.

## 3.8. `.env.example`

Fornece um modelo de configuração para a chave secreta utilizada na autenticação.

Cada pessoa que executar o projeto deve criar seu próprio arquivo `.env` com uma chave secreta própria.

O arquivo `.env` real não deve ser enviado ao GitHub.

## 3.9. `.gitignore`

Impede o envio de arquivos desnecessários ou confidenciais, como:
- `node_modules/`
- `.env`

## 3.10. `package.json`

Contém as dependências e os comandos necessários para executar o servidor Express.

# 4. Resumo da integração

Os arquivos do SvelteKit são responsáveis por receber as solicitações da aplicação, recuperar o token e encaminhar as operações ao Express.

Os arquivos do Express são responsáveis pela autenticação, validação do JWT e processamento dos serviços.

A documentação Swagger permite que outros desenvolvedores conheçam e testem os endpoints disponibilizados.