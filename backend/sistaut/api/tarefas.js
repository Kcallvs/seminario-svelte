module.exports = app => {

    // Armazenamento temporário das tarefas
    const tarefas = [];

    let proximoId = 1;

    // CRIAR TAREFA
    const criar = (req, res) => {
        const { titulo, descricao } = req.body;

        if (!titulo) {
            return res.status(400).json({
                msg_erro: "O título da tarefa é obrigatório."
            });
        }

        const novaTarefa = {
            id: String(proximoId++),
            idusuario: req.user.idusuario,
            titulo,
            descricao: descricao || "",
            concluida: false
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

        const { titulo, descricao, concluida } = req.body;

        if (titulo !== undefined) tarefa.titulo = titulo;
        if (descricao !== undefined) tarefa.descricao = descricao;
        if (concluida !== undefined) tarefa.concluida = concluida;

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
