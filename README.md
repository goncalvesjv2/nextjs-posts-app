# Next.js Posts App

Aplicação desenvolvida para praticar e consolidar conceitos do Next.js, explorando recursos como Server Components, rotas dinâmicas, middleware e Suspense.

## 📌 Sobre o projeto

Este projeto consiste em uma aplicação de posts onde é possível visualizar uma lista de conteúdos e acessar seus detalhes individualmente.

A aplicação consome dados de uma API externa e utiliza recursos modernos do Next.js para otimizar performance e experiência do usuário.

## 🔥 Funcionalidades

- Listagem de posts
- Visualização de post individual
- Navegação entre páginas
- Renderização no servidor (SSR)
- Loading com Suspense
- Proteção de rotas com Middleware
- Exibição de dados da API 

## 🧠 Aprendizados

Neste projeto, pratiquei:

- Uso do App Router do Next.js
- Server Components vs Client Components
- Fetch de dados no servidor (SSR)
- Criação de rotas dinâmicas (/posts/[id])
- Implementação de Middleware para controle de acesso
- Uso de Suspense para estados de carregamento
- Estruturação de projetos escaláveis
- Route Handlers

## 🚀 Tecnologias utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS

## 🔌 Integração com API

Os dados são consumidos da API pública:

👉 https://dummyjson.com/posts

A aplicação utiliza fetch no lado do servidor para buscar os dados de forma eficiente.

## 🔒 Middleware

Foi implementado um middleware para proteger a rota /dashboard.

Caso o usuário não esteja autenticado, ele é redirecionado para a página inicial.

## ⏳ Loading e Streaming

O projeto utiliza Suspense para melhorar a experiência do usuário durante o carregamento dos dados, exibindo um fallback enquanto as informações são buscadas.

## 🔗 API interna

O projeto também conta com uma API interna utilizando Route Handlers do Next.js.

Endpoint:
GET api/info

Retorna informações do desenvolvedor, como nome e redes sociais.

## 📸 Preview

![Posts](./public/posts.png)

## ▶️ Como rodar o projeto

1. Clone o repositório:
```bash
git clone https://github.com/goncalvesjv2/nextjs-posts-app.git
```

2. Acesse a pasta
```bash
cd nextjs-posts-app
```

3. Instale as dependências:
```bash
npm install
```

4. Execute o projeto:
```bash
npm run dev
```

Acesse no navegador:
```bash
http://localhost:3000
```

## 🎯 Objetivo

Este projeto foi desenvolvido com foco em aprendizado, com o intuito de consolidar conhecimentos em Next.js e boas práticas no desenvolvimento front-end.
