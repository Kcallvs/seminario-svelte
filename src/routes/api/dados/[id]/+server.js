
import { json } from "@sveltejs/kit";
import { obterToken } from "$lib/servidor/autenticacao.js";
import { PRIORIDADES, prazoValido } from "$lib/tarefas.js";
import {
    TIPOS,
    TAMANHO_MAX,
    salvarArquivo,
    apagarArquivo
} from "$lib/servidor/uploads.js";

const SERVIDOR = "http://localhost:3000";

async function listarNoExpress(token) {
    const resposta = await fetch(`${SERVIDOR}/tarefas`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
        return { erro: resultado.msg_erro, status: resposta.status };
    }

    return { tarefas: resultado.res || [] };
}

export async function GET({ params, request, cookies }) {
    const token = obterToken(request, cookies);

    if (!token) {
        return json({ erro: "Não autenticado." }, { status: 401 });
    }

    try {
        const resultado = await listarNoExpress(token);

        if (resultado.erro) {
            return json({ erro: resultado.erro }, { status: resultado.status });
        }

        const tarefa = resultado.tarefas.find(
            (t) => String(t.id) === String(params.id)
        );

        if (!tarefa) {
            return json({ erro: "Tarefa não encontrada." }, { status: 404 });
        }

        return json(tarefa);
    } catch (erro) {
        console.error(erro);
        return json({ erro: "Erro ao buscar tarefa." }, { status: 502 });
    }
}

