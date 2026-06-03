# Chat App (sem banco de dados)

Versão simples de chat que funciona em memória (sem banco). Usuários que abrirem a página se conectam e conversam com quem estiver online.

Instalação e execução:

```bash
cd "caminho/para/chat-app"
npm install
npm start
```

Abra no navegador:

http://localhost:3000

Observações:
- Os usuários são mantidos em memória apenas enquanto o servidor está rodando.
- Não há persistência; ao reiniciar o servidor as conversas e lista de usuários se perdem.
- Para desenvolvimento automático, use `npm run dev` (requer nodemon).
