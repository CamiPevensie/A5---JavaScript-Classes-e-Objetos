// Q3 – Funções construtoras são um pouco feias, 
// porém mais feio do que elas é criar objetos usando 
// protótipos. Mas você também precisa saber que isso existe,
//  pois pode se deparar com código escrito assim. 
// Então crie um objeto protótipo animalProto com as 
// propriedades grupo e um método descrever() que retorna 
// "Este(a) é um(a) [grupo]". 
// Em seguida, use Object.create() para criar dois objetos: 
// um peba com grupo = "mamífero" e uma arribaca com 
// grupo = "ave". Chame o método descrever() para cada um.

const animalProto = { // cria-se o objeto protótipo
    descrever(){ // método descrever aqui
        return `Este(a) é um(a) ${this.grupo}`;
    }
}

//vou deixar peba e arribaca mermo kkkk
let peba = Object.create(animalProto); // cria o objeto peba
peba.grupo = 'mamífero'; // coloca o peba no grupo dos mamíferozinhos
//agr fazer o mesmo com a arribaca
let arribaca = Object.create(animalProto);
arribaca.gtrupo = 'ave';

//os pritzinhos
console.log(peba.descrever()); 
console.log(arribaca.descrever()); 

//preferi do jeito anterior :,)