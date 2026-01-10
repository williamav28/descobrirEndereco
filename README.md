# 📍 Localizador de CEP — React + Vite

> **Status do Projeto:** 🟢 Funcional (MVP)

Aplicação front-end desenvolvida em **React** para consulta de endereços a partir de CEPs brasileiros utilizando a API **ViaCEP**.  
O sistema realiza a busca, valida os dados retornados e direciona o usuário para um formulário de cadastro com campos pré-preenchidos.

---

## 🎨 Preview

![Preview da aplicação](imagens/previewConsultarCEP.png)

---

## 🚀 Tecnologias Utilizadas

- **React.js** — Biblioteca principal
- **Vite** — Ambiente de desenvolvimento e build
- **Tailwind CSS v4** — Estilização baseada em utilitários
- **React Router DOM** — Navegação entre páginas
- **ViaCEP API** — Serviço externo para consulta de endereços

---

## 🛠️ Funcionalidades

- [x] Busca de endereço por CEP via API externa
- [x] Validação de dados retornados pela API
- [x] Navegação entre telas (Busca → Cadastro)
- [x] Persistência de dados entre rotas usando `location state`
- [x] Interface moderna com identidade visual Neon

---

## 📦 Como executar o projeto

1. Clone o repositório:

   ```bash
   git clone [https://github.com/seu-usuario/nome-do-projeto.git](https://github.com/seu-usuario/nome-do-projeto.git)
   ```

2. **Entre na pasta:**

   ```bash
   cd nome-do-projeto
   ```

3. **Instale as dependências:**

   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**

   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   `http://localhost:5173`

---

## 📖 Aprendizados

Durante o desenvolvimento deste projeto, foram praticados conceitos fundamentais de front-end moderno:

- **Hooks:** `useState`, `useNavigate` e `useLocation`.
- **Navegação:** Configuração de rotas aninhadas e layouts.
- **Requisições:** Consumo de APIs externas com `fetch` (Async/Await).
- **CSS:** Configuração do novo Tailwind CSS v4 como plugin do Vite.
- **Organização:** Componentes e separação de responsabilidades

---

## 📝 Licença

Este projeto está sob a licença MIT.
