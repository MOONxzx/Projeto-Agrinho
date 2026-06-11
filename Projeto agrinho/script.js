function scrollToSection(){

    document.getElementById("sobre")
    .scrollIntoView({
      behavior:"smooth"
    });
  
  }
  
  /* DARK MODE */
  
  const darkBtn =
  document.getElementById("darkBtn");
  
  darkBtn.addEventListener("click",()=>{
  
    document.body.classList.toggle("dark");
  
  });
  
  /* CONTADOR */
  
  let moedas = 50;
let mudas = 0;
let pontosAmbientais = 0;

const terreno =
document.getElementById("terreno");

function atualizarPainel(){

    document.getElementById("moedas")
    .innerHTML = moedas;

    document.getElementById("mudas")
    .innerHTML = mudas;

    document.getElementById("pontos")
    .innerHTML = pontosAmbientais;

}

function comprarMuda(){

    if(moedas < 10){

        alert(
        "Você não tem moedas suficientes!"
        );

        return;
    }

    moedas -= 10;

    mudas++;

    atualizarPainel();

}

terreno.addEventListener("click",(evento)=>{

    if(mudas <= 0){

        alert(
        "Compre uma muda primeiro!"
        );

        return;
    }

    mudas--;

    atualizarPainel();

    const muda =
    document.createElement("div");

    muda.classList.add("muda");

    muda.innerHTML = "🌱";

    const x =
    evento.offsetX;

    const y =
    evento.offsetY;

    muda.style.left =
    x + "px";

    muda.style.top =
    y + "px";

    terreno.appendChild(muda);

    setTimeout(()=>{

      muda.classList.remove("muda");
  
      muda.classList.add("arvore");
  
      muda.innerHTML = "🌳";
  
      pontosAmbientais += 10;
  
      moedas += 15;
  
      atualizarPainel();
  
      verificarVitoria();
  
  },3000);

});

function verificarVitoria(){

    if(pontosAmbientais >= 100){

        document.getElementById(
        "mensagemFinal"
        ).innerHTML =

        "🎉 Parabéns! Você criou uma floresta sustentável!";

    }

}

atualizarPainel();
  
  /* QUIZ */
  
  const perguntas = [
  
  {
    pergunta:
    "Qual dessas energias é renovável?",
  
    respostas:[
      "Petróleo",
      "Carvão",
      "Energia Solar",
      "Gasolina"
    ],
  
    correta:2,
  
    imagem:"imagens/quiz1.jpg"
  },
  
  {
    pergunta:
    "Qual tecnologia ajuda no monitoramento das plantações?",
  
    respostas:[
      "Drone",
      "Fogão",
      "Televisão",
      "Geladeira"
    ],
  
    correta:0,
  
    imagem:"imagens/quiz2.jpg"
  },
  
  {
    pergunta:
    "O que a irrigação inteligente economiza?",
  
    respostas:[
      "Madeira",
      "Água",
      "Concreto",
      "Vidro"
    ],
  
    correta:1,
  
    imagem:"imagens/quiz3.jpg"
  },
  
  {
    pergunta:
    "Qual destas ações ajuda o meio ambiente?",
  
    respostas:[
      "Desmatamento",
      "Poluição",
      "Energia Limpa",
      "Queimada"
    ],
  
    correta:2,
  
    imagem:"imagens/quiz4.jpg"
  },
  
  {
    pergunta:
    "O que os painéis solares produzem?",
  
    respostas:[
      "Petróleo",
      "Energia Elétrica",
      "Fumaça",
      "Plástico"
    ],
  
    correta:1,
  
    imagem:"imagens/quiz5.jpg"
  }
  
  ];
  
  let perguntaAtual = 0;
  let pontos = 0;
  
  const pergunta =
  document.getElementById("pergunta");
  
  const respostas =
  document.querySelectorAll(".quiz-btn");
  
  const resultado =
  document.getElementById("resultado");
  
  const pontuacao =
  document.getElementById("pontuacao");
  
  const quizImagem =
  document.getElementById("quizImagem");
  
  function carregarPergunta(){
  
    let q = perguntas[perguntaAtual];
  
    pergunta.innerHTML = q.pergunta;
  
    quizImagem.src = q.imagem;
  
    respostas.forEach((btn,index)=>{
  
      btn.innerHTML = q.respostas[index];
  
    });
  
  }
  
  function verificarResposta(escolha){
  
    let q = perguntas[perguntaAtual];
  
    if(escolha == q.correta){
  
      resultado.innerHTML =
      "✅ Resposta correta!";
  
      pontos++;
  
    }
  
    else{
  
      resultado.innerHTML =
      "❌ Resposta errada!";
  
    }
  
    pontuacao.innerHTML =
    "Pontos: " + pontos;
  
    perguntaAtual++;
  
    if(perguntaAtual < perguntas.length){
  
      setTimeout(()=>{
  
        resultado.innerHTML = "";
  
        carregarPergunta();
  
      },1500);
  
    }
  
    else{
  
      setTimeout(()=>{
  
        document.querySelector(".quiz-box")
        .innerHTML =
  
        `
        <h1>Quiz Finalizado!</h1>
  
        <h2>Você fez ${pontos} pontos!</h2>
        `;
  
      },1500);
  
    }
  
  }
  
  carregarPergunta();
  function gerarMoeda(arvore){

    moedas++;

    atualizarPainel();

    const moedaVisual =
    document.createElement("div");

    moedaVisual.classList.add(
    "moeda-animada"
    );

    moedaVisual.innerHTML = "🪙";

    moedaVisual.style.left =
    arvore.style.left;

    moedaVisual.style.top =
    arvore.style.top;

    terreno.appendChild(
    moedaVisual
    );

    setTimeout(()=>{

        moedaVisual.remove();

    },2000);

}