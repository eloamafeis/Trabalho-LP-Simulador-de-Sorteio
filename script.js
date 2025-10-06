
let sorteados = []; // guarda os números sorteados

function validar(inicio, fim, quantidade) 
{
  if (inicio >= fim) {
    alert("O início deve ser menor que o fim.");
    return false;
  }
  if (quantidade > (fim - inicio + 1)) {
    alert("Quantidade maior que o intervalo.");
    return false;
  }
  return true;
}
/*
 Essa função verifica se os valores digitados pelo usuário fazem sentido.
Se o número inicial for maior ou igual ao final - mostra um alerta.
Se quiser sortear mais números do que o intervalo permite - alerta também.
Se estiver tudo certo - devolve true.
 */

        function gerarAleatorio(inicio, fim) {
  return Math.floor(Math.random() * (fim - inicio + 1)) + inicio;
}
/*  Gera um número aleatório entre o valor inicial e o final.
Math.random() cria um número decimal aleatório. */
function sortear() {
  let inicio = parseInt(document.getElementById("inicio").value);
  let fim = parseInt(document.getElementById("fim").value);
  let qtd = parseInt(document.getElementById("quantidade").value);

  if (!validar(inicio, fim, qtd)) return;

  if (sorteados.length < qtd) {
    let numero = gerarAleatorio(inicio, fim);

    // find() - verifica se o número já saiu
    let repetido = sorteados.find(n => n === numero);

    if (!repetido) {
      sorteados.push(numero);

      // filter() - remove repetidos (garantia extra)
      sorteados = sorteados.filter((n, i, self) => self.indexOf(n) === i);

      //  Aqui muda: junta os números com vírgula e espaço
      let exibicao = sorteados.join(", ");
      document.getElementById("resultados").textContent = exibicao;
      

    } else {
      sortear(); // tenta outro se repetir
    }

  } else {
    alert("Todos os números já foram sorteados!");
  }
}

function reiniciar() {
  sorteados = [];
  document.getElementById("resultados").textContent = "";
}