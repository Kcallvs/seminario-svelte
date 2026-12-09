# Arquitetura do Projeto

## 1. Visão geral

O projeto da Unidade 2 foi desenvolvido utilizando duas aplicações independentes: uma aplicação SvelteKit e um servidor Express com o sistema de autenticação SistAut.

O objetivo é permitir que o SvelteKit se comunique com o Express por meio de requisições HTTP e troca de informações no formato JSON.

Essa organização permite separar as responsabilidades de cada aplicação e disponibilizar serviços que podem ser consumidos por outros frameworks.

## 2. Organização dos projetos

A solução está dividida em dois repositórios:

### SvelteKit — seminario-svelte

Responsável pela interface da aplicação e pela disponibilização da API de gerenciamento de tarefas.

Principais responsabilidades:
- Apresentar a interface para os usuários.
- Enviar os dados de login ao servidor Express.
- Receber e armazenar o token de autenticação na sessão.
- Disponibilizar endpoints para gerenciamento de tarefas.
- Encaminhar as requisições de tarefas ao Express.
- Documentar a API por meio do Swagger.

Porta utilizada: 5173.

### Express — servidor-express

Responsável pela autenticação e pelo processamento das operações relacionadas aos serviços.

Principais responsabilidades:
- Cadastrar usuários.
- Realizar autenticação.
- Gerar tokens JWT.
- Validar tokens recebidos nas requisições protegidas.
- Processar operações relacionadas às tarefas.
- Disponibilizar documentação Swagger.

Porta utilizada: 3000.

## 3. Comunicação entre os servidores

A comunicação acontece por meio do protocolo HTTP.

Os dados são enviados e recebidos no formato JSON, permitindo que aplicações desenvolvidas com diferentes tecnologias consigam consumir os serviços.

Quando os dois servidores estão executando na mesma máquina, o SvelteKit utiliza o endereço interno:

`http://localhost:3000`

Esse endereço é utilizado para encaminhar as requisições ao Express.

## 4. Processo de autenticação

A autenticação utiliza JWT (JSON Web Token).

O funcionamento acontece da seguinte maneira:

1. O usuário informa seu e-mail e senha na aplicação SvelteKit.
2. O SvelteKit envia os dados ao endpoint de login do Express.
3. O Express verifica as credenciais.
4. Se estiverem corretas, o Express retorna um token JWT.
5. O SvelteKit armazena o token em um cookie de sessão.
6. Nas operações protegidas, o token é enviado ao Express no cabeçalho Authorization.

O formato utilizado para autenticação por cabeçalho é:

`Authorization: Bearer TOKEN`

O token permite verificar se a requisição está autenticada.

## 5. API de gerenciamento de tarefas

O SvelteKit disponibiliza os seguintes endpoints:

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | /api/dados | Listar tarefas |
| POST | /api/dados | Criar tarefa |
| GET | /api/dados/{id} | Consultar tarefa específica |
| PUT | /api/dados/{id} | Atualizar tarefa |
| DELETE | /api/dados/{id} | Excluir tarefa |

As rotas recebem as requisições, recuperam o token de autenticação e encaminham as operações ao servidor Express.

## 6. Documentação Swagger/OpenAPI

O projeto utiliza Swagger para apresentar a documentação das APIs.

O Swagger permite visualizar:
- Endpoints disponíveis.
- Métodos HTTP.
- Parâmetros necessários.
- Estrutura dos dados JSON.
- Requisitos de autenticação.
- Respostas das requisições.

Endereços utilizados no laboratório:

- SvelteKit: `http://10.41.1.34:5173/api-docs`
- Express: `http://10.41.1.34:3000/api-docs`

O endereço IP pode mudar de acordo com a rede utilizada.

## 7. Integração com outros frameworks

A API foi organizada para permitir o consumo por aplicações externas.

Outros frameworks, como Laravel, podem enviar requisições HTTP aos endpoints disponibilizados pelo SvelteKit.

Para acessar operações protegidas, a aplicação externa precisa obter um token válido e enviá-lo no cabeçalho Authorization utilizando o padrão Bearer.

Dessa forma, a comunicação não depende exclusivamente da interface SvelteKit.

## 8. Observação sobre armazenamento

Na implementação atual, os dados de usuários e tarefas são mantidos em memória pelo servidor Express.

Isso significa que os dados podem ser perdidos quando o processo do servidor é reiniciado.

Não foi considerada uma persistência em banco de dados nesta etapa da implementação.