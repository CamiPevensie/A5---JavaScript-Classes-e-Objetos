// Q6 – Crie uma classe ContaBancaria com:
// Uma propriedade privada #saldo (inicializada em 0)
// Um método get para o saldo que retorna o valor formatado como "R$ X,XX".
// Um método set para o saldo que só permite valores não negativos (lança erro se negativo).
// Teste: deposite 100 reais, tente definir saldo negativo e veja o comportamento.

class ContaBancaria{
    #saldo = 0;
    get saldo(){ //lê o valor
        return `R$ ${this.#saldo.toFixed(2)}`; // o toFixed deixa decimais, como pus (2) ele deixa 2
    }
    set saldo(valor){ //muda o valor
        if(valor<0){
            throw new Error('E esse saldo negativo, rapá? Pode não!');
        }
        this.#saldo = valor; //Saldo atualizado
    }
}

let conta1 = new ContaBancaria();
conta1.saldo = 100;
console.log(conta1.saldo); // R$ 100,00

try{ // o try serve para tentar ececutar um código que talvez dê erro
    conta1.saldo = -12; // Saldo negativo aí
} catch (error) { // o catch tem que dar seus pulos pra lidar com o erro
    console.error(error.message);
}