const prisma = require("../data/prisma.js");

const listar = async (req, res) => {

    const lista = await prisma.pedido.findMany();

    res.status(200).json(lista).end();

}

const cadastrar = async (req, res) => {
    try {
        const { produto, usuarioId } = req.body;

        if (!produto || !usuarioId) {
            throw new Error("campos obrigatórios!")
        }

        const item = await prisma.pedido.create({
            data: {
                produto: produto,
                usuarioId: usuarioId,
            }, include: {
                usuario: true
            }
        })

        res.status(201).json({ msg: "Usuário cadastrado com sucesso", item }).end();
    } catch (error) {
        if (error.message === "campos obrigatórios!") {
            res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message });
    }
}

const buscarporId = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const item = await prisma.pedido.findUnique({
            where: {
                id: id
            }, include: {
                usuario: true
            }
        })

        if (!item) {
            throw new Error("Não existe pedido com esse id!")
        }

        res.json(item).status(200).end();
    } catch (error) {
        if (error.message === "Não existe pedido com esse id!") {
            res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: error.message });
    }
}

const editarParcial = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { produto, usuarioId } = req.body;

        const pedido = await prisma.pedido.findUnique({
            where: {
                id: id
            },
        })
        if (!pedido) {
            throw new Error("Não existe pedido com esse ID!")
        }

        const novopedido = await prisma.pedido.update({
            where: {
                id: id
            }, data: {
                produto: produto !== undefined ? produto : undefined,
                usuarioId: usuarioId !== undefined ? usuarioId : undefined
            }
        })

        res.json(novopedido).status(200).end();
    } catch (error) {
        return res.status(500).json(error.message)
    }
}

const deletar = async (req, res) => {
    const id = Number(req.params.id);

    await prisma.pedido.delete({
        where: {
            id: id
        },
    })

    res.status(200).json({ msg: "Pedido deletado com sucesso!" })
}

module.exports = {
    listar,
    cadastrar,
    buscarporId,
    editarParcial,
    deletar
};