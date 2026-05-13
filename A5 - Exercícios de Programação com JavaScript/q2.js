// Q2 – Apesar de ser um conceito antigo e com alternativas 
// mais familiares a programadores de linguagens orientadas a 
// objeto como Java ou Python, é comum ainda encontrar código 
// JavaScript que usa funções construtoras.
// Sendo assim, crie uma função construtora Pessoa(nome, idade)
// que cria objetos com as propriedades nome, idade 
// e um método apresentar() 
// que retorna "Olá, meu nome é [nome] e tenho [idade] anos". 
// Instancie duas pessoas e exiba suas apresentações.
// node .\q2.js --> pra rodar
function Pessoa(nome,idade){ // essa é a tal da função construtora, ela se assemelha a uma classe. ela serve para criar objetos de forma automática
    this.nome = nome; // o this  significa 'esse' em português, então já é autoexplicativo
    this.idade = idade;
    this.apresentar = function(){ // o método apresentar aí
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos`;
    }
}

let pessoa_n_1= new Pessoa('Cami',18);
let pessoa_n_2= new Pessoa('Lipinho',18);
console.log(pessoa_n_1.apresentar());// aqui faz aparecer no terminal
console.log(pessoa_n_2.apresentar());