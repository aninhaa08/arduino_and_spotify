# Arduino & Spotify Integration 🎵

Um projeto de integração entre **Arduino e Spotify**, utilizando a Spotify Web API e um backend desenvolvido em Node.js para controlar a reprodução de músicas e obter informações sobre a faixa atualmente em execução por meio de comunicação serial.

## 💡 Sobre o Projeto

O projeto explora a integração entre hardware e software, conectando uma placa Arduino ao Spotify por meio de uma aplicação desenvolvida em Node.js.

O Arduino se comunica com o computador por meio de uma conexão serial, enviando comandos ao backend. A aplicação processa esses comandos, interage com a Spotify Web API e retorna informações sobre a reprodução musical ao Arduino.

Além disso, o backend consulta periodicamente as informações da reprodução atual, permitindo manter os dados exibidos pelo Arduino atualizados.

## ✨ Funcionalidades

- **Controle de reprodução:** reproduzir e pausar músicas diretamente pelo Arduino.
- **Navegação entre faixas:** avançar para a próxima música ou retornar à anterior.
- **Controle de volume:** ajustar o volume da reprodução no Spotify.
- **Informações da música atual:** obter o nome da faixa e do artista em reprodução.
- **Progresso da reprodução:** calcular e exibir o progresso atual da música em porcentagem.
- **Comunicação serial:** estabelecer comunicação bidirecional entre o Arduino e o backend Node.js.
- **Autenticação com Spotify:** autenticar usuários por meio do fluxo de autorização da plataforma.

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Aplicação |
|---|---|
| Node.js | Ambiente de execução do backend |
| JavaScript | Lógica da aplicação e processamento de comandos |
| Spotify Web API | Controle de reprodução e consulta de informações musicais |
| spotify-web-api-node | Integração com a API do Spotify |
| SerialPort | Comunicação serial entre Arduino e computador |
| dotenv | Gerenciamento de variáveis de ambiente |
| Arduino | Interface física e interação com a aplicação |

## 📂 Estrutura do Projeto

```text
arduino_and_spotify/
│
├── src/
│   ├── config/
│   │   └── spotify_config.js
│   │
│   ├── services/
│   │   ├── arduino_service.js
│   │   └── spotify_service.js
│   │
│   └── index.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Como Executar

### Pré-requisitos

Antes de iniciar, certifique-se de possuir:

- [Node.js](https://nodejs.org/) instalado.
- [Arduino IDE](https://www.arduino.cc/en/software) instalado.
- Uma placa Arduino conectada ao computador.
- Uma conta no Spotify.
- Uma aplicação cadastrada no Spotify Developer Dashboard.

### 1. Clone o repositório

```bash
git clone https://github.com/aninhaa08/arduino_and_spotify.git

cd arduino_and_spotify
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as credenciais da Spotify API

Acesse o [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) e crie uma aplicação.

Configure a Redirect URI e obtenha as credenciais Client ID e Client Secret.

Na raiz do projeto, crie um arquivo `.env`:

```env
CLIENT_ID=seu_spotify_client_id
CLIENT_SECRET=seu_spotify_client_secret
URL=sua_redirect_uri
ARDUINO_PORT=COM3
```

Substitua os valores pelas suas credenciais e pela porta serial correspondente ao Arduino.

**Importante:** mantenha suas credenciais protegidas e não envie o arquivo `.env` para o repositório.

### 4. Conecte o Arduino

Conecte a placa Arduino ao computador e identifique a porta serial utilizada.

A aplicação utiliza uma taxa de comunicação (*baud rate*) de **9600**.

Certifique-se de que o valor configurado em `ARDUINO_PORT` corresponde à porta atribuída à placa.

### 5. Execute a aplicação

Inicie o backend utilizando:

```bash
npm run dev
```

A aplicação exibirá no terminal uma URL de autorização do Spotify.

Acesse o endereço, autorize a aplicação e informe o código de autorização solicitado no terminal.

Após a autenticação, a aplicação inicializará a conexão com o Arduino e começará a processar os comandos recebidos.

## 🎮 Comandos Disponíveis

O backend processa os seguintes comandos recebidos por comunicação serial:

| Comando | Descrição |
|---|---|
| `NEXT` | Avança para a próxima música. |
| `PREV` | Retorna à música anterior. |
| `PAUSE` | Alterna entre reproduzir e pausar. |
| `VOLUME:<valor>` | Define o volume da reprodução (0–100). |
| `refresh` | Consulta e atualiza as informações da reprodução atual. |

O backend também atualiza periodicamente as informações da música em reprodução, enviando ao Arduino dados como nome da faixa, artista e progresso da música.

## 🔐 Permissões da Spotify API

A aplicação utiliza as seguintes permissões de autenticação (*scopes*):

- `user-read-playback-state`: permite consultar informações sobre o estado atual da reprodução.
- `user-modify-playback-state`: permite controlar a reprodução musical e o volume.

## 🎯 Objetivos do Projeto

O desenvolvimento deste projeto possibilitou explorar aplicações práticas de:

- Integração entre hardware e software.
- Consumo e integração de APIs REST.
- Desenvolvimento backend com Node.js.
- Comunicação serial e operações assíncronas.
- Autenticação e autorização utilizando OAuth.
- Troca de informações entre dispositivos físicos e aplicações de software.

---

*Projeto desenvolvido para explorar a integração entre hardware, APIs e desenvolvimento de software.*