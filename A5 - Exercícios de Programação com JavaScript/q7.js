// Q7 – Crie uma classe base Animal com propriedade nome e método falar() 
// que retorna "[nome] emitiu um som.". 
// Em seguida, crie uma classe Cachorro que herda de Animal, chama super no construtor 
// e sobrescreve o método falar() para retornar "[nome] latiu: Au au!". 
// Faça o mesmo para a classe BemTeVi. 
// Instancie um cachorro e um bem-te-vi e chame o método falar() em ambos.

class Animal{
    nome;
    constructor(nome){
        this.nome = nome;
    }
    falar(){
        return `${this.nome} emitiu um som.`;
    }
}

class Cachorro extends Animal{ // o extends é pq herda
    falar(){
        return `${this.nome} latiu: Au au!`;
    }
}
class BemTeVi extends Animal{ // o extends é pq herda
    falar(){
        return `${this.nome} cantou: bem-te-viii!`;
    }
}

const cachorro = new Cachorro('Hotdog');
console.log(cachorro.falar());
const bemTeVi = new BemTeVi('Cegueta');
console.log(bemTeVi.falar());
const coelho = new Animal('Jax');
console.log(coelho.falar()); // testando a classe Animal que é a base só pq sim kakkaka

//essa última questão foi minha favorita, talvez faça o desafio depois só pra revisar e aroveitar pra me divertir fazendo kkkk