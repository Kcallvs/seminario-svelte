
/**
 * @swagger
 * /usuarios/signup:
 *   post:
 *     summary: Cadastrar um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Usuario'
 *     responses:
 *       200:
 *         description: Resultado do cadastro
 *       400:
 *         description: Dados inválidos
 */

/**
 * @swagger
 * /usuarios/signin:
 *   post:
 *     summary: Realizar login
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login realizado e token JWT retornado
 *       401:
 *         description: Credenciais inválidas
 */

/**
 * @swagger
 * /tarefas:
 *   get:
 *     summary: Listar tarefas do usuário autenticado
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tarefas
 *       401:
 *         description: Não autenticado
 *
 *   post:
 *     summary: Criar uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tarefa'
 *     responses:
 *       201:
 *         description: Tarefa criada
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autenticado
 */

/**
 * @swagger
 * /tarefas/{id}:
 *   put:
 *     summary: Editar uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID da tarefa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               descricao:
 *                 type: string
 *               prazo:
 *                 type: string
 *               prioridade:
 *                 type: string
 *                 enum: [baixa, media, alta]
 *               concluida:
 *                 type: boolean
 *               imagem:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Tarefa atualizada
 *       404:
 *         description: Tarefa não encontrada
 *       401:
 *         description: Não autenticado
 *
 *   delete:
 *     summary: Excluir uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID da tarefa
 *     responses:
 *       200:
 *         description: Tarefa excluída
 *       404:
 *         description: Tarefa não encontrada
 *       401:
 *         description: Não autenticado
 */

module.exports = app => {

    // ROTAS DO USUÁRIO
    app.post('/usuarios/signin', app.api.usuarios.signin);
    app.post('/usuarios/signup', app.api.usuarios.signup);

    // ROTAS DAS TAREFAS (PROTEGIDAS POR JWT)
    app.post('/tarefas',
        app.config.passport.authenticate(),
        app.api.tarefas.criar
    );

    app.get('/tarefas',
        app.config.passport.authenticate(),
        app.api.tarefas.listar
    );

    app.put('/tarefas/:id',
        app.config.passport.authenticate(),
        app.api.tarefas.editar
    );

    app.delete('/tarefas/:id',
        app.config.passport.authenticate(),
        app.api.tarefas.excluir
    );
};
