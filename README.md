# Caderninho Ela Cred

**Versão web com login e banco de dados (Firebase):** https://caderninho-ela-cred.web.app (código no branch `firebase`).

Protótipo da equipe **HEXACRED** para o Hackathon Conectadas (dezembro de 2026), desafio **Crédito sem Barreiras**.

O Caderninho organiza o dinheiro de quem empreende em casa e transforma o dia a dia em um **Passaporte Financeiro**, sem exigir CNPJ nem conta em banco. O crédito é opcional, e o uso é gratuito.

- Protótipo publicado: https://claude.ai/artifact/RXzYKxVmgMj6EMzzNZ1XjX
- Ficha da Solução: [docs/Ficha-da-Solucao-Caderninho-Ela-Cred.pdf](docs/Ficha-da-Solucao-Caderninho-Ela-Cred.pdf)

## O que tem no site

| Tela | O que faz |
| --- | --- |
| Login e diagnóstico | Cadastro sem CNPJ e diagnóstico de 6 perguntas |
| Início | Caixa do negócio e da casa, preparação para o crédito (0 a 1000) e atalhos |
| Primeiros passos | Tour guiado de 4 passos com botão Ouvir |
| Anotar | Texto, voz, anexo, foto do comprovante e leitura do extrato do banco (PDF, Excel, OFX, CSV, TXT) |
| Preço | Preço justo com insumos, mão de obra, despesas fixas e lucro |
| Conquista | Plano de Conquista: objetivo vira meta de vendas |
| Registros | Entradas, saídas e saldo por dia, gastos por categoria e download em .csv |
| Passaporte | Passaporte Financeiro em PDF, compartilhado só com autorização |

## Como rodar

É um único arquivo HTML, em JavaScript puro e sem build. Abra o `index.html` no navegador.
Conta de demonstração: botão **Entrar como Cida** (dados fictícios).

Alguns recursos usam a plataforma de artifacts do Claude e funcionam completos só no link publicado: ditado por voz, Mentora com IA e download do PDF. Fora dela, a Mentora responde por regras.

## Versão web com Firebase e back-end em Java

```
navegador ── Firebase Hosting (web/) ──► site
    ├── Render (plano gratuito): backend/ (Java 21, Spring Boot)
    │        └── Claude (Mentora com IA, opcional: só se houver chave)
    ├── Firebase Authentication (login por e-mail e senha)
    └── Cloud Firestore (users/{uid}: o caderninho de cada empreendedora)
```

| Pasta ou arquivo | O que é |
| --- | --- |
| `index.html` | O site. É o mesmo arquivo publicado no Claude |
| `web/` | Arquivos extras da versão web: configuração do Firebase, login e banco (`fb.js`) e substitutos dos recursos do Claude (`compat.js`) |
| `scripts/build-web.mjs` | Gera `web/index.html` a partir do `index.html` |
| `backend/` | API em Java 21 com Spring Boot: `POST /api/mentora` (exige login) e `GET /api/health` |
| `firestore.rules` | Cada usuária só lê e grava o próprio documento |
| `.github/workflows/deploy.yml` | Publica o site a cada push na `main` e compila o back-end |

### Como publicar

1. No [console do Firebase](https://console.firebase.google.com), crie o projeto `caderninho-ela-cred`. Depois ative Authentication (E-mail/senha) e Firestore (região `southamerica-east1`).
2. Cole o `firebaseConfig` do app Web em `web/firebase-config.js`.
3. Publique as regras: `firebase deploy --only firestore:rules`.
4. Site: `firebase deploy --only hosting`, ou automático pelo GitHub Actions com o segredo `FIREBASE_SERVICE_ACCOUNT`.
5. Back-end no [Render](https://render.com), plano gratuito e sem cartão: New > Blueprint > este repositório (usa o `render.yaml`). Depois copie o endereço do serviço (ex.: `https://caderninho-api.onrender.com`) para `window.API_URL` em `web/firebase-config.js`.
   - No plano gratuito, o serviço dorme após uns 15 minutos sem uso, e a primeira chamada leva cerca de 1 minuto. Abra `/api/health` antes de uma apresentação.
   - A API confere o token de login do Firebase em cada chamada, só com o ID do projeto (sem arquivo de credencial).
   - A IA é opcional e paga por uso. Sem `ANTHROPIC_API_KEY`, a API responde "ia-desligada" e o site usa as dicas prontas.

Tudo isso cabe no plano gratuito do Firebase (Spark). Sem o back-end, o site funciona igual, e a Mentora responde por regras. A conta de demonstração da Cida continua só no navegador.

## Dados e privacidade

- A Cida e todos os números são fictícios.
- No link do Claude, os dados ficam só no navegador. Na versão web, cada conta fica no Firestore, protegida pelas regras. O extrato é sempre lido no próprio aparelho.
- O Passaporte não é promessa de crédito: é documentação complementar.

## Uso de IA

O código, os cálculos e os textos foram feitos com apoio do Claude (Anthropic). A equipe revisou e responde pelo conteúdo.

## Créditos

jsPDF (MIT), SheetJS (Apache 2.0), PDF.js (Apache 2.0), fontes Figtree e Kalam (SIL OFL). As bibliotecas são carregadas por CDN.
