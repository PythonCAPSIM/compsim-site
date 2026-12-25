# COMPSIM Treinamento

Site em React e Vite. O assistente consulta a base local, sem API externa. As perguntas e respostas personalizadas ficam em perguntas-respostas.json.

```sh
npm ci
npm run dev
```

Para o canal de revisão do Firebase, veja GUIA-PREVIA.md. O repositório não executa deploy automático. O build de Hosting usa npm run build:firebase-preview. firebase.json configura o canal de revisão; firebase.producao.json configura a publicação manual sem a instrução de não indexar.