export async function PUT({ params, request, cookies }) {
    const token = obterToken(request, cookies);

    if (!token) {
        return json({ erro: "Não autenticado." }, { status: 401 });
    }

    let novaImagem = null;

    try {
        const resultadoLista = await listarNoExpress(token);

        if (resultadoLista.erro) {
            return json(
                { erro: resultadoLista.erro },
                { status: resultadoLista.status }
            );
        }

        const atual = resultadoLista.tarefas.find(
            (t) => String(t.id) === String(params.id)
        );

        if (!atual) {
            return json({ erro: "Tarefa não encontrada." }, { status: 404 });
        }

        const tipo = request.headers.get("content-type") ?? "";

        let dados;
        let arquivo = null;
        let removerImagem = false;
        let formulario = false;

        if (tipo.includes("multipart/form-data")) {
            formulario = true;
            const form = await request.formData();

            const titulo = form.get("titulo");
            const descricao = form.get("descricao");
            const prazo = form.get("prazo");
            const prioridade = form.get("prioridade");
            const concluida = form.get("concluida");
            const remover = form.get("removerImagem");

            if (
                typeof titulo !== "string" ||
                typeof descricao !== "string" ||
                (prazo !== null && typeof prazo !== "string") ||
                (prioridade !== null && typeof prioridade !== "string")
            ) {
                return json({ erro: "Dados inválidos." }, { status: 400 });
            }

            if (
                (concluida !== null && concluida !== "on") ||
                (remover !== null && remover !== "on")
            ) {
                return json({ erro: "Valor de campo inválido." }, { status: 400 });
            }

            dados = {
                titulo: titulo.trim(),
                descricao: descricao.trim(),
                prazo: prazo ?? "",
                prioridade: prioridade ?? "media",
                concluida: concluida === "on"
            };

            arquivo = form.get("imagem");
            removerImagem = remover === "on";

        } else if (tipo.includes("application/json")) {
            dados = await request.json();

            if (
                dados === null ||
                typeof dados !== "object" ||
                Array.isArray(dados)
            ) {
                return json({ erro: "JSON inválido." }, { status: 400 });
            }

            const permitidos = [
                "titulo",
                "descricao",
                "prazo",
                "prioridade",
                "concluida"
            ];

            if (Object.keys(dados).some((campo) => !permitidos.includes(campo))) {
                return json({ erro: "Campo não permitido." }, { status: 400 });
            }
        } else {
            return json({ erro: "Tipo de conteúdo não suportado." }, { status: 415 });
        }

        if (
            formulario || Object.hasOwn(dados, "titulo")
        ) {
            if (
                typeof dados.titulo !== "string" ||
                dados.titulo.trim().length < 3
            ) {
                return json(
                    { erro: "O título precisa ter pelo menos 3 caracteres." },
                    { status: 400 }
                );
            }
        }

        if (formulario || Object.hasOwn(dados, "descricao")) {
            if (
                typeof dados.descricao !== "string" ||
                dados.descricao.length > 500
            ) {
                return json({ erro: "Descrição inválida." }, { status: 400 });
            }
        }

        if (formulario || Object.hasOwn(dados, "prazo")) {
            if (
                typeof dados.prazo !== "string" ||
                (dados.prazo !== "" && !prazoValido(dados.prazo))
            ) {
                return json({ erro: "Data de prazo inválida." }, { status: 400 });
            }
        }

        if (
            (formulario || Object.hasOwn(dados, "prioridade")) &&
            !PRIORIDADES.some((p) => p.id === dados.prioridade)
        ) {
            return json({ erro: "Prioridade inválida." }, { status: 400 });
        }

        if (
            Object.hasOwn(dados, "concluida") &&
            typeof dados.concluida !== "boolean"
        ) {
            return json({ erro: "Conclusão inválida." }, { status: 400 });
        }

        if (arquivo !== null && !(arquivo instanceof File)) {
            return json({ erro: "Arquivo de imagem inválido." }, { status: 400 });
        }

        const temArquivo = arquivo instanceof File && arquivo.size > 0;

        if (temArquivo && !TIPOS[arquivo.type]) {
            return json({ erro: "Formato de imagem inválido." }, { status: 400 });
        }

        if (temArquivo && arquivo.size > TAMANHO_MAX) {
            return json({ erro: "A imagem pode ter no máximo 2 MB." }, { status: 400 });
        }

        if (temArquivo) {
            novaImagem = await salvarArquivo(arquivo);
            dados.imagem = novaImagem;
        } else if (removerImagem) {
            dados.imagem = null;
        }

        const resposta = await fetch(
            `${SERVIDOR}/tarefas/${encodeURIComponent(params.id)}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(dados)
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {
            if (novaImagem) await apagarArquivo(novaImagem);

            return json(
                { erro: resultado.msg_erro || "Não foi possível atualizar a tarefa." },
                { status: resposta.status }
            );
        }

        if (novaImagem || removerImagem) {
            await apagarArquivo(atual.imagem);
        }

        return json(resultado.res);

    } catch (erro) {
        console.error(erro);

        if (novaImagem) await apagarArquivo(novaImagem);

        return json({ erro: "Não foi possível atualizar a tarefa." }, { status: 500 });
    }
}

export async function DELETE({ params, request, cookies }) {
    const token = obterToken(request, cookies);

    if (!token) {
        return json({ erro: "Não autenticado." }, { status: 401 });
    }

    try {
        const resultadoLista = await listarNoExpress(token);

        if (resultadoLista.erro) {
            return json(
                { erro: resultadoLista.erro },
                { status: resultadoLista.status }
            );
        }

        const tarefa = resultadoLista.tarefas.find(
            (t) => String(t.id) === String(params.id)
        );

        if (!tarefa) {
            return json({ erro: "Tarefa não encontrada." }, { status: 404 });
        }

        const resposta = await fetch(
            `${SERVIDOR}/tarefas/${encodeURIComponent(params.id)}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {
            return json(
                { erro: resultado.msg_erro || "Não foi possível excluir a tarefa." },
                { status: resposta.status }
            );
        }

        await apagarArquivo(tarefa.imagem);

        return new Response(null, { status: 204 });

    } catch (erro) {
        console.error(erro);
        return json({ erro: "Não foi possível excluir a tarefa." }, { status: 500 });
    }
}
