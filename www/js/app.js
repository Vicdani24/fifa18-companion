
const escudos = {

"Santos":
"assets/times/santos.png",

"São Paulo":
"assets/times/saopaulo.png",

"Palmeiras":
"assets/times/palmeiras.png",

"Cruzeiro":
"assets/times/cruzeiro.png",

"Fluminense":
"assets/times/fluminense.png"

};

let carreiraAtual = null;

function esconderTelas(){

document.querySelector(
'.container'
).style.display='none';

document.getElementById(
'novaCarreira'
).style.display='none';

document.getElementById(
'historico'
).style.display='none';

document.getElementById(
'carregarCarreira'
).style.display='none';

}

function abrirNovaCarreira(){

carreiraAtual = null;

esconderTelas();

document.getElementById(
'novaCarreira'
).style.display='block';

}

function abrirHistorico(){

esconderTelas();

document.getElementById(
'historico'
).style.display='block';

mostrarHistorico();

}

function abrirCarregarCarreira(){

esconderTelas();

document.getElementById(
'carregarCarreira'
).style.display='block';

mostrarCarreiras();

}

function voltarMenu(){

esconderTelas();

document.querySelector(
'.container'
).style.display='block';

}

function atualizarEscudo(){

const time =
document.querySelector(
'.time'
);

const escudo =
document.getElementById(
'escudoAtual'
);

if(!time || !escudo) return;

escudo.src =
escudos[time.value] || '';

}

function adicionarTemporada(){

const container =
document.getElementById(
'temporadasContainer'
);

const nome =
document.querySelector(
'.nome'
).value;

const tipo =
document.querySelector(
'.tipo'
).value;

const nova =
document.createElement('div');

nova.classList.add(
'temporada-card'
);

nova.innerHTML = `

<p>
${tipo}: ${nome}
</p>

<input type="text"
class="temporada"
placeholder="Temporada">

<select class="time">

<option>Santos</option>
<option>São Paulo</option>
<option>Palmeiras</option>
<option>Cruzeiro</option>
<option>Fluminense</option>

</select>

<input type="text"
class="orcamento"
placeholder="Orçamento Inicial">

<input type="text"
class="titulos"
placeholder="Títulos">

`;

container.appendChild(
nova
);

}

function salvarCarreira(){

const temporadas =
document.querySelectorAll(
'.temporada-card'
);

let carreira = [];

temporadas.forEach((temp,index)=>{

let dados = {};

if(index === 0){

dados.tipo =
temp.querySelector(
'.tipo'
).value;

dados.nome =
temp.querySelector(
'.nome'
).value;

}else{

dados.tipo =
document.querySelector(
'.tipo'
).value;

dados.nome =
document.querySelector(
'.nome'
).value;

}

dados.temporada =
temp.querySelector(
'.temporada'
).value;

dados.time =
temp.querySelector(
'.time'
).value;

dados.orcamento =
temp.querySelector(
'.orcamento'
).value;

dados.titulos =
temp.querySelector(
'.titulos'
).value;

carreira.push(
dados
);

});

let historico =
JSON.parse(
localStorage.getItem(
'carreiras'
)
) || [];

if(carreiraAtual !== null){

historico[
carreiraAtual
] = carreira;

}else{

historico.push(
carreira
);

}

localStorage.setItem(
'carreiras',
JSON.stringify(
historico
)
);

alert(
'Carreira salva!'
);

}

function mostrarHistorico(){

const lista =
document.getElementById(
'listaHistorico'
);

lista.innerHTML='';

let historico =
JSON.parse(
localStorage.getItem(
'carreiras'
)
) || [];

historico.forEach((carreira,index)=>{

let html = `

<div class="historico-card">

<div class="topo-card">

<h2>
Carreira ${index+1}
</h2>

<button
onclick="apagarCarreira(${index})">

Apagar

</button>

</div>

`;

carreira.forEach(temp=>{

html += `

<div class="topo-card">

<div>

<p>
<b>${temp.temporada}</b>
</p>

<p>
${temp.nome}
</p>

<p>
${temp.time}
</p>

<p>
${temp.titulos}
</p>

</div>

<img
src="${escudos[temp.time] || ''}"
class="escudo">

</div>

<hr>

`;

});

html += `</div>`;

lista.innerHTML += html;

});

}

