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
