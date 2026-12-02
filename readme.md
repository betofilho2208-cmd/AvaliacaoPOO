# Sistema de Gerenciamento de Hotel

## Sobre o projeto

Este projeto foi desenvolvido como parte da avaliação da disciplina de Programação Orientada a Objetos (POO).

O objetivo é desenvolver uma API para gerenciar as principais funções de um hotel, permitindo cadastrar hóspedes, controlar quartos e realizar reservas.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- MySQL2
- Bcrypt
- Date-fns
- Dotenv
- Bruno (para testes das rotas)

## Funcionalidades

- Cadastro, consulta, atualização e exclusão de hóspedes.
- Cadastro e gerenciamento de quartos.
- Cadastro, consulta, atualização e exclusão de reservas.
- Login de hóspedes utilizando CPF e senha.
- Criptografia de senhas utilizando Bcrypt.
- Verificação da disponibilidade dos quartos.
- Verificação de reservas existentes para evitar conflitos de datas.
- Cálculo do valor das diárias.
- Sistema de fidelidade com descontos de acordo com a quantidade de hospedagens anteriores.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/betofilho2208-cmd/AvaliacaoPOO.git
```

### 2. Entrar na pasta do projeto

```bash
cd AvaliacaoPOO
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

O projeto utiliza MySQL para armazenar as informações.

Para configurar:

1. Abra o phpMyAdmin.
2. Crie um banco de dados chamado `hoteispoo`.
3. Importe o arquivo `hoteispoo.sql`.
4. Crie um arquivo chamado `.env` na pasta principal do projeto.

Configure as informações de conexão:

```env
host=localhost
user=root
password=
database=hoteispoo
```

Altere os valores conforme a configuração do seu MySQL.

### 5. Iniciar o servidor

Execute o comando:

```bash
npm run dev
```

O servidor será iniciado na porta `6969`.

Endereço base:

```text
http://localhost:6969
```

## Rotas da API

As rotas estão organizadas em arquivos separados dentro da pasta `src/Router`.

### Hóspedes

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroH` | Cadastrar um hóspede |
| POST | `/VerificacaoH` | Consultar hóspede pelo CPF |
| GET | `/InformacoesH` | Listar todos os hóspedes |
| POST | `/InfEspecH` | Consultar hóspede pelo ID |
| PUT | `/AtualizarH` | Atualizar informações do hóspede |
| DELETE | `/DeleteH` | Excluir um hóspede |

**Dados utilizados:**

- Cadastro: `nome`, `cpf`, `telefone`, `senha`.
- Verificação: `cpf`.
- Consulta específica: `id`.
- Atualização: `nome`, `cpf`, `telefone`, `id`.
- Exclusão: `id`.

### Autenticação

| Método | Rota | Função |
|---|---|---|
| POST | `/LoginH` | Realizar login do hóspede |

**Dados utilizados:**

- Login: `cpf`, `senha`.

A senha é protegida utilizando Bcrypt no momento do cadastro. Durante o login, o sistema utiliza `bcrypt.compare` para verificar se a senha informada corresponde ao hash armazenado no banco de dados.

### Quartos

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroQ` | Cadastrar um quarto |
| POST | `/VerificacaoQ` | Verificar se o quarto está cadastrado |
| GET | `/InformacoesQ` | Listar todos os quartos |
| POST | `/InfEspecQ` | Consultar quarto pelo ID |
| PUT | `/AtualizarQ` | Atualizar informações do quarto |
| DELETE | `/DeleteQ` | Excluir um quarto |

**Dados utilizados:**

- Cadastro: `numero`, `tipo`, `valor_diaria`, `status`.
- Verificação: `numero`, `tipo`.
- Consulta específica: `id`.
- Atualização: `numero`, `tipo`, `valor_diaria`, `status`, `id`.
- Exclusão: `id`.

### Reservas

| Método | Rota | Função |
|---|---|---|
| POST | `/CadastroR` | Cadastrar uma reserva |
| POST | `/InfEspecR` | Consultar reserva pelo ID |
| GET | `/InformacoesR` | Listar todas as reservas |
| PUT | `/AtualizarR` | Atualizar uma reserva |
| DELETE | `/DeleteR` | Excluir uma reserva |

**Dados utilizados:**

- Cadastro: `hospede_id`, `quarto_id`, `checkin`, `checkout`.
- Consulta específica: `id`.
- Atualização: `hospede_id`, `quarto_id`, `checkin`, `checkout`, `id_reserva`.
- Exclusão: `id_reserva`.

As datas de entrada e saída devem ser enviadas no formato `dd/MM/yyyy`.

O sistema calcula a quantidade de diárias utilizando a biblioteca Date-fns e verifica se o quarto está disponível e se existem outras reservas para o período solicitado.

## Sistema de fidelidade

O sistema possui uma funcionalidade de fidelidade para os hóspedes.

Ao realizar uma nova reserva, a API consulta quantas reservas anteriores aquele hóspede possui e calcula um desconto conforme a quantidade de hospedagens registradas.

| Hospedagens anteriores | Desconto |
|---|---|
| Nenhuma | 0% |
| 1 hospedagem | 5% |
| 2 hospedagens | 10% |
| 3 hospedagens | 15% |
| 4 hospedagens | 20% |
| 5 ou mais | 25% |

O valor da reserva é calculado considerando a quantidade de diárias, o preço diário do quarto e o desconto correspondente.

## Banco de dados

O banco de dados utilizado é o MySQL, com três tabelas principais:

- **hospedes:** armazena os dados e as senhas dos hóspedes.
- **quartos:** armazena os números, tipos, valores das diárias e status dos quartos.
- **reservas:** registra os hóspedes, quartos e períodos das reservas.

As tabelas de reservas possuem chaves estrangeiras que relacionam cada reserva ao hóspede e ao quarto correspondente.

O projeto também possui uma tabela `usuarios` no arquivo SQL.

## Testes

As rotas podem ser testadas utilizando o Bruno.

A coleção de requisições está disponível na pasta `avaliacaopoo-bruno`, permitindo testar os métodos HTTP e enviar os dados necessários para cada operação.

## Estrutura do projeto

```text
AvaliacaoPOO/
│
├── src/
│   ├── database/
│   │   └── conf.db.js
│   │
│   ├── Router/
│   │   ├── auth/
│   │   │   └── auth.js
│   │   │
│   │   ├── hospedes/
│   │   │   └── hospedes.js
│   │   │
│   │   ├── quartos/
│   │   │   └── quartos.js
│   │   │
│   │   └── reservas/
│   │       └── reservas.js
│   │
│   └── server.js
│
├── avaliacaopoo-bruno/
├── hoteispoo.sql
├── .gitignore
├── package.json
└── readme.md
```

## Desenvolvedor

Projeto desenvolvido para a avaliação da disciplina de Programação Orientada a Objetos (POO).