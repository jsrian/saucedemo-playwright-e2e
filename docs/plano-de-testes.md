# Plano de Testes E2E — SauceDemo

## 1. Objetivo
Validar os fluxos críticos de autenticação e compra (checkout) da aplicação web [SauceDemo](https://www.saucedemo.com/) por meio de testes automatizados End-to-End (E2E) com Playwright e TypeScript, garantindo confiabilidade antes de cada entrega via pipeline de CI/CD.

## 2. Escopo

### Em escopo
- Autenticação de usuários (cenário positivo e cenários negativos de bloqueio, credenciais inválidas e campos obrigatórios).
- Seleção de produtos no catálogo e atualização do contador do carrinho.
- Conferência de itens no carrinho.
- Preenchimento dos dados do comprador e finalização do pedido no checkout.

### Fora de escopo
- Testes de carga, performance ou estresse.
- Testes de segurança/penetração.
- Fluxos exclusivos de usuários de teste específicos de layout quebrado (`problem_user`, `visual_user`, `error_user`) nesta primeira versão.

## 3. Riscos e Mitigações

| Risco | Impacto | Probabilidade | Mitigação |
| :--- | :--- | :--- | :--- |
| Indisponibilidade ou lentidão do ambiente público (`saucedemo.com`) | Alto | Baixa | Configurar *retries* no CI (`retries: 2`), `trace: 'on-first-retry'` e `screenshot: 'only-on-failure'` para diagnóstico rápido. |
| Alteração de seletores na interface | Médio | Baixa | Centralizar seletores em Page Objects (`pages/`) priorizando atributos `data-test` estáveis. |
| Flakiness por sincronização assíncrona | Médio | Baixa | Utilizar *auto-waiting* e *web-first assertions* nativos do Playwright (`expect(locator).toHaveText`, `toBeVisible`). |

## 4. Critérios de Aceite
- **100% dos testes automatizados** passando no navegador Chromium em execução local e no GitHub Actions.
- **Zero seletores duplicados** nos arquivos `.spec.ts` (toda interação encapsulada em Page Objects).
- **Evidências geradas automaticamente** em caso de falha (screenshot, vídeo e trace) e relatório HTML publicado como *artifact* no GitHub Actions.

## 5. Matriz de Cenários de Teste

| ID | Suíte | Cenário | Tipo | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-01 | `login.spec.ts` | Login com usuário padrão válido (`standard_user`) | Positivo | Redireciona para `/inventory.html` e exibe o título `Products` e a lista de produtos. |
| CT-02 | `login.spec.ts` | Login com usuário bloqueado (`locked_out_user`) | Negativo | Permanece na tela de login e exibe erro de usuário bloqueado. |
| CT-03 | `login.spec.ts` | Login com credenciais inválidas | Negativo | Permanece na tela de login e exibe erro de usuário/senha não correspondentes. |
| CT-04 | `login.spec.ts` | Login sem preencher o nome de usuário | Negativo | Permanece na tela de login e exibe erro informando que o usuário é obrigatório. |
| CT-05 | `checkout.spec.ts` | Fluxo completo de compra (2 produtos) | Positivo (E2E) | Adiciona produtos ao carrinho, preenche dados do comprador, valida resumo e exibe `Thank you for your order!`. |

## 6. Estratégia de Execução e Evidências
- **Local:** `npx playwright test` seguido de `npx playwright show-report`.
- **CI/CD:** Disparado automaticamente em `push` e `pull_request` nas branches `main`/`master` via `.github/workflows/playwright.yml`, gerando o *artifact* `playwright-report` com retenção de 30 dias.
