
const { MongoClient } = require('mongodb');


const readline = require('readline');


const uri = "mongodb+srv://gjoaovitor2404_db_user:DvI3nrSZeJRm8kWk@cluster0.qecf0aq.mongodb.net/";


const client = new MongoClient(uri);


const rl = readline.createInterface({
  input: process.stdin, // Entrada (teclado)
  output: process.stdout // Saída (terminal)
});

async function main() {
  try {
    await client.connect();
    console.log("Conectado ao MongoDB Atlas!");

    // Especifica o db 'supermercadoDB'
    const db = client.db("supermercadoDB");

    // Seleciona a coleção 'produtos'
    const produtos = db.collection("produtos");

    // Função interna para o usuário dentro da função principal
    function menu() {
      console.log("\n=== MENU ===");// Consolelog exibe o menu 
      console.log("1. Listar produtos");    
      console.log("2. Adicionar produto"); 
      console.log("3. Remover produto");  
      console.log("4. Sair");   

      // Lê a opção escolhida pelo usuário
      rl.question("Escolha uma opção: ", async (opcao) => {
        switch(opcao) {

          case "1":
            // Caso 1
            const lista = await produtos.find().toArray();
            console.log("\nProdutos no estoque:");
            console.table(lista); // Exibe os produtos em formato de tabela
            menu(); // Volta ao menu
            break; // Cancela

          case "2":
            // Caso 2
            rl.question("Nome do produto: ", (nome) => {
              // Pergunta o preço do produto
              rl.question("Preço do produto: ", (preco) => {
                // Pergunta a quantidade do produto
                rl.question("Quantidade: ", async (quantidade) => {
                  // Insere um novo documento na coleção 'produtos'
                  await produtos.insertOne({
                    nome,                       // Nome do produto
                    preco: parseFloat(preco),   // Converte o preço para número decimal
                    quantidade: parseInt(quantidade) // Converte a quantidade para número inteiro
                  });
                  console.log(`Produto "${nome}" adicionado!`); // Consolelog para confirmar
                  menu(); // Volta ao menu
                });
              });
            });
            break; // Cancela

          case "3": //
            // caso 3
            rl.question("Nome do produto a remover: ", async (nomeRemover) => {
              // Remove o primeiro documento que tenha o nome informado
              const resultado = await produtos.deleteOne({ nome: nomeRemover });
              if (resultado.deletedCount > 0) {
                console.log(`Produto "${nomeRemover}" removido!`);
              } else {
                console.log(`Produto "${nomeRemover}" não encontrado.`);
              }
              menu(); // Volta ao menu
            });
            break;

          case "4": // caso 4
            console.log("Saindo..."); //Consolelog pra dizer que acabou
            rl.close();       // acaba aqui
            await client.close(); // acaba aqui
            break;

          default: // caso a opção digitada não seja válida
            console.log("Opção inválida!");
            menu(); // volta para o menu
        }
      });
    }

    menu(); // chama a função pro sistema funcionar no terminal

  } catch (err) { // Captura erros que ocorrerem durante a execução
    console.error(err);
    rl.close();       // Fecha o readline caso haja erro
    await client.close(); // Fecha a conexão com o MongoDB
  }
}

// chama a funçãodo sistema todo
main();

