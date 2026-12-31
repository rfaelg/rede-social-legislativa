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
chat.style.display = 'none';
editor.style.display = 'none';
urna.style.display = 'none';
livro.style.display = 'none';
btninicio.style.display = 'none'; 
function mostrarinicio() {
  inicio.style.display = 'block'
  chat.style.display = 'none';
  editor.style.display = 'none';
  urna.style.display = 'none';
  livro.style.display = 'none';
  btninicio.style.display = 'none'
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
const arealeis = document.getElementsByClassName('lei');
const itemLei1= arealeis[0].children;
const itemLei2 = arealeis[1].children;
itemLei1[0].innerHTML = leis[0].nome;
itemLei1[1].innerHTML = leis[0].info;
itemLei1[2].innerHTML = leis[0].desc;
itemLei2[0].innerHTML = leis[1].nome;
itemLei2[1].innerHTML = leis[1].info;
itemLei2[2].innerHTML = leis[1].desc;
