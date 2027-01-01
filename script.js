// seções e botões respectivos
const inicio = document.getElementById('inicio');
const btninicio = document.getElementById('btninicio');
const chat = document.getElementById('chat');
const btnchat = document.getElementById('btnchat');
const editor = document.getElementById('editor');
const btneditor = document.getElementById('btneditor');
const urna = document.getElementById('urna');
const btnurna = document.getElementById('btnurna');
const livro = document.getElementById('livro');
const btnlivro = document.getElementById('btnlivro');
const editordeleis = document.getElementById('noeditor');
// inicialmente, só o início fica visível 
chat.style.display = 'none';
editor.style.display = 'none';
urna.style.display = 'none';
livro.style.display = 'none';
editordeleis.style.display = 'none';
btninicio.style.display = 'none'; 
//alternar entre seções 
function mostrarinicio() {
  inicio.style.display = 'block'
  chat.style.display = 'none';
  editor.style.display = 'none';
  urna.style.display = 'none';
  livro.style.display = 'none';
  btninicio.style.display = 'none';
  btneditor.style.display = 'inline';
  btnurna.style.display = 'inline';
  btnlivro.style.display = 'inline'
  btnchat.style.display = 'inline';
};
function mostrarChat() {
  chat.style.display = 'block';
  editor.style.display = 'none';
  urna.style.display = 'none';
  livro.style.display = 'none';
  inicio.style.display = 'none';
  btninicio.style.display = 'inline';
  btneditor.style.display = 'inline';
  btnurna.style.display = 'inline';
  btnlivro.style.display = 'inline'
  btnchat.style.display = 'none';
};
function mostrarEditor(){
  editor.style.display = 'block';
  chat.style.display = 'none';
  urna.style.display = 'none';
  livro.style.display = 'none';
  inicio.style.display = 'none';
  editordeleis.style.display = 'none';
  btninicio.style.display = 'inline';
  btnchat.style.display = 'inline';
  btnurna.style.display = 'inline';
  btnlivro.style.display = 'inline'
  btneditor.style.display = 'none';
};
function mostrarUrna() {
  urna.style.display = 'block';
  chat.style.display = 'none';
  editor.style.display = 'none';
  livro.style.display = 'none';
  inicio.style.display = 'none';
  btninicio.style.display = 'inline';
  btnchat.style.display = 'inline';
  btneditor.style.display = 'inline';
  btnlivro.style.display = 'inline'
  btnurna.style.display = 'none';
};
function mostrarlivro() {
  livro.style.display = 'block';
  chat.style.display = 'none';
  editor.style.display = 'none';
  urna.style.display = 'none';
  inicio.style.display = 'none';
  btninicio.style.display = 'inline';
  btnchat.style.display = 'inline';
  btneditor.style.display = 'inline';
  btnurna.style.display = 'inline';
  btnlivro.style.display = 'none';
};
function abrirEditor(param) {
  editordeleis.style.display = 'block';
  livro.style.display = 'none';
  chat.style.display = 'none';
  editor.style.display = 'none';
  urna.style.display = 'none';
  inicio.style.display = 'none';
};
// leis do livro
const leis = [
  {nome: "lei 1",
   info: "13/13/1313",
   desc: "A implementação de novas diretrizes operacionais busca otimizar os processos vigentes, garantindo maior eficiência e alinhamento entre as áreas estratégicas."
  },
  {nome: "lei 2",
    info: "22/22/2222",
    desc: "Por meio de uma análise detalhada dos fluxos de trabalho, torna-se possível identificar oportunidades de melhoria contínua e aprimorar a entrega de resultados."
  }
];
//mostra as leis no livro
const arealeis = document.getElementsByClassName('lei');
const itemLei1= arealeis[0].children;
const itemLei2 = arealeis[1].children;
itemLei1[0].innerHTML = leis[0].nome;
itemLei1[1].innerHTML = leis[0].info;
itemLei1[2].innerHTML = leis[0].desc;
itemLei2[0].innerHTML = leis[1].nome;
itemLei2[1].innerHTML = leis[1].info;
itemLei2[2].innerHTML = leis[1].desc;
// leis da página 
const pgleis = [
{nome: "lei 1",
 info: "13/13/1313",
 desc: "A implementação de novas diretrizes operacionais busca otimizar os processos vigentes, garantindo maior eficiência e alinhamento entre as áreas estratégicas. Por meio de uma análise detalhada dos fluxos de trabalho, torna-se possível identificar oportunidades de melhoria contínua e aprimorar a entrega de resultados. A colaboração interdisciplinar desempenha um papel fundamental nesse cenário, promovendo a integração de ideias e a construção de soluções mais sólidas e adaptáveis às exigências do mercado. Assim, o acompanhamento constante dos indicadores de desempenho assegura o cumprimento das metas estabelecidas, mantendo a consistência e a qualidade em todas as etapas do projeto."
},
{nome: "lei 2",
 info: "22/22/2222",
 desc: "A implementação de novas diretrizes operacionais busca otimizar os processos vigentes, garantindo maior eficiência e alinhamento entre as áreas estratégicas. Por meio de uma análise detalhada dos fluxos de trabalho, torna-se possível identificar oportunidades de melhoria contínua e aprimorar a entrega de resultados. A colaboração interdisciplinar desempenha um papel fundamental nesse cenário, promovendo a integração de ideias e a construção de soluções mais sólidas e adaptáveis às exigências do mercado. Assim, o acompanhamento constante dos indicadores de desempenho assegura o cumprimento das metas estabelecidas, mantendo a consistência e a qualidade em todas as etapas do projeto."}
];
// mostra as leis da página 
const areapgleis = document.getElementsByClassName('pglei');
areapgleis[0].style.display = 'none';
areapgleis[1].style.display = 'none';
const itempglei1 = areapgleis[0].children;
const itempglei2 = areapgleis[1].children;
itempglei1[1].innerHTML = pgleis[0].nome;
itempglei1[2].innerHTML = pgleis[0].info;
itempglei1[3].innerHTML = pgleis[0].desc;
itempglei2[1].innerHTML = pgleis[1].nome;
itempglei2[2].innerHTML = pgleis[1].info;
itempglei2[3].innerHTML = pgleis[1].desc;
function mostrarpglei1() {
  areapgleis[0].style.display = 'block';
  livro.style.display = 'none';
};
function mostrarpglei2() {
  areapgleis[1].style.display = 'block';
  livro.style.display = 'none';
};
function voltarpglei() {
  areapgleis[0].style.display = 'none';
  areapgleis[1].style.display = 'none';
  livro.style.display = 'block';
};