# Teste do assistente COMPSIM no Firebase

O pacote contém o site compilado em dist-firebase-preview e a base de conhecimento em knowledge.mjs. O navegador resolve as perguntas usando essa base sem uma API externa.

Extraia o ZIP. Abra o PowerShell na pasta que contém firebase.json. Com a mesma conta Firebase já autenticada, execute:

```powershell
npx firebase-tools hosting:channel:deploy revisao --project compsim-treinamento --expires 7d
```

Use a URL do canal apresentada pelo terminal. Experimente uma pergunta sobre rodadas, uma sobre custos de contratação, uma sobre Capstone e uma fora do escopo. Confira os controles de fechar e limpar. O link de e-mail abre um rascunho para revisão e envio pelo visitante.

Para editar as respostas, altere knowledge.mjs e rode npm ci e npm run build:firebase-preview antes de atualizar o canal de revisão. A implantação usa apenas o endereço temporário do Firebase.

## Acrescentar perguntas e respostas

Abra perguntas-respostas.json no Bloco de Notas ou no Visual Studio Code. Duplique um item, edite a pergunta principal, as variações e a resposta. Separe os itens com vírgula e mantenha as aspas duplas do JSON. As variações são maneiras completas de fazer a mesma pergunta. Maiúsculas, acentos e pontuação são ignorados na comparação. Uma pergunta cadastrada tem prioridade sobre as respostas gerais, mas não é necessário duplicá-la em variações se só mudar a pontuação.

Depois de salvar, execute npm ci e npm run build:firebase-preview, e atualize o canal com o comando acima. O conteúdo é entregue ao navegador, então use somente informações que possam aparecer no site.
