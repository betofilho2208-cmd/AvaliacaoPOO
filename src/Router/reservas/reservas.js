import { Router } from "express";
import conn from "../../database/conf.db.js";
import { differenceInCalendarDays, parse, isValid, format } from "date-fns";

const Reservrouter = Router();

Reservrouter.post("/CadastroR", (req, res) => {
    const { hospede_id, quarto_id, checkin, checkout } = req.body

    const entrada = parse(checkin, "dd/MM/yyyy", new Date());
    const saida = parse(checkout, "dd/MM/yyyy", new Date());

    const diarias = differenceInCalendarDays(saida, entrada);

    if (!isValid(entrada) || !isValid(saida) || diarias <= 0) {
        return res.status(400).json("Datas inválidas")
    }

    const dataCheckin = format(entrada, "yyyy-MM-dd");
    const dataCheckout = format(saida, "yyyy-MM-dd");

    conn.query(`select * from quartos where id_quarto = ${quarto_id}`, (err, result) => {
        if (err) {
            console.log("Erro ao buscar quarto", err)
            return res.status(500).json("Erro ao buscar quarto")
        }

        if (result.length === 0) {
            return res.status(404).json("Quarto não encontrado")
        }

        if (result[0].status !== "Disponivel") {
            return res.status(400).json("Quarto em manutenção")
        }

        conn.query(`select * from reservas 
        where quarto_id = ${quarto_id}
        and data_checkin < '${dataCheckout}'
        and data_checkout > '${dataCheckin}'`, (err, reservas) => {

            if (err) {
                console.log("Erro ao verificar reservas", err)
                return res.status(500).json("Erro na verificação")
            }

            if (reservas.length > 0) {
                return res.status(400).json("Quarto já reservado nesse período")
            }

            // busca o nome do hóspede e quantas vezes ele já se hospedou
            conn.query(`select nome,
            (select count(*) from reservas where hospede_id = ?) as hospedagens
            from hospedes where id_hospede = ?`,
                [hospede_id, hospede_id], (err, hospede) => {

                    if (err) {
                        console.log("Erro ao buscar hóspede", err)
                        return res.status(500).json("Erro ao buscar hóspede")
                    }

                    if (hospede.length === 0) {
                        return res.status(404).json("Hóspede não encontrado")
                    }

                    const nome = hospede[0].nome
                    const hospedagens = Number(hospede[0].hospedagens)

                    let desconto = 0;

                    if (hospedagens == 1) {
                        desconto = 5;
                    } else if (hospedagens == 2) {
                        desconto = 10;
                    } else if (hospedagens == 3) {
                        desconto = 15;
                    } else if (hospedagens == 4) {
                        desconto = 20;
                    } else if (hospedagens >= 5) {
                        desconto = 25;
                    } else {
                        desconto = 0;
                    }

                    conn.query(`insert into reservas 
                    (hospede_id, quarto_id, data_checkin, data_checkout) 
                    values (?, ?, ?, ?)`,
                        [hospede_id, quarto_id, dataCheckin, dataCheckout], (err, result) => {

                            if (err) {
                                console.log("Erro ao cadastrar reserva", err)
                                return res.status(500).json("Erro ao cadastrar")
                            }

                            conn.query(`select * from quartos where id_quarto = ?`, [quarto_id], (err, result) => {

                                if (err) {
                                    console.log("Erro ao buscar quarto", err)
                                    return res.status(500).json("Erro ao buscar quarto")
                                }

                                const valor = Number(result[0].valor_diaria) * diarias

                                const valorDesconto = valor * desconto / 100;
                                const valorFinal = valor - valorDesconto;

                                res.json({
                                    mensagem: "Cadastro realizado com sucesso",
                                    cliente: nome,
                                    hospedagens: hospedagens,
                                    desconto: desconto + "%",
                                    valor_original: `R$ ${valor.toFixed(2)}`,
                                    valor_final: `R$ ${valorFinal.toFixed(2)}`
                                })
                            })
                        })
                })
        })
    })
})

Reservrouter.put("/AtualizarR", (req, res) => {
    const { hospede_id, quarto_id, checkin, checkout, id_reserva } = req.body
    conn.query(`update reservas set hospede_id = ${hospede_id}, quarto_id = ${quarto_id}, data_checkin = '${checkin}', data_checkout = '${checkout}' where id_reserva = ${id_reserva}`, (err, result) => {
        if (err) {
            res.json("Erro ao atualizar")
        } else {
            res.json("Atualização realizada com sucesso")
        }
    })
})

Reservrouter.delete("/DeleteR", (req, res) => {
    const { id_reserva } = req.body
    conn.query(`delete from reservas where id_reserva = ${id_reserva}`, (err, result) => {
        if (err) {
            res.json("Erro ao excluir")
        } else {
            res.json("Exclusão realizada com sucesso")
        }
    })
})

Reservrouter.get("/InformacoesR", (req, res) => {
    conn.query(`select * from reservas `, (err, result) => {
        if (err) {
            res.json("Erro ao buscar informações")
        } else {
            res.json(result)
        }
    })
})

Reservrouter.post("/InfEspecR", (req, res) => {
    const { id } = req.body
    conn.query(`select * from reservas where id_reserva ='${id}' `, (err, result) => {
        if (err) {
            res.json("Erro ao buscar informações")
        } else {
            res.json(result)
        }
    })
})

Reservrouter.get("/InformacoesR", (req, res) => {
    conn.query("select * from reservas ", (err, result) => {
        if (err) {
            res.json("Erro ao buscar informações")
        } else {
            res.json(result)
        }
    })
})
export default Reservrouter;