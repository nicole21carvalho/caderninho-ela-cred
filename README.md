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

## Dados e privacidade

- A Cida e todos os números são fictícios.
- Os dados ficam só no navegador (localStorage), e o extrato é lido no próprio aparelho.
- O Passaporte não é promessa de crédito: é documentação complementar.

## Uso de IA

O código, os cálculos e os textos foram feitos com apoio do Claude (Anthropic). A equipe revisou e responde pelo conteúdo.

## Créditos

jsPDF (MIT), SheetJS (Apache 2.0), PDF.js (Apache 2.0), fontes Figtree e Kalam (SIL OFL). As bibliotecas são carregadas por CDN.
