
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "API SistAut",
            version: "1.0.0",
            description: "API de autenticação e gerenciamento de tarefas integrada ao SvelteKit."
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Servidor local"
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            },

            schemas: {
                Usuario: {
                    type: "object",
                    properties: {
                        nome: {
                            type: "string",
                            example: "Maria"
                        },
                        email: {
                            type: "string",
                            example: "maria@gmail.com"
                        },
                        senha: {
                            type: "string",
                            example: "sua-senha"
                        }
                    },
                    required: ["nome", "email", "senha"]
                },

                Login: {
                    type: "object",
                    properties: {
                        email: {
                            type: "string",
                            example: "maria@gmail.com"
                        },
                        senha: {
                            type: "string",
                            example: "sua-senha"
                        }
                    },
                    required: ["email", "senha"]
                },

                Tarefa: {
                    type: "object",
                    properties: {
                        titulo: {
                            type: "string",
                            example: "Estudar Svelte"
                        },
                        descricao: {
                            type: "string",
                            example: "Revisar integração com Express"
                        },
                        prazo: {
                            type: "string",
                            example: "2026-12-10"
                        },
                        prioridade: {
                            type: "string",
                            enum: ["baixa", "media", "alta"],
                            example: "media"
                        },
                        concluida: {
                            type: "boolean",
                            example: false
                        },
                        imagem: {
                            type: "string",
                            nullable: true,
                            example: "/uploads/imagem.png"
                        }
                    },
                    required: ["titulo"]
                }
            }
        }
    },

    apis: ["./config/routes.js"]
};

module.exports = swaggerJsdoc(options);
