# SauceDemo — Testes E2E com Playwright + TypeScript

[![Playwright Tests](https://github.com/jsrian/saucedemo-playwright-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/jsrian/saucedemo-playwright-e2e/actions/workflows/playwright.yml)

Projeto de portfólio de **Quality Assurance (QA)** com testes automatizados End-to-End (E2E) para a aplicação [SauceDemo](https://www.saucedemo.com/), estruturado com **Playwright**, **TypeScript** e padrão **Page Object Model (POM)**.

---

## Stack e Arquitetura

- **[Playwright](https://playwright.dev/)** — Automação E2E, *auto-waiting*, *web-first assertions*, trace viewer e relatório HTML nativo.
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática para Page Objects, fixtures e especificações de teste.
- **Page Object Model (POM)** — Separação clara entre mapeamento de elementos/ações (`pages/`) e regras de validação (`tests/`).
- **GitHub Actions** — Pipeline de CI/CD executando os testes automaticamente a cada `push` ou `pull_request` e publicando o relatório HTML como *artifact*.

## Estrutura do Projeto

```text
saucedemo-playwright-e2e/
├── .github/workflows/
│   └── playwright.yml      # Pipeline CI/CD no GitHub Actions
├── docs/
│   ├── assets/             # Prints/GIFs do relatório HTML e execução
│   └── plano-de-testes.md  # Escopo, riscos, critérios de aceite e matriz de cenários
├── fixtures/
│   └── testData.ts         # Massa de dados (usuários, produtos, erros e cliente)
├── pages/
│   ├── LoginPage.ts        # Page Object da tela de login
│   ├── InventoryPage.ts    # Page Object da vitrine de produtos
│   └── CheckoutPage.ts     # Page Object do carrinho e etapas de checkout
├── tests/
│   ├── login.spec.ts       # Cenários positivos e negativos de autenticação
│   └── checkout.spec.ts    # Fluxo completo de compra E2E
├── playwright.config.ts    # Configuração global (HTML report, screenshot e trace)
├── tsconfig.json
└── package.json
```

## Cenários Cobertos

| ID | Arquivo | Cenário | Tipo |
| :--- | :--- | :--- | :--- |
| CT-01 | `tests/login.spec.ts` | Login com sucesso utilizando `standard_user` | Positivo |
| CT-02 | `tests/login.spec.ts` | Bloqueio de acesso para `locked_out_user` | Negativo |
| CT-03 | `tests/login.spec.ts` | Mensagem de erro para credenciais inválidas | Negativo |
| CT-04 | `tests/login.spec.ts` | Validação de campo obrigatório ao omitir usuário | Negativo |
| CT-05 | `tests/checkout.spec.ts` | Compra completa E2E (catálogo → carrinho → checkout → confirmação) | Positivo |

Consulte a documentação completa em [docs/plano-de-testes.md](docs/plano-de-testes.md).

## Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior)
- npm

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/jsrian/saucedemo-playwright-e2e.git
cd saucedemo-playwright-e2e

# 2. Instalar dependências
npm install

# 3. Instalar os navegadores do Playwright
npx playwright install chromium

# 4. Executar todos os testes em modo headless
npx playwright test
```

### Comandos úteis

```bash
# Abrir o relatório HTML após a execução
npm run report

# Executar com navegador visível
npm run test:headed

# Executar no modo interativo (UI Mode)
npm run test:ui
```

## Evidências no CI/CD

A cada execução no GitHub Actions, o relatório HTML completo é salvo como *artifact* (`playwright-report`). Em caso de falha, o Playwright captura automaticamente **screenshot** (`only-on-failure`), **vídeo** (`retain-on-failure`) e **trace** (`on-first-retry`).

---

Desenvolvido por **José Rian** ([GitHub](https://github.com/jsrian))
