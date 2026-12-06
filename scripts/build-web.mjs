// Gera web/index.html a partir do index.html da raiz (a mesma versão publicada no Claude),
// ligando os arquivos do Firebase antes do script principal.
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync('index.html', 'utf8');
const tags = '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<script src="/firebase-config.js"></script>\n<script src="/compat.js"></script>\n<script type="module" src="/fb.js"></script>\n';
const i = src.lastIndexOf('\n<script>');
if (i < 0) throw new Error('script principal não encontrado');
writeFileSync('web/index.html', src.slice(0, i + 1) + tags + src.slice(i + 1));
console.log('web/index.html gerado');
