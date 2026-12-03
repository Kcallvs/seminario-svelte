const bcrypt = require('bcrypt-nodejs');
const jwt = require('jwt-simple');

const { authSecret } = require('../.env');

const ENTIDADE = "Usuário";

module.exports = app => {

    // Armazenamento temporário dos usuários
    const usuarios = [];

    let proximoId = 1;

    const obterHash = (senha, callback) => {
        bcrypt.genSalt(10, (err, salt) => {
            if (err) return callback(err);

            bcrypt.hash(senha, salt, null, (err, hash) => {
                if (err) return callback(err);

                callback(null, hash);
            });
        });
    };

    // CADASTRO
    const signup = (req, res) => {
        const ACAO = "Cadastro";

        console.log('signup');

        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                msg: "",
                msg_erro: "Dados incompletos.",
                num_erro: 1
            });
        }

        const emailExistente = usuarios.find(
            usuario => usuario.email === email
        );

        if (emailExistente) {
            return res.status(409).json({
                msg: "",
                msg_erro: "E-mail já cadastrado.",
                num_erro: 1
            });
        }

        obterHash(senha, (err, hash) => {
            if (err) {
                return res.status(500).json({
                    msg: "",
                    msg_erro: "Erro ao criptografar a senha.",
                    num_erro: 1
                });
            }

            const novoUsuario = {
                idusuario: String(proximoId++),
                nome,
                email,
                senha: hash
            };

            usuarios.push(novoUsuario);

            return res.status(201).json({
                msg: ACAO + " do " + ENTIDADE + " realizado/a com SUCESSO!",
                msg_erro: "",
                num_erro: 0,
                res: {
                    idusuario: novoUsuario.idusuario,
                    nome: novoUsuario.nome,
                    email: novoUsuario.email
                }
            });
        });
    };

    // LOGIN
    const signin = (req, res) => {
        const ACAO = "Autenticação";

        console.log('signin');

        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                msg: "",
                msg_erro: "Dados incompletos.",
                num_erro: 1
            });
        }

        const user = usuarios.find(
            usuario => usuario.email === email
        );

        if (!user) {
            return res.status(401).json({
                msg: "",
                msg_erro: "Login ou senha incorretos!",
                num_erro: 1
            });
        }

        bcrypt.compare(senha, user.senha, (err, isMatch) => {

            if (err || !isMatch) {
                return res.status(401).json({
                    msg: "",
                    msg_erro: "Login ou senha incorretos!",
                    num_erro: 1
                });
            }

            const payload = {
                idusuario: user.idusuario
            };

            return res.json({
                msg: ACAO + " do " + ENTIDADE + " realizado/a com SUCESSO!",
                msg_erro: "",
                num_erro: 0,
                res: {
                    idusuario: user.idusuario,
                    nome: user.nome,
                    email: user.email,
                    token: jwt.encode(payload, authSecret)
                }
            });
        });
    };

    return { signin, signup };
};