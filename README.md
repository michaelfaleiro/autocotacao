# Auto Cotação 🚗⚙️

> Projeto Interdisciplinar de Extensão I e II - 2025  
> **Faculdade:** Facint  
> **Curso:** Tecnologia em Análise e Desenvolvimento de Sistemas

---

## 👨‍💻 Identificação do Aluno

* **Nome:** Michael Torres Faleiro
* **RA:** 202408982
* **Turma:** Fevereiro/2024

---

## 📝 Sobre o Projeto

O **Auto Cotação** é uma aplicação web desenvolvida para resolver um problema local identificado em oficinas mecânicas e proprietários de veículos: a dificuldade na gestão e comparação de preços de peças automotivas.

O sistema permite criar cotações por veículo, adicionar itens necessários e registrar os preços de diferentes fornecedores. A aplicação destaca automaticamente a melhor oferta, gerando economia de tempo e dinheiro.

### 🌟 Funcionalidades Principais (Contexto Atual)

- ✅ **Cotações:** Criar, editar (veículo) e excluir cotações no dashboard.
- ✅ **Itens da Cotação:** Adicionar e editar itens; visualizar e adicionar preços por fornecedor.
- ✅ **Comparação de Preços:** Selecionar o melhor preço por item e ver um resumo por fornecedor.
- ✅ **Exportação em PDF:** Gerar PDF do resumo geral ou por fornecedor (abre em nova aba para impressão).
- ✅ **Gestão de Fornecedores:** Listar e excluir fornecedores.
- ✅ **Persistência Local:** Dados salvos no navegador (LocalStorage).
- ✅ **Modo Escuro:** UI pronta para dark mode.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias modernas:

* **React 19** (Biblioteca JavaScript para interfaces)
* **TypeScript** (Tipagem estática para maior segurança no código)
* **Vite** (Build tool e servidor de desenvolvimento rápido)
* **Tailwind CSS** (Framework de estilização utility-first)
* **Lucide React** (Ícones leves e modernos)
* **Context API** (Gerenciamento de estado global)

---

## 📦 Como Rodar o Projeto

Siga os passos abaixo para executar o projeto em sua máquina local.

### Pré-requisitos
* Você precisa ter o **Node.js** instalado (versão 18 ou superior recomendada).

### Passo a Passo

1.  **Descompactar:**
    Extraia o arquivo `.zip` em uma pasta de sua preferência.

2.  **Abrir o Terminal:**
    Abra o terminal (CMD, PowerShell ou Terminal do VS Code) dentro da pasta do projeto.

3.  **Instalar Dependências:**
    Execute o comando abaixo para baixar as bibliotecas necessárias:
    ```bash
    npm install
    ```

4.  **Rodar a Aplicação:**
    Inicie o servidor de desenvolvimento com o comando:
    ```bash
    npm run dev
    ```

5.  **Acessar:**
    O terminal mostrará um link (geralmente `http://localhost:3000`). Clique nele ou cole no seu navegador para usar o sistema.

### Build de Produção

Para gerar os arquivos estáticos (HTML/CSS/JS) para distribuição:

```bash
npm run build
npm run preview
```

Os arquivos de build ficam em `dist/`. Você pode zipar essa pasta para compartilhar.

## 🎯 Notas de Uso

- Os dados ficam no navegador. Para limpar e começar do zero, apague o LocalStorage do domínio.
- PDF: o botão de exportação abre uma nova aba com uma página pronta para impressão.
- Ícones padronizados com Lucide (`Trash2`, `Pencil`, etc.).

## 🧭 Próximos Passos (Opcional)

- Melhorar o layout do PDF (logo, cabeçalho, margens).
- Confirmar exclusão com modal (atualmente exclusões são imediatas).
- Cadastro completo de fornecedores (incluir edição).

---

## 📂 Estrutura do Projeto (Atual)

```text
.
├── App.tsx
├── index.html
├── index.tsx
├── metadata.json
├── package.json
├── README.md
├── store.tsx          # Context API com estado e mutações (cotações, itens, fornecedores, preços)
├── tsconfig.json
├── types.ts           # Tipos TypeScript (cotação, item, fornecedor, preço)
├── vite.config.ts
└── components/
    ├── ItemForm.tsx        # Form reutilizável para criar/editar itens
    ├── Layout.tsx          # Layout base
    ├── QuoteDetail.tsx     # Tela de detalhes da cotação (itens, preços, resumo, PDF)
    ├── QuoteForm.tsx       # Form de veículo (criar/editar cotação)
    ├── QuoteList.tsx       # Dashboard de cotações
    └── SupplierManager.tsx # Gestão básica de fornecedores