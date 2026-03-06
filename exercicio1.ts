import readlinesync from 'readline-sync';
import { Queue } from "./Queue";
 
const fila = new Queue<string>();

let opcao = -1;

while(opcao !== 0){

    console.log("********************************************");
    console.log("1 - Adicionar Cliente na Fila");
    console.log("2 - Listar todos os Clientes");
    console.log("3 - Retirar Clientes da Fila");
    console.log("0 - Sair");
    console.log("********************************************");

    opcao = readlinesync.questionInt("Entre com a opção desejada: ");

    if(opcao === 1){
        const nome = readlinesync.question("Digite o nome do cliente: ");
        fila.enqueue(nome);

        console.log("\nCliente adicionado!");
    }
    else if(opcao === 2){
        console.log("\nClientes na fila:");
        fila.printQueue();
    }
    else if(opcao === 3){
        if(fila.isEmpty()){
            console.log("\nA fila está vazia!");
        }else{
            const cliente = fila.dequeue();
            console.log(`\nCliente chamado: ${cliente}`);
        }
    }
    else if(opcao === 0){
        console.log("\nPrograma finalizado.");
    }
    else{
        console.log("\nOpção inválida!");
    }
}