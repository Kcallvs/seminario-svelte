module.exports = app => {

    // ROTAS DO USUÁRIO
    app.post('/usuarios/signin', app.api.usuarios.signin);

    app.post('/usuarios/signup', app.api.usuarios.signup);

};