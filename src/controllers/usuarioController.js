const prisma = require("../data/prisma.js");

const listar = async (req, res) => {

    const lista = await prisma.usuario.findMany();

    res.status(200).json(lista).end();

}

const cadastrar = async (req, res) => {
    const { nome, idade, senha, email } = req.body;

    const item = await prisma.usuario.create({
        data: {
            nome,
            idade,
            senha,
            email
        }
    });
    res.json(item).status(201).end();
}

const buscarporId = async (req, res) => {
    const id = Number(req.params.id);

    const item = await prisma.usuario.findUnique({
        where: {
            id: id
        }
    })
    res.json(item).status(200).end();
}

const atualizar = async (req, res) => {
    try {

        const id = Number(req.params.id);
        const { nome, idade, senha } = req.body;
        if (!nome || !idade || !senha) {
            throw new Error("Campos obrigatórios!")
        }

        const usuarioexiste = await prisma.usuario.findUnique({
            where: {
                id: id
            }
        })
        if (!usuarioexiste) {
            throw new Error("Não existe nenhum usuário com esse ID")
        }

        const usuario = await prisma.usuario.update({
            where: {
                id: id
            },
            data: {
                nome, idade, senha
            }
        })



        res.json(usuario).status(200).end();

    } catch (error) {

        if (error.message === "Não existe nenhum usuário com esse ID") {
            res.status(404).json(error.message)
        }

        if (error.message === "Campos obrigatórios!") {
            res.status(404).json(error.message)
        }

        return res.status(500).json(error.message);
    }
}

const editarParcial = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, idade, senha } = req.body;

        const usuario = await prisma.usuario.findUnique({
            where: {
                id: id
            },
        })
        if(!usuario){
            throw new Error("Não existe usuário com esse ID!")
        }

        const novoUsuario = await prisma.usuario.update({
            where: {
                id: id
            }, data: {
                nome: nome !== undefined? nome : undefined,
                idade: idade !==undefined? idade: undefined,
                senha: senha !==undefined? senha: undefined
            }
        })

        res.json(novoUsuario).status(200).end();
    } catch (error) {
        return res.status(500).json(error.message)
    }
}

const deletar = async (req,res) =>{
    const id = Number(req.params.id);

    await prisma.usuario.delete({
        where:{
            id: id
        },
    })

    res.status(200).json({msg: "Usuário deletado com sucesso!"})
}

module.exports = {
    listar,
    cadastrar,
    buscarporId,
    atualizar,
    editarParcial,
    deletar
};