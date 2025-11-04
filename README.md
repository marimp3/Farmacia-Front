# 💊 Farmacia Front

Este projeto é o front-end de uma aplicação desenvolvida com React e Vite, utilizando Tailwind CSS para estilização e um ecossistema moderno para qualidade de código e gerenciamento de estado.

## ✨ Tecnologias Principais

O projeto utiliza as seguintes tecnologias e bibliotecas:

* **Framework:** React v19
* **Build Tool:** Vite
* **Estilização:** Tailwind CSS (com plugin de integração para Vite)
* **Rotas:** React Router DOM (v7)
* **HTTP Client:** Axios
* **Iconografia:** Phosphor Icons (`@phosphor-icons/react`)
* **Alertas/Notificações:** React Toastify
* **Qualidade de Código:** ESLint (Configuração Flat) com plugins para React Hooks e React Fast Refresh.

## 🛠️ Instalação

Para configurar e rodar o projeto localmente, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone [URL DO REPOSITORIO]
    cd Farmacia Front
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    # ou yarn install
    # ou pnpm install
    ```

## 🚀 Scripts Disponíveis

No diretório do projeto, você pode executar os seguintes comandos:

* **`npm run dev`**
    Inicia o servidor de desenvolvimento local. A aplicação estará disponível em `http://localhost:5173/` (ou outra porta disponível).

* **`npm run build`**
    Compila o projeto para produção, gerando os arquivos estáticos na pasta `dist`.

* **`npm run lint`**
    Executa o ESLint para analisar o código e identificar problemas de sintaxe e estilo.

* **`npm run preview`**
    Serve a build de produção localmente para uma verificação final antes do deploy.

## ⚙️ Configuração Adicional

### ESLint
O projeto utiliza a configuração moderna do ESLint (Flat Config em `eslint.config.js`), garantindo que as [Regras do React (Rules of React)](https://react.dev/learn/react-compiler/rules-of-react) sejam seguidas e o Fast Refresh funcione corretamente.

### React Compiler (Opcional)
O template base deste projeto não habilita o [React Compiler](https://react.dev/learn/react-compiler/introduction) devido ao seu impacto no desempenho de desenvolvimento e build. Se desejar adicioná-lo, consulte a documentação oficial de instalação para integrá-lo ao seu `vite.config.js`.