function mostrarCarreiras(){

const lista =
document.getElementById(
'listaCarreiras'
);

lista.innerHTML='';

let historico =
JSON.parse(
localStorage.getItem(
'carreiras'
)
) || [];

historico.forEach((carreira,index)=>{

const ultima =
carreira[
carreira.length -1
];

lista.innerHTML += `

<div class="historico-card">

<div class="topo-card">

<div>

<h3>
${ultima.nome}
</h3>

<p>
${ultima.time}
</p>

<p>
${ultima.temporada}
</p>

</div>

<img
src="${escudos[ultima.time] || ''}"
class="escudo">

</div>

<button
onclick="continuarCarreira(${index})">

Continuar

</button>

<button
onclick="apagarCarreira(${index})">

Apagar

</button>

</div>

`;

});

}

function continuarCarreira(index){

carreiraAtual = index;

let historico =
JSON.parse(
localStorage.getItem(
'carreiras'
)
) || [];

const carreira =
historico[index];

const container =
document.getElementById(
'temporadasContainer'
);

container.innerHTML='';

carreira.forEach((temp,i)=>{

const card =
document.createElement('div');

card.classList.add(
'temporada-card'
);

if(i === 0){

card.innerHTML = `

<select class="tipo">

<option
${temp.tipo === 'Técnico' ? 'selected' : ''}>

Técnico

</option>

<option
${temp.tipo === 'Jogador' ? 'selected' : ''}>

Jogador

</option>

</select>

<input type="text"
class="nome"
value="${temp.nome}">

<input type="text"
class="temporada"
value="${temp.temporada}">

<select class="time">

<option
${temp.time === 'Santos' ? 'selected' : ''}>

Santos

</option>

<option
${temp.time === 'São Paulo' ? 'selected' : ''}>

São Paulo

</option>

<option
${temp.time === 'Palmeiras' ? 'selected' : ''}>

Palmeiras

</option>

<option
${temp.time === 'Cruzeiro' ? 'selected' : ''}>

Cruzeiro

</option>

<option
${temp.time === 'Fluminense' ? 'selected' : ''}>

Fluminense

</option>

</select>

<input type="text"
class="orcamento"
value="${temp.orcamento}">

<input type="text"
class="titulos"
value="${temp.titulos}">

`;

}else{

card.innerHTML = `

<p>
${temp.tipo}: ${temp.nome}
</p>

<input type="text"
class="temporada"
value="${temp.temporada}">

<select class="time">

<option
${temp.time === 'Santos' ? 'selected' : ''}>

Santos

</option>

<option
${temp.time === 'São Paulo' ? 'selected' : ''}>

São Paulo

</option>

<option
${temp.time === 'Palmeiras' ? 'selected' : ''}>

Palmeiras

</option>

<option
${temp.time === 'Cruzeiro' ? 'selected' : ''}>

Cruzeiro

</option>

<option
${temp.time === 'Fluminense' ? 'selected' : ''}>

Fluminense

</option>

</select>

<input type="text"
class="orcamento"
value="${temp.orcamento}">

<input type="text"
class="titulos"
value="${temp.titulos}">

`;

}

container.appendChild(
card
);

});

abrirNovaCarreira();

}

function apagarCarreira(index){

let historico =
JSON.parse(
localStorage.getItem(
'carreiras'
)
) || [];

historico.splice(index,1);

localStorage.setItem(
'carreiras',
JSON.stringify(historico)
);

mostrarHistorico();

mostrarCarreiras();

alert(
'Carreira apagada!'
);

}
