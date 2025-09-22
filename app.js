alert('Boas vindas ao jogo do número secreto');
let numeroSecreto = parseInt(Math.random() * 30 + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

while (chute != numeroSecreto) {
    chute = prompt('Escolha um número entre 1 e 30');


        if (chute == numeroSecreto) {
            break;
        } else {
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        tentativas++;
    }

}

let palavraTenta = tentativas > 1 ? 'tentativas' : 'tentativa'

alert (`Parabéns você conseguiu acertar o número secreto ${numeroSecreto} em ${tentativas} ${palavraTenta}`);