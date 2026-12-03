
import { error, redirect } from "@sveltejs/kit";
import { apagarArquivo } from "$lib/servidor/uploads.js";

export async function load({ params, cookies, fetch }) {
    const token = cookies.get("sessao");

    if (!token) {
        redirect(303, "/login");
    }

    const resposta = await fetch(`/api/dados/${params.id}`);

    if (resposta.status === 401) {
        redirect(303, "/login");
    }

    if (!resposta.ok) {
        error(resposta.status, "Tarefa não encontrada.");
    }

    return {
        tarefa: await resposta.json()
    };
}

export const actions = {
    deletar: async ({ params, cookies, fetch }) => {
        const token = cookies.get("sessao");

        if (!token) {
            redirect(303, "/login");
        }

        const resposta = await fetch(`/api/dados/${params.id}`, {
            method: "GET"
        });

        if (!resposta.ok) {
            error(resposta.status, "Tarefa não encontrada.");
        }

        const tarefa = await resposta.json();

        const exclusao = await fetch(`/api/dados/${params.id}`, {
            method: "DELETE"
        });

        if (!exclusao.ok) {
            error(exclusao.status, "Não foi possível excluir a tarefa.");
        }

        await apagarArquivo(tarefa.imagem);

        redirect(303, "/painel");
    },

    alternar: async ({ params, cookies, fetch }) => {
        const token = cookies.get("sessao");

        if (!token) {
            redirect(303, "/login");
        }

        const resposta = await fetch(`/api/dados/${params.id}`);

        if (!resposta.ok) {
            error(resposta.status, "Tarefa não encontrada.");
        }

        const tarefa = await resposta.json();

        const atualizacao = await fetch(`/api/dados/${params.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                concluida: !tarefa.concluida
            })
        });

        if (!atualizacao.ok) {
            error(atualizacao.status, "Não foi possível atualizar a tarefa.");
        }
    }
};
