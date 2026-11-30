# Sistema de Gerenciamento de Hotel 🏨

## Sobre o projeto

Este projeto foi desenvolvido como parte da avaliação da disciplina de Programação Orientada a Objetos (POO).

O objetivo é criar uma API para gerenciar as principais funções de um hotel, como hóspedes, quartos e reservas.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- Bcrypt
- Date-fns
- Dotenv

## Funcionalidades

- Cadastro, consulta, atualização e exclusão de hóspedes.
- Cadastro e gerenciamento de quartos.
- Cadastro e controle de reservas.
- Verificação da disponibilidade dos quartos.
- Cálculo do valor das reservas.
- Proteção de senhas utilizando Bcrypt.

## Como executar o projeto

**1. Clone o repositório:**

```bash
git clone https://github.com/betofilho2208-cmd/AvaliacaoPOO.git
```

**2. Entre na pasta do projeto:**

```bash
cd AvaliacaoPOO
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Configure o banco de dados:**

- Abra o phpMyAdmin.
- Importe o arquivo `hoteispoo.sql`.
- Crie um arquivo `.env` na pasta principal e configure os dados do MySQL:

```env
host=localhost
user=root
password=
database=hoteispoo
```

**5. Inicie o servidor:**

```bash
npm run dev
```

O servidor será iniciado na porta `6969`.

## Testes

As rotas da API podem ser testadas utilizando o Bruno. A coleção de requisições está disponível na pasta `avaliacaopoo-bruno`.

---
## Rotas da API

Endereço base: `http://localhost:6969`

### Hóspedes

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroH` | Cadastrar hóspede |
| POST | `/VerificacaoH` | Verificar hóspede pelo CPF |
| GET | `/InformacoesH` | Listar todos os hóspedes |
| POST | `/InfEspecH` | Buscar hóspede pelo ID |
| PUT | `/AtualizarH` | Atualizar dados do hóspede |
| DELETE | `/DeleteH` | Excluir hóspede |

**Dados utilizados:**

- Cadastro: `nome`, `cpf`, `telefone`, `senha`.
- Verificação: `cpf`.
- Busca específica: `id`.
- Atualização: `nome`, `cpf`, `telefone`, `id`.
- Exclusão: `id`.

### Quartos

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroQ` | Cadastrar quarto |
| POST | `/VerificacaoQ` | Verificar se o quarto está cadastrado |
| GET | `/InformacoesQ` | Listar todos os quartos |
| POST | `/InfEspecQ` | Buscar quarto pelo ID |
| PUT | `/AtualizarQ` | Atualizar dados do quarto |
| DELETE | `/DeleteQ` | Excluir quarto |

**Dados utilizados:**

- Cadastro: `numero`, `tipo`, `valor_diaria`, `status`.
- Verificação: `numero`, `tipo`.
- Busca específica: `id`.
- Atualização: `numero`, `tipo`, `valor_diaria`, `status`, `id`.
- Exclusão: `id`.

### Reservas

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroR` | Cadastrar reserva |
| GET | `/InformacoesR` | Listar todas as reservas |
| PUT | `/AtualizarR` | Atualizar reserva |
| DELETE | `/DeleteR` | Excluir reserva |

**Dados utilizados:**

- Cadastro: `hospede_id`, `quarto_id`, `checkin`, `checkout`.
- Atualização: `hospede_id`, `quarto_id`, `checkin`, `checkout`, `id_reserva`.
- Exclusão: `id_reserva`.

**Observação:** as datas devem ser enviadas no formato `dd/MM/yyyy`. O sistema verifica a disponibilidade do quarto e se já existe uma reserva para o período informado.

### Usuários

| Método | Rota | Função |
|---|---|---|
| POST | `/Cadastro` | Cadastrar usuário |

**Dados utilizados:**

- Cadastro: `nome`, `email`, `senha`.

As senhas são protegidas utilizando Bcrypt antes de serem armazenadas no banco de dados.

### Testes

As rotas podem ser testadas pelo Bruno. A coleção de requisições está disponível na pasta `avaliacaopoo-bruno` do projeto.