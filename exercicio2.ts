import readlinesync from 'readline-sync';
import { Stack } from "./Stack";
 
const pilha = new Stack<string>();

let opcao = -1;

while(opcao !== 0){

    console.log("********************************************");
    console.log("1 - Adicionar Livro na Pilha");
    console.log("2 - Listar todos os Livros");
    console.log("3 - Retirar Livro da Pilha");
    console.log("0 - Sair");
    console.log("********************************************");

    opcao = readlinesync.questionInt("Entre com a opção desejada: ");

    if(opcao === 1){
        const nome = readlinesync.question("Digite o nome do livro: ");
        pilha.push(nome);

        console.log("\nLivro adicionado!");
    }
    else if(opcao === 2){
        console.log("\nLivros na pilha:");
        pilha.printStack();
    }
    else if(opcao === 3){
        if(pilha.isEmpty()){
            console.log("\nA pilha está vazia!");
        }else{
            const livro = pilha.pop();
            console.log(`\nLivro retirado: ${livro}`);
        }
    }
    else if(opcao === 0){
        console.log("\nPrograma finalizado.");
    }
    else{
        console.log("\nOpção inválida!");
    }
}