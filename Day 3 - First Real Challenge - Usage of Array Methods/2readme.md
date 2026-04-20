# Desafio: Agregador de Inteligência de Usuários

O objetivo é criar uma ferramenta que gere um relatório de engajamento para uma lista de usuários, buscando dados de perfil, álbuns e postagens simultaneamente para otimizar o tempo de carregamento.

## Regras T�cnicas

- **Paralelismo obrigat�rio**: dispare as requisições de perfil, álbuns e posts ao mesmo tempo usando `Promise.all()`. Isso pode reduzir o tempo total de execução em até 30-40%.
- **Tratamento de erros de API**: o `fetch()` não rejeita a promessa em erros de status como `404` ou `500`. Verifique `response.ok` e lance um erro manualmente quando for `false`.
- **Resiliência**: utilize blocos `try/catch` para capturar falhas de rede (como queda de internet) ou erros de processamento de JSON. Se um usuário específico falhar, o script deve reportar o erro para ele, mas continuar processando os outros IDs.

## Endpoints (JSONPlaceholder)

- Perfil: `https://jsonplaceholder.typicode.com/users/{id}`
- Álbuns: `https://jsonplaceholder.typicode.com/users/{id}/albums`
- Posts: `https://jsonplaceholder.typicode.com/users/{id}/posts`
- Comentários: `https://jsonplaceholder.typicode.com/posts/{postId}/comments`

## Fluxo L�gico

1. Receber um array de IDs.
2. Para cada ID, buscar Perfil, Álbuns e Posts em paralelo.
3. Pegar os 2 primeiros posts de cada usuário.
4. Para cada um desses posts, buscar os comentários associados.
5. Retornar um objeto formatado com:
   - nome do usuário
   - total de álbuns
   - lista de posts com a contagem de comentários
