const express = require('express'); //carrega o pacote instalado e  guarda a função fornecida pelo pacote.

const app = express(); //Executa a função express() e armazena o resultado dela: a aplicação.
const books = require('./data/books');

//O método app.get() recebe 2 parametros:
//  1 - o caminho que queremos atender 
//  2 - a função que será executada quando chegar uma req GET nesse caminho.
app.get('/books', (req, res) =>{
    res.json(books);
})

// app.listen(3000) inicia um servidor HTTP que fica aguardando requisições na porta 3000.
app.listen(3000); 

