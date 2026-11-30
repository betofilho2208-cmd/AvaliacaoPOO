
import { Router } from "express";
import conn from "../../database/conf.db.js";
import bcrypt from "bcrypt";

const Authrouter = Router();

Authrouter.post("/LoginH", (req, res) => {

    const { cpf, senha } = req.body;

    if (!cpf || !senha) {
        return res.status(400).json({
            mensagem: "Informe o CPF e a senha"
        });
    }

    conn.query(
        "SELECT id_hospede, nome, cpf, senha FROM hospedes WHERE cpf = ?",
        [cpf],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    mensagem: "Erro ao buscar usuário"
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado"
                });
            }

            const hospede = result[0];

            bcrypt.compare(senha, hospede.senha, (err, resultado) => {

                if (err) {
                    return res.status(500).json({
                        mensagem: "Erro ao verificar senha"
                    });
                }

                if (!resultado) {
                    return res.status(401).json({
                        mensagem: "Senha incorreta"
                    });
                }

                return res.status(200).json({
                    mensagem: "Login realizado com sucesso!",
                    hospede: {
                        id_hospede: hospede.id_hospede,
                        nome: hospede.nome,
                        cpf: hospede.cpf
                    }
                });
            });
        }
    );
});

export default Authrouter;
