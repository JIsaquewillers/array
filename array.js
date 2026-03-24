//variáveis
let nome = "Sandro"

//array / coleção de valores
let colecaoAlunos = new Array('isaque','maman','thomas');
let colecaoAlunos2 = ['brayan','samuel','enrico'];

let nomeAluno = prompt('digite o nome de um aluno')
//array.push(valor que vai entrar no array)
colecaoAlunos2.push(nomeAluno);


//pergunta para o usuário um número
let posicao = prompt('digite um nnúmero de 0 a 3');

//mostra na tela
console.log(colecaoAlunos[posicao]);
console.log(colecaoAlunos2);

////////////////////////////


let produtos = new Array('suco','computador','bife','ps5','chocolate','lapis','caderno','fogão','martelo','peixe')
console.log(produtos)


//pedir 3 nomes de alunos e add no array colecaoAlunos2
//Escrever no console o nome de todos

let nomeAluno2 = prompt('digite o nome de um aluno:')
colecaoAlunos2.push(nomeAluno2);

let nomeAluno3 = prompt('digite o nome de outro aluno')
colecaoAlunos2.push(nomeAluno3);

let nomeAluno4 = prompt('digite mais um nome de outro aluno:')
colecaoAlunos2.push(nomeAluno4);

//
console.log(colecaoAlunos2);




//cria o array vazio
let colecaoAlunos3 = new Array();
//estrutura de repetição = PARA
//index = computador ; comparação
for(let index = 0; index <28; index++){
    //pergunta o nome 
    let perguntaNome = prompt('digite o nome do aluno')
    // adiciona o valor no array
    colecaoAlunos3.push(perguntaNome);
}
//mostra o array no console
console.log(colecaoAlunos3)




//estutura complexa
const colecaoAlunos4 = [
    {
        //atributo-característica : valor,
        //valores com mais de um valor dentro se chama objetos
        nome:"Jurandir silva",
        idade:16,
        altura:1.75,
        foto: "./fotos/jurandir.png",
        observacao:"aluno participativo"
    },
    {
        nome:"arthur",
        idade:16,
        altura:1.81,
        foto: "./fotos/arthur.png",
        observacao:"aluno pontual "
    },
    {
        nome:"davi",
        idade:17,
        altura:1.69,
        foto: "./fotos/davi.png",
        observacao:"aluno atrasado"
    },
    {
        nome:"pedro",
        idade:17,
        altura:1.98,
        foto: "./fotos/pedro.png",
        observacao:"aluno ruim"
    }
]
console.log(colecaoAlunos4)
console.log(colecaoAlunos4[0].nome);

//criar for para listar todos os nomes de alunos

for(let index = 0; index <= 1;index++){
    console.log(colecaoAlunos4[index].nome);
}