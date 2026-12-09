# Documentação Técnica — Unidade 2

## Projeto: Integração SvelteKit + Express/SistAut

Esta pasta reúne a documentação técnica do projeto desenvolvido para a Unidade 2, apresentando a arquitetura da aplicação, os arquivos modificados e os procedimentos utilizados para testar a comunicação entre os serviços.

## Objetivo do projeto

Desenvolver uma solução em que o framework SvelteKit se comunique com um servidor Express responsável pela autenticação e pelo processamento dos serviços.

A comunicação entre as aplicações acontece por meio de requisições HTTP e troca de dados no formato JSON.

Além disso, o projeto disponibiliza uma API documentada com Swagger/OpenAPI, permitindo que outros grupos e frameworks conheçam e consumam os serviços.

## Documentos disponíveis

### 1. [Arquitetura do projeto](arquitetura.md)

Apresenta:
- Organização dos projetos SvelteKit e Express.
- Responsabilidades de cada servidor.
- Comunicação HTTP e JSON.
- Processo de autenticação JWT.
- Integração entre as aplicações.

### 2. [Arquivos modificados](arquivos-modificados.md)

Apresenta:
- Principais arquivos modificados.
- Função de cada arquivo.
- Organização das rotas.
- Configurações de autenticação e documentação.

### 3. [Fluxo de testes](fluxo-de-testes.md)

Apresenta:
- Como iniciar os servidores.
- Como testar cadastro e login.
- Como testar as operações CRUD.
- Como utilizar o Swagger.
- Como realizar testes a partir de outro computador.

## Repositórios GitHub

- [seminario-svelte](https://github.com/Kcallvs/seminario-svelte)
- [servidor-express](https://github.com/Kcallvs/servidor-express)

## Tecnologias utilizadas

- SvelteKit
- Svelte
- Node.js
- Express
- JavaScript
- HTTP
- JSON
- JWT (JSON Web Token)
- Passport
- Swagger/OpenAPI
- Git e GitHub

## Considerações

Os projetos SvelteKit e Express são independentes e executados em servidores separados. A integração acontece por meio de requisições HTTP, permitindo que diferentes aplicações consumam os serviços disponibilizados.