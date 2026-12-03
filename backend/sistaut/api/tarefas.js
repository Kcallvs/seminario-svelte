
module.exports = app => {

    // Armazenamento temporário das tarefas
    const tarefas = [];

    let proximoId = 1;

    // CRIAR TAREFA
    const criar = (req, res) => {
        const {
            titulo,
            descricao,
            prazo,
            prioridade,
            concluida,
            imagem
        } = req.body;

        if (typeof titulo !== "string" || titulo.trim().length < 3) {
            return res.status(400).json({
                msg_erro: "O título precisa ter pelo menos 3 caracteres."
            });
        }

        if (typeof (descricao ?? "") !== "string" ||
            (descricao ?? "").length > 500) {
            return res.status(400).json({
                msg_erro: "Descrição inválida."
            });
        }

        if (prazo !== undefined && typeof prazo !== "string") {
            return res.status(400).json({
                msg_erro: "Prazo inválido."
            });
        }

        if (prioridade !== undefined &&
            !["baixa", "media", "alta"].includes(prioridade)) {
            return res.status(400).json({
                msg_erro: "Prioridade inválida."
            });
        }

        if (concluida !== undefined && typeof concluida !== "boolean") {
            return res.status(400).json({
                msg_erro: "Conclusão inválida."
            });
        }

        if (imagem !== undefined && imagem !== null &&
            typeof imagem !== "string") {
            return res.status(400).json({
                msg_erro: "Imagem inválida."
            });
        }

        const novaTarefa = {
            id: String(proximoId++),
            idusuario: req.user.idusuario,
            titulo: titulo.trim(),
            descricao: (descricao ?? "").trim(),
            prazo: prazo ?? "",
            prioridade: prioridade ?? "media",
            concluida: concluida ?? false,
            imagem: imagem ?? null
        };

        tarefas.push(novaTarefa);

        return res.status(201).json({
            msg: "Tarefa criada com sucesso!",
            res: novaTarefa
        });
    };

    // LISTAR TAREFAS
    const listar = (req, res) => {
        const minhasTarefas = tarefas.filter(
            tarefa => tarefa.idusuario === req.user.idusuario
        );

        return res.json({
            res: minhasTarefas
        });
    };

    // EDITAR TAREFA
    const editar = (req, res) => {
        const { id } = req.params;

        const tarefa = tarefas.find(
            tarefa =>
                tarefa.id === id &&
                tarefa.idusuario === req.user.idusuario
        );

        if (!tarefa) {
            return res.status(404).json({
                msg_erro: "Tarefa não encontrada."
            });
        }

        const campos = [
            "titulo",
            "descricao",
            "prazo",
            "prioridade",
            "concluida",
            "imagem"
        ];

        if (Object.keys(req.body).some(campo => !campos.includes(campo))) {
            return res.status(400).json({
                msg_erro: "Campo não permitido."
            });
        }

        const {
            titulo,
            descricao,
            prazo,
            prioridade,
            concluida,
            imagem
        } = req.body;

        if (titulo !== undefined &&
            (typeof titulo !== "string" || titulo.trim().length < 3)) {
            return res.status(400).json({
                msg_erro: "Título inválido."
            });
        }

        if (descricao !== undefined &&
            (typeof descricao !== "string" || descricao.length > 500)) {
            return res.status(400).json({
                msg_erro: "Descrição inválida."
            });
        }

        if (prazo !== undefined && typeof prazo !== "string") {
            return res.status(400).json({
                msg_erro: "Prazo inválido."
            });
        }

        if (prioridade !== undefined &&
            !["baixa", "media", "alta"].includes(prioridade)) {
            return res.status(400).json({
                msg_erro: "Prioridade inválida."
            });
        }

        if (concluida !== undefined && typeof concluida !== "boolean") {
            return res.status(400).json({
                msg_erro: "Conclusão inválida."
            });
        }

        if (imagem !== undefined && imagem !== null &&
            typeof imagem !== "string") {
            return res.status(400).json({
                msg_erro: "Imagem inválida."
            });
        }

        if (titulo !== undefined) tarefa.titulo = titulo.trim();
        if (descricao !== undefined) tarefa.descricao = descricao.trim();
        if (prazo !== undefined) tarefa.prazo = prazo;
        if (prioridade !== undefined) tarefa.prioridade = prioridade;
        if (concluida !== undefined) tarefa.concluida = concluida;
        if (imagem !== undefined) tarefa.imagem = imagem;

        return res.json({
            msg: "Tarefa atualizada com sucesso!",
            res: tarefa
        });
    };

    // EXCLUIR TAREFA
    const excluir = (req, res) => {
        const { id } = req.params;

        const indice = tarefas.findIndex(
            tarefa =>
                tarefa.id === id &&
                tarefa.idusuario === req.user.idusuario
        );

        if (indice === -1) {
            return res.status(404).json({
                msg_erro: "Tarefa não encontrada."
            });
        }

        tarefas.splice(indice, 1);

        return res.json({
            msg: "Tarefa excluída com sucesso!"
        });
    };

    return {
        criar,
        listar,
        editar,
        excluir
    };
};
