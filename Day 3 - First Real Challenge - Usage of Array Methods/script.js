const ids = [1, 2, 3]; /* Array de ID's para serem requeridas */
const searchBtn = document.querySelector("#btn-search");
const text = document.querySelector("#text-box");

async function searchUser() {
    try {
        /* Se cria uma requisição assíncrona, onde a mesma espera todos as promessas serem entregues para seguir */
        const respostas = await Promise.all(
            /* Para cada ID dentro do array, ele cria uma constante que é uma promise.all */
            ids.map(async (id) => {
                /* Aqui, são criadas as requisiões para cada ID do array. E as promessas são armazenadas nas constantes específicas */
                const [profileResponse, albumResponse, postResponse] = await Promise.all([
                    fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
                    fetch(`https://jsonplaceholder.typicode.com/users/${id}/albums`),
                    fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`),
                ]);
                /* Aqui, as requisições são atribuídas à constantes como objetos e traduzidas em .json(); */
                const perfil = await profileResponse.json();
                const album = await albumResponse.json();
                const post = await postResponse.json();

                /* Utiliza os posts que foram pegos na requisição e os limita apenas para o primeiro e o segundo. 0 e 1*/
                const firstposts = post.slice(0,2);

                /* Formata os primeiros posts pegos acima, fazendo outro fetch que pega os posts por postID, 
                não pelo ID do usuário visto que os posts do usuário já foram pegos no fetch acima */

                const postFormatted = await Promise.all(
                    /* Esse .map diz: Para cada postagem de firstposts, faça fetch da ID dessa postagem */
                    firstposts.map(async postagem => {
                        const resposta = await fetch(`https://jsonplaceholder.typicode.com/posts/${postagem.id}/comments`);
                        const comentarios = await resposta.json();

                    /* E então, como retorno do array criado pelo map, titulo, e total de comentários do postID específico */

                        return{
                            titulo: postagem.title,
                            totalComentarios: comentarios.length
                        }
                    })
                )

                /* Retorno do .map do ids. Aqui é objeto com 3 arrays, onde eles possuem todas as
                informações de cada ID presente no array ID. */
                
                return {
                    perfil,
                    album,
                    postFormatted
                };
            }))
            console.log(respostas); /* Linha para debug */

            /* Aqui é a finalização. Após a criação de vários arrays com o .map e tudo. 
            Ele altera o conteúdo do texto da div criada no HTML para ser as informações
            adquiridas dos .map do ids, e do firstposts.map */

            text.textContent = respostas.map(usuario => `
            ID do usuário: ${usuario.perfil.id}
            Nome: ${usuario.perfil.name}
            Álbuns: ${usuario.album.length}
            Posts mais recentes (2): ${usuario.postFormatted.map(post => `
            Título do post: ${post.titulo}
            Quantidade de comentário do post: ${post.totalComentarios}`).join(`\n`)}`).join(`\n-------//-------`)
            
        /* Pega os erros possíveis de requisição e manda a mensagem de erro */
    } catch (error) {
        text.textContent = `Vish... Algo deu MUITO errado, meu chapinha!
        A mensagem de erro é: ${error.message};`
    }
}

searchBtn.addEventListener('click', searchUser);


/* Aqui, eu acesso a constante resposta. Está qual, é um objeto que contém arrays com as informações de cada ID. */
/* text.textContent = `Informações do usuário com ID: ${respostas[1].perfil.id}
Nome: ${respostas[1].perfil.name}
Album: ${respostas[1].album.length}
Posts: ${respostas[1].post.length}` */