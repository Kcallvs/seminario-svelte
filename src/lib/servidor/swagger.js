export const swaggerDocument = {
    openapi: "3.0.3",

    info: {
        title: "API de Gerenciamento de Tarefas - SvelteKit",
        version: "1.1.0",
        description: `
API REST para gerenciamento de tarefas utilizando SvelteKit.

A autenticação é realizada pelo servidor Express (SistAut).

Para utilizar os serviços:
1. Realize o cadastro ou login no servidor Express.
2. Obtenha o token JWT através de POST /usuarios/signin.
3. Clique em Authorize e informe o token JWT.
4. Utilize os endpoints de gerenciamento de tarefas.

O token deve ser enviado no cabeçalho:
Authorization: Bearer {token}

Os endpoints aceitam autenticação por Bearer Token.
        `
    },

    servers: [
        {
            url: "http://10.41.1.34:5173",
            description: "Servidor SvelteKit do laboratório"
        }
    ],

    tags: [
        {
            name: "Tarefas",
            description: "Operações de gerenciamento de tarefas"
        }
    ],

    components: {
        securitySchemes: {
            BearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                description: "Informe o token JWT obtido no POST /usuarios/signin do Express."
            }
        },

        schemas: {
            Tarefa: {
                type: "object",
                properties: {
                    id: {
                        type: "string",
                        example: "1"
                    },
                    idusuario: {
                        type: "string",
                        example: "1"
                    },
                    titulo: {
                        type: "string",
                        minLength: 3,
                        example: "Estudar SvelteKit"
                    },
                    descricao: {
                        type: "string",
                        maxLength: 500,
                        example: "Revisar integração com Express"
                    },
                    prazo: {
                        type: "string",
                        example: "2027-01-15"
                    },
                    prioridade: {
                        type: "string",
                        enum: ["baixa", "media", "alta"],
                        example: "alta"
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
                }
            },

            Erro: {
                type: "object",
                properties: {
                    erro: {
                        type: "string",
                        example: "Não autenticado."
                    }
                }
            }
        }
    },

    security: [
        {
            BearerAuth: []
        }
    ],

    paths: {
        "/api/dados": {
            get: {
                tags: ["Tarefas"],
                summary: "Listar tarefas",
                description: "Retorna todas as tarefas do usuário autenticado.",
                responses: {
                    200: {
                        description: "Lista de tarefas retornada."
                    },
                    401: {
                        description: "Não autenticado."
                    },
                    502: {
                        description: "Erro de comunicação com o Express."
                    }
                }
            },

            post: {
                tags: ["Tarefas"],
                summary: "Cadastrar tarefa",
                description: "Cria uma tarefa. Aceita envio de imagem.",
                requestBody: {
                    required: true,
                    content: {
                        "multipart/form-data": {
                            schema: {
                                type: "object",
                                properties: {
                                    titulo: {
                                        type: "string",
                                        minLength: 3
                                    },
                                    descricao: {
                                        type: "string",
                                        maxLength: 500
                                    },
                                    prazo: {
                                        type: "string",
                                        example: "2027-01-15"
                                    },
                                    prioridade: {
                                        type: "string",
                                        enum: ["baixa", "media", "alta"]
                                    },
                                    concluida: {
                                        type: "string",
                                        enum: ["on", "true", "false", ""]
                                    },
                                    imagem: {
                                        type: "string",
                                        format: "binary"
                                    }
                                },
                                required: ["titulo", "descricao"]
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Tarefa cadastrada."
                    },
                    400: {
                        description: "Dados inválidos."
                    },
                    401: {
                        description: "Não autenticado."
                    },
                    500: {
                        description: "Erro interno."
                    }
                }
            }
        },

        "/api/dados/{id}": {
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    description: "Identificador da tarefa.",
                    schema: {
                        type: "string"
                    }
                }
            ],

            get: {
                tags: ["Tarefas"],
                summary: "Consultar tarefa por ID",
                responses: {
                    200: {
                        description: "Tarefa encontrada."
                    },
                    401: {
                        description: "Não autenticado."
                    },
                    404: {
                        description: "Tarefa não encontrada."
                    }
                }
            },

            put: {
                tags: ["Tarefas"],
                summary: "Atualizar tarefa",
                description: "Permite atualização parcial usando JSON ou atualização com imagem usando multipart/form-data.",

                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    titulo: {
                                        type: "string",
                                        minLength: 3
                                    },
                                    descricao: {
                                        type: "string",
                                        maxLength: 500
                                    },
                                    prazo: {
                                        type: "string"
                                    },
                                    prioridade: {
                                        type: "string",
                                        enum: ["baixa", "media", "alta"]
                                    },
                                    concluida: {
                                        type: "boolean"
                                    }
                                }
                            },
                            example: {
                                titulo: "Tarefa atualizada",
                                prioridade: "alta"
                            }
                        },

                        "multipart/form-data": {
                            schema: {
                                type: "object",
                                properties: {
                                    titulo: {
                                        type: "string"
                                    },
                                    descricao: {
                                        type: "string"
                                    },
                                    prazo: {
                                        type: "string"
                                    },
                                    prioridade: {
                                        type: "string",
                                        enum: ["baixa", "media", "alta"]
                                    },
                                    concluida: {
                                        type: "string",
                                        enum: ["on", ""]
                                    },
                                    removerImagem: {
                                        type: "string",
                                        enum: ["on", ""]
                                    },
                                    imagem: {
                                        type: "string",
                                        format: "binary"
                                    }
                                },
                                required: ["titulo", "descricao"]
                            }
                        }
                    }
                },

                responses: {
                    200: {
                        description: "Tarefa atualizada."
                    },
                    400: {
                        description: "Dados inválidos."
                    },
                    401: {
                        description: "Não autenticado."
                    },
                    404: {
                        description: "Tarefa não encontrada."
                    },
                    415: {
                        description: "Tipo de conteúdo não suportado."
                    },
                    500: {
                        description: "Erro interno."
                    }
                }
            },

            delete: {
                tags: ["Tarefas"],
                summary: "Excluir tarefa",
                description: "Exclui uma tarefa do usuário autenticado.",
                responses: {
                    204: {
                        description: "Tarefa excluída."
                    },
                    401: {
                        description: "Não autenticado."
                    },
                    404: {
                        description: "Tarefa não encontrada."
                    },
                    500: {
                        description: "Erro interno."
                    }
                }
            }
        }
    }
};
