class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return "Infantil";
        } else if (this.idade >= 12 && this.idade <= 13) {
            return "Juvenil";
        } else if (this.idade >= 14 && this.idade <= 15) {
            return "Intermediário";
        } else if (this.idade >= 16 && this.idade <= 30) {
            return "Adulto";
        } else {
            return "Sem categoria";
        }
    }

    calculaIMC() {
        return this.peso / (this.altura * this.altura);
    }

    calculaMediaValida() {
        // Ordena as notas em ordem crescente
        let notasOrdenadas = this.notas.slice().sort(function(a, b) {
            return a - b;
        });
        
        // Descarta a menor e a maior nota
        let notasValidas = notasOrdenadas.slice(1, 4);
        
        // Calcula a média das notas válidas
        let soma = notasValidas.reduce(function(total, nota) {
            return total + nota;
        }, 0);
        
        return soma / notasValidas.length;
    }

    obtemNomeAtleta() {
        return this.nome;
    }

    obtemIdadeAtleta() {
        return this.idade;
    }

    obtemPesoAtleta() {
        return this.peso;
    }

    obtemAlturaAtleta() {
        return this.altura;
    }

    obtemNotasAtleta() {
        return this.notas.join(',');
    }

    obtemCategoria() {
        return this.calculaCategoria();
    }

    obtemIMC() {
        return this.calculaIMC();
    }

    obtemMediaValida() {
        return this.calculaMediaValida();
    }
}

// Exemplo de uso
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

// Exibindo os resultados
console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.obtemAlturaAtleta()}`);
console.log(`Notas: ${atleta.obtemNotasAtleta()}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);

// Teste com outros atletas
console.log("\n--- Teste com outros atletas ---");

const atleta2 = new Atleta("Maria Silva", 12, 45, 1.55, [8, 9, 9.5, 8.5, 10]);
console.log(`\nNome: ${atleta2.obtemNomeAtleta()}`);
console.log(`Categoria: ${atleta2.obtemCategoria()}`);
console.log(`IMC: ${atleta2.obtemIMC().toFixed(2)}`);
console.log(`Média válida: ${atleta2.obtemMediaValida().toFixed(2)}`);

const atleta3 = new Atleta("João Santos", 8, 40, 1.40, [7, 8, 9, 10, 9.5]);
console.log(`\nNome: ${atleta3.obtemNomeAtleta()}`);
console.log(`Categoria: ${atleta3.obtemCategoria()}`);
console.log(`IMC: ${atleta3.obtemIMC().toFixed(2)}`);
console.log(`Média válida: ${atleta3.obtemMediaValida().toFixed(2)}`);