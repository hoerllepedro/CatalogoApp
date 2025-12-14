# Catálogo Interativo Mobile - UniFECAF

> Trabalho de entrega final da disciplina **Mobile Development**.

Este projeto é um aplicativo mobile desenvolvido em **React Native (Expo)** que simula um e-commerce. Ele consome uma API real para listar produtos por categorias (Masculino/Feminino), permite visualizar detalhes e gerencia autenticação simulada.

---

## 📱 Funcionalidades Implementadas

O aplicativo atende aos requisitos propostos no desafio:

1.  **Login Simulado:**
    * Validação de campos obrigatórios (Input visual de erro).
    * Gerenciamento de sessão com **Redux Toolkit**.
    * Validação de credenciais específicas (`admin`).
2.  **Listagem de Produtos (Home):**
    * Consumo da API **DummyJSON** via **Axios**.
    * Navegação por Abas (Tabs) para alternar entre "Masculino" e "Feminino".
    * Layout em Grid (2 colunas) responsivo.
3.  **Detalhes do Produto:**
    * Navegação passando o ID do produto via parâmetros.
    * Exibição de imagem grande, descrição completa e preço.
4.  **Logout:**
    * Botão acessível no cabeçalho para encerrar a sessão e limpar o estado global.

---

## 🚀 Tecnologias Utilizadas

* [React Native](https://reactnative.dev/) com [Expo](https://expo.dev/)
* [Redux Toolkit](https://redux-toolkit.js.org/) (Gerenciamento de Estado Global)
* [Axios](https://axios-http.com/) (Requisições HTTP)
* [React Navigation](https://reactnavigation.org/) (Stack e Fluxo de Telas)

---

## 📂 Estrutura do Projeto

O código foi organizado seguindo boas práticas de separação de responsabilidades:

```bash
src/
├── components/   # Componentes reutilizáveis
├── screens/      # Telas da aplicação (Login, Home, Details)
├── services/     # Configuração da API (Axios)
├── store/        # Configuração do Redux (Slices e Store)
├── styles/       # Arquivo de estilização centralizado
└── utils/        # Constantes e utilitários