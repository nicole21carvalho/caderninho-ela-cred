# Caderninho Ela Cred

> Seu caderninho de vendas, que vira seu Passaporte Financeiro.

Protótipo da equipe **HexaCred** ("Seis mulheres, infinitas possibilidades") para o **Hackathon Conectadas** (Brasília, dezembro de 2026), desafio **Crédito sem Barreiras**.

O Caderninho organiza o dinheiro de quem empreende em casa e transforma o dia a dia em um **Passaporte Financeiro**, sem exigir CNPJ nem conta em banco. O crédito é opcional, e o uso é gratuito.

## Links

| | |
| --- | --- |
| Versão web (login e banco de dados) | https://caderninho-ela-cred.web.app |
| Protótipo no Claude | https://claude.ai/artifact/RXzYKxVmgMj6EMzzNZ1XjX |
| Ficha da Solução (Anexo I) | [docs/ficha/anexo-i-ficha-da-solucao.pdf](docs/ficha/anexo-i-ficha-da-solucao.pdf) |
| Ficha detalhada | [docs/ficha/ficha-da-solucao-detalhada.pdf](docs/ficha/ficha-da-solucao-detalhada.pdf) |

**Demo:** clique em **Entrar como Cida (conta de demonstração)**. A Cida e todos os números são fictícios.

## Sumário

- [O problema](#o-problema)
- [O que o site faz](#o-que-o-site-faz)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Como rodar](#como-rodar)
- [Arquitetura da versão web](#arquitetura-da-versão-web)
- [Como publicar](#como-publicar)
- [Dados e privacidade](#dados-e-privacidade)
- [Uso de IA e créditos](#uso-de-ia-e-créditos)

## O problema

A mulher que empreende em casa mistura o dinheiro da família e do negócio, não sabe o lucro real e não tem como comprovar a própria atividade. Sem histórico, o crédito é negado ou sai caro: o rotativo do cartão chegou a 428,3% ao ano (Banco Central, mar/2026).

## O que o site faz

| Tela | O que faz |
| --- | --- |
| Login e diagnóstico | Cadastro sem CNPJ e diagnóstico inicial de 6 perguntas |
| Início | Caixa do negócio e da casa, medidor de preparação para o crédito (0 a 1000), atalhos e mentora |
| Primeiros passos | Tour guiado de 4 passos, com botão Ouvir |
| Anotar | Vendas e gastos por texto ou voz, anexo, foto do comprovante e leitura do extrato do banco (PDF, Excel, OFX, CSV, TXT) |
| Preço | Preço justo com insumos, mão de obra, despesas fixas e lucro |
| Conquista | Plano de Conquista: um objetivo vira meta de vendas, com o custo unitário vindo da aba Preço |
| Registros | Entradas, saídas e saldo por dia, gastos por categoria e download em .csv |
| Passaporte | Passaporte Financeiro em PDF, compartilhado só com autorização |
| Cursos | Se capacite gratuitamente: agenda de exemplo com cursos gratuitos de parceiros |

Acessibilidade: tema claro e escuro, ajuste de fonte, alto contraste, leitura em voz alta, navegação por teclado e menu inferior no celular.

## Estrutura do repositório

```
.
├── site/
│   └── index.html              O site completo (HTML, CSS e JS puro). É o mesmo arquivo publicado no Claude
├── web/                        Versão web publicada no Firebase Hosting
│   ├── firebase-config.js      Configuração pública do projeto Firebase
│   ├── fb.js                   Login (Authentication) e dados de cada conta (Firestore)
│   ├── compat.js               Substitui recursos do Claude: download, ditado e Mentora
│   └── icons/                  Favicon e ícones para celular
├── backend/                    API em Java 21 com Spring Boot (Mentora)
├── scripts/
│   └── build-web.mjs           Gera web/index.html a partir de site/index.html
├── docs/
│   └── ficha/                  Ficha da Solução (Anexo I) e ficha detalhada
├── firebase.json               Configuração do Hosting e do Firestore
├── firestore.rules             Cada usuária só lê e grava o próprio documento
├── render.yaml                 Publicação gratuita do back-end no Render
└── .github/workflows/
    └── deploy.yml              Publica o site a cada push na main e compila o back-end
```

## Como rodar

**Site:** abra `site/index.html` no navegador. Não precisa de build nem de servidor.

**Versão web localmente:**

```bash
node scripts/build-web.mjs        # gera web/index.html
npx firebase-tools serve --only hosting
```

**Back-end:**

```bash
cd backend
mvn spring-boot:run               # http://localhost:8080/api/health
```

## Arquitetura da versão web

```
navegador ── Firebase Hosting (web/) ──► site
    ├── Firebase Authentication       login por e-mail e senha
    ├── Cloud Firestore               users/{uid}: o caderninho de cada empreendedora
    └── Render (plano gratuito)       backend/: POST /api/mentora (exige login), GET /api/health
             └── Claude               Mentora com IA, opcional (só com ANTHROPIC_API_KEY)
```

Tudo cabe nos planos gratuitos. Sem o back-end, o site funciona igual, e a Mentora responde com dicas prontas.

## Como publicar

1. **Firebase (plano Spark):** projeto `caderninho-ela-cred`, com Authentication (e-mail e senha) e Firestore em `southamerica-east1`. As regras estão em `firestore.rules`.
2. **Site:** cada push na `main` publica pelo GitHub Actions, usando o segredo `FIREBASE_SERVICE_ACCOUNT`. Para publicar à mão: `firebase deploy --only hosting`.
3. **Back-end (opcional):** no [Render](https://render.com), New > Blueprint > este repositório. Depois coloque o endereço do serviço em `window.API_URL`, no arquivo `web/firebase-config.js`.
   - No plano gratuito, o serviço dorme depois de uns 15 minutos sem uso, e a primeira chamada leva cerca de 1 minuto.
   - A API confere o token de login do Firebase em cada chamada.
   - A IA é paga por uso. Sem `ANTHROPIC_API_KEY`, a API responde "ia-desligada".
4. **Protótipo no Claude:** publique o arquivo `site/index.html`.

## Dados e privacidade

- Só dados fictícios ou públicos.
- No link do Claude, os dados ficam só no navegador. Na versão web, cada conta fica no Firestore, protegida pelas regras. O extrato é sempre lido no próprio aparelho.
- O Passaporte não é promessa de crédito: é documentação complementar, compartilhada só com autorização.

## Uso de IA e créditos

- **Claude (Anthropic):** apoio na criação do código, dos cálculos e dos textos. A equipe revisou e responde pelo conteúdo.
- **ChatGPT (OpenAI):** organização da apresentação.
- **Mentora com IA (Claude):** responde dúvidas com base nos números da empreendedora.
- O Plano de Conquista, o preço e o Passaporte são calculados por fórmulas, sem IA.

Bibliotecas: jsPDF (MIT), SheetJS (Apache 2.0) e PDF.js (Apache 2.0), carregadas por CDN. Fontes: Figtree e Kalam (SIL OFL). Firebase (Google) e Spring Boot (Apache 2.0).
