import { redirect, fail } from "@sveltejs/kit";

export const actions = {
    login: async ({ request, cookies }) => {
        const dados = await request.formData();

        const email = dados.get("email")?.toString().trim() ?? "";
        const senha = dados.get("senha")?.toString() ?? "";

        let resultado;

        try {
            const resposta = await fetch(
                "http://localhost:3000/usuarios/signin",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, senha })
                }
            );

            resultado = await resposta.json();

            if (!resposta.ok || resultado.num_erro !== 0) {
                return fail(401, {
                    modo: "login",
                    erro: resultado.msg_erro || "E-mail ou senha inválidos.",
                    email
                });
            }
        } catch (erro) {
            return fail(500, {
                modo: "login",
                erro: "Não foi possível conectar ao servidor de autenticação.",
                email
            });
        }

        cookies.set("sessao", resultado.res.token, {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            secure: false
        });

        throw redirect(303, "/painel");
    },

    cadastro: async ({ request }) => {
        const dados = await request.formData();

        const nome = dados.get("nome")?.toString().trim() ?? "";
        const email = dados.get("email")?.toString().trim() ?? "";
        const senha = dados.get("senha")?.toString() ?? "";
        const confirmar = dados.get("confirmar")?.toString() ?? "";

        if (!nome || !email || !senha || !confirmar) {
            return fail(400, {
                modo: "cadastro",
                erro: "Preencha todos os campos.",
                nome,
                email
            });
        }

        if (senha.length < 6) {
            return fail(400, {
                modo: "cadastro",
                erro: "A senha precisa ter pelo menos 6 caracteres.",
                nome,
                email
            });
        }

        if (senha !== confirmar) {
            return fail(400, {
                modo: "cadastro",
                erro: "As senhas não coincidem.",
                nome,
                email
            });
        }

        try {
            const resposta = await fetch(
                "http://localhost:3000/usuarios/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ nome, email, senha })
                }
            );

            const resultado = await resposta.json();

            if (!resposta.ok || resultado.num_erro !== 0) {
                return fail(resposta.status, {
                    modo: "cadastro",
                    erro: resultado.msg_erro || "Não foi possível realizar o cadastro.",
                    nome,
                    email
                });
            }

            return {
                modo: "login",
                sucesso: "Cadastro realizado com sucesso! Faça login para continuar.",
                email
            };

        } catch (erro) {
            return fail(500, {
                modo: "cadastro",
                erro: "Não foi possível conectar ao servidor de autenticação.",
                nome,
                email
            });
        }
    }
};