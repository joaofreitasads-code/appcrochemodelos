(function(){
'use strict';
var R = window.RECEITAS || [], CFG = window.PLATAFORMA || {};
var BYID = {}; R.forEach(function(r){ BYID[r.id] = r; });
var $ = function(s, el){ return (el || document).querySelector(s); };
var $$ = function(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
var norm = function(s){ return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };

/* ---------- armazenamento (localStorage com fallback) ---------- */
var KEY = 'pontinho_area_v1', mem = null;
function load(){
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  if (!mem || typeof mem !== 'object') mem = {};
  mem.fav = mem.fav || {}; mem.feito = mem.feito || {}; mem.rec = mem.rec || []; mem.voltas = mem.voltas || {}; mem.avisos = !!mem.avisos;
  return mem;
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch(e){} }

/* ---------- categorias ---------- */
var ids = function(a,b,p){ var o = []; for (var i=a;i<=b;i++) o.push(p + (i<10?'0':'') + i); return o; };
var FRUT = ids(1,14,'c'), DOCI = ids(15,20,'c').concat(['c29']), SALG = ['c21','c22','c23','c30','c31','c32'], HORT = ids(24,28,'c');
var CATS = [
  {k:'bichinhos', nome:'Bichinhos', img:'b01', fn:function(r){return r.cat==='bichinhos';}},
  {k:'bonecas', nome:'Bonequinhas', img:'p01', fn:function(r){return r.cat==='bonecas';}},
  {k:'frutinhas', nome:'Frutinhas', img:'c01', fn:function(r){return FRUT.indexOf(r.id)>-1;}},
  {k:'docinhos', nome:'Docinhos', img:'c15', fn:function(r){return DOCI.indexOf(r.id)>-1;}},
  {k:'salgadinhos', nome:'Salgadinhos', img:'c21', fn:function(r){return SALG.indexOf(r.id)>-1;}},
  {k:'horta', nome:'Hortinha', img:'c25', fn:function(r){return HORT.indexOf(r.id)>-1;}},
  {k:'faceis', nome:'Fáceis', img:'c02', fn:function(r){return r.nivel==='Fácil';}},
  {k:'desafios', nome:'Nível Médio', img:'p07', fn:function(r){return r.nivel!=='Fácil';}}
];
var CATBY = {}; CATS.forEach(function(c){ c.lista = R.filter(c.fn); CATBY[c.k] = c; });
var CATNOME = {bichinhos:'Bichinhos', bonecas:'Bonecas e Personagens', comidinhas:'Comidinhas'};
var SRC = function(r){ return 'img/r/' + r.img; };

/* ---------- peças HTML ---------- */
var HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3 5 6.2 5c2 0 3.5 1.1 4.3 2.6h3C14.3 6.1 15.8 5 17.8 5 21 5 23 8.2 21.5 11.8 19.5 16.4 12 21 12 21z" transform="translate(0 -.5)"/></svg>';
function card(r){
  var f = load().fav[r.id], fe = load().feito[r.id];
  return '<article class="card"><div class="foto"><a href="#receita-'+r.id+'" aria-label="'+esc(r.nome)+'"><img src="'+SRC(r)+'" alt="Chaveiro '+esc(r.nome)+'" width="720" height="720" loading="lazy"></a>'+
    '<button class="heart'+(f?' on':'')+'" data-fav="'+r.id+'" aria-label="Favoritar" aria-pressed="'+(!!f)+'">'+HEART+'</button>'+
    (fe?'<span class="feito">✓ Feito</span>':'')+
    '<span class="nivel'+(r.nivel==='Fácil'?'':' m')+'">'+r.nivel+'</span></div>'+
    '<h3>Chaveiro '+esc(r.nome)+'</h3>'+
    '<a class="go" href="#receita-'+r.id+'"><svg viewBox="0 0 12 14"><path d="M1 0l11 7-11 7z"/></svg>Ver Receita</a></article>';
}
function cardsGrid(list, cls){ return '<div class="grid'+(cls?' '+cls:'')+'">'+list.map(card).join('')+'</div>'; }
function tituloSec(t, ico){ return '<h2 class="titulo-sec"><span><span class="ico-novelo">'+(ico||'🧶')+'</span>'+t+'</span></h2>'; }

/* ---------- views ---------- */
var V = {};
V.inicio = function(){
  var d = load();
  var dest = ['b14','b02','b32','b29','c11','c01'].map(function(i){return BYID[i];}).filter(Boolean);
  var rec = d.rec.map(function(i){return BYID[i];}).filter(Boolean).slice(0,4);
  var comece = ['c02','c06','c01','b01'].map(function(i){return BYID[i];}).filter(Boolean);
  var lista = (rec.length ? rec : comece);
  var feitos = Object.keys(d.feito).length;
  return '<section class="banner"><picture><img class="d" src="img/banner-full.webp" alt="Pontinho &amp; Linha · Receitas de Chaveirinhos de Crochê" width="1320" height="242">'+
    '<img class="m" src="img/banner-fotos.webp" alt="Chaveirinhos de crochê: raposinha, coelhinha e gatinho" width="652" height="242"></picture></section>'+
    tituloSec('Explore por Categorias') +
    '<div class="cats">'+CATS.map(function(c,i){ return '<a class="cat c'+i+'" href="#cat-'+c.k+'"><img src="img/r/'+c.img+'.webp" alt="" width="72" height="72" loading="lazy"><b>'+c.nome+'</b><small>'+c.lista.length+' receitas</small></a>'; }).join('')+'</div>'+
    '<div class="sec-cab"><h2><span class="estrela">★</span>Receitas em Destaque</h2><a class="btn" href="#receitas">Ver Todas as Receitas →</a></div>'+
    cardsGrid(dest,'seis')+
    '<div class="duas"><div class="painel"><h3>'+(rec.length?'Continue de onde parou':'Comece por aqui')+'</h3><p>'+(rec.length?'Suas últimas receitas visitadas.':'Receitas de nível fácil, ótimas para os primeiros chaveirinhos.')+'</p><div class="mini-lista">'+
      lista.map(function(r){ return '<a class="mini" href="#receita-'+r.id+'"><img src="'+SRC(r)+'" alt="" width="54" height="54"><div><b>Chaveiro '+esc(r.nome)+'</b><small>'+CATNOME[r.cat]+' · '+r.nivel+'</small></div></a>'; }).join('')+'</div></div>'+
    '<div class="painel dica-dia"><h3>Dica do dia 💡</h3><p>'+esc(tipOfDay())+'</p><p style="margin-top:10px"><b>'+feitos+'</b> de '+R.length+' receitas feitas</p><a class="btn roxo" href="#materiais">Ver Materiais e Dicas</a></div></div>';
};
var TIPS = [
  'Conte os pontos ao fim de cada volta, principalmente nas voltas de aumento e diminuição. O número entre parênteses é a sua conferência.',
  'Use uma agulha um pouco menor do que a indicada na etiqueta da linha, para o tecido ficar fechado e o enchimento não aparecer.',
  'Encha a peça aos poucos, em pequenas porções de fibra, para não deformar.',
  'Use alfinetes para posicionar orelhas, focinhos e membros antes de costurar.',
  'Coloque os olhos de segurança antes de fechar a peça e trave bem a arruela por dentro.',
  'Depois de prender a argola, puxe com cuidado. Se ela se mexer demais, reforce a costura antes de entregar ao cliente.',
  'Marque o início da volta com um marcador de pontos e suba-o a cada volta nova.',
  'Se aparecerem buraquinhos, aperte um pouco a tensão ou troque por uma agulha menor.'
];
function tipOfDay(){ return TIPS[Math.floor(Date.now()/86400000) % TIPS.length]; }

var estado = {filtro:'todas', q:'', n:24, ord:'num'};
V.receitas = function(){
  var lista = filtrar();
  var chips = [['todas','Todas',R.length]].concat(CATS.map(function(c){return [c.k,c.nome,c.lista.length];}));
  var vis = lista.slice(0, estado.n);
  return '<div class="sec-cab"><h2><span class="estrela">📖</span>Receitas</h2></div>'+
    '<div class="chips">'+chips.map(function(c){ return '<button class="chip'+(estado.filtro===c[0]?' on':'')+'" data-filtro="'+c[0]+'">'+c[1]+'<small>'+c[2]+'</small></button>'; }).join('')+'</div>'+
    (estado.q ? '<p class="res-info">Resultados para “<b>'+esc(estado.q)+'</b>”: '+lista.length+' receita(s). <button class="link" data-limpar-busca>Limpar busca</button></p>' : '<p class="res-info">'+lista.length+' receitas</p>')+
    (lista.length ? cardsGrid(vis) : '<div class="vazio-box"><b>Nenhuma receita encontrada</b>Tente outro nome, como “urso”, “morango” ou “fada”.</div>')+
    (lista.length > vis.length ? '<div class="mais"><button class="btn roxo" data-mais>Mostrar mais ('+(lista.length-vis.length)+')</button></div>' : '');
};
function filtrar(){
  var l = estado.filtro === 'todas' ? R : (CATBY[estado.filtro] ? CATBY[estado.filtro].lista : R);
  if (estado.q){ var q = norm(estado.q); l = l.filter(function(r){ return match(r,q); }); }
  return l;
}
function match(r,q){ return norm(r.nome + ' ' + CATNOME[r.cat] + ' ' + (r.cores||'') + ' ' + r.nivel).indexOf(q) > -1; }

V.categorias = function(){
  return '<div class="sec-cab"><h2><span class="estrela">▦</span>Categorias</h2></div>'+
    '<div class="cats">'+CATS.map(function(c,i){ return '<a class="cat c'+i+'" href="#cat-'+c.k+'"><img src="img/r/'+c.img+'.webp" alt="" width="72" height="72"><b>'+c.nome+'</b><small>'+c.lista.length+' receitas</small></a>'; }).join('')+'</div>';
};
V.cat = function(k){
  var c = CATBY[k]; if (!c) return V.categorias();
  return '<a class="voltar" href="#categorias">← Categorias</a><div class="sec-cab"><h2><span class="estrela">★</span>'+c.nome+'</h2></div><p class="res-info">'+c.lista.length+' receitas</p>'+cardsGrid(c.lista);
};
V.favoritos = function(){
  var l = R.filter(function(r){ return load().fav[r.id]; });
  return '<div class="sec-cab"><h2><span class="estrela">♡</span>Favoritos</h2></div>'+
    (l.length ? cardsGrid(l) : '<div class="vazio-box"><b>Você ainda não tem favoritos</b>Toque no coração ♡ de uma receita para guardá-la aqui.<br><br><a class="btn" href="#receitas">Ver receitas</a></div>');
};

V.receita = function(id){
  var r = BYID[id]; if (!r) return V.receitas();
  var d = load(), pos = R.indexOf(r);
  var mesma = R.filter(function(x){return x.cat===r.cat;}), i = mesma.indexOf(r);
  var ant = mesma[i-1], prox = mesma[i+1];
  var fav = d.fav[r.id], fe = d.feito[r.id], vs = d.voltas[r.id] || [];
  var n = 0;
  var partes = r.partes.map(function(p, pi){
    var m = /^(.*?)\s*\((.*)\)\s*$/.exec(p.t), nome = m ? m[1] : p.t, det = m ? m[2] : '';
    var tabela = '';
    if (p.l.length){
      tabela = '<table class="v"><thead><tr><th>Volta</th><th>Instrução</th><th style="text-align:right">Pontos</th></tr></thead><tbody>'+
        p.l.map(function(l, li){
          var key = pi+'-'+li, on = vs.indexOf(key) > -1;
          return '<tr class="clic'+(on?' feita':'')+'" data-volta="'+key+'" data-rid="'+r.id+'"><td class="l">'+esc(l[0])+'</td><td>'+esc(l[1])+'</td><td class="n"><span>'+(l[2]==null?'–':l[2])+'</span></td></tr>'+
            (l[3] ? '<tr class="nota"><td></td><td colspan="2">'+esc(l[3])+'</td></tr>' : '');
        }).join('')+'</tbody></table>';
    }
    return '<div class="parte"><h3>'+esc(nome)+(det?' <em>'+esc(det)+'</em>':'')+'</h3>'+(p.x?'<div class="ptxt">'+esc(p.x)+'</div>':'')+tabela+'</div>';
  }).join('');
  return '<a class="voltar" href="#'+(history.length>1?'receitas':'receitas')+'">← Voltar às receitas</a>'+
    '<div class="rec-top"><div class="rec-foto"><img src="'+SRC(r)+'" alt="Chaveiro '+esc(r.nome)+'" width="720" height="720"></div>'+
    '<div class="rec-info"><span class="etq">'+CATNOME[r.cat]+' · Receita '+(r.num<10?'0':'')+r.num+'</span><h1>Chaveiro '+esc(r.nome)+'</h1>'+
    '<div class="ficha"><div><b>Nível:</b>'+r.nivel+'</div>'+(r.tamanho?'<div><b>Tamanho final:</b>'+esc(r.tamanho)+'</div>':'')+(r.cores?'<div><b>Cores:</b>'+esc(r.cores)+'</div>':'')+(r.materiais?'<div><b>Materiais:</b>'+esc(r.materiais)+'</div>':'')+'</div>'+
    '<div class="acoes"><button class="btn'+(fav?'':' claro')+'" data-fav="'+r.id+'">'+(fav?'♥ Favoritada':'♡ Favoritar')+'</button>'+
    '<button class="btn'+(fe?' on':' roxo')+'" data-feito="'+r.id+'">'+(fe?'✓ Receita feita':'Marcar como feita')+'</button>'+
    '<button class="btn claro" data-print>🖨 Imprimir</button></div></div></div>'+
    '<section class="bloco"><h2>Receita volta a volta</h2><p class="hint">Dica: toque em uma linha para marcar a volta como feita.</p>'+partes+'</section>'+
    (r.montagem.length ? '<section class="bloco"><h2>Montagem e acabamento</h2><ol class="steps">'+r.montagem.map(function(s){return '<li><span>'+esc(s)+'</span></li>';}).join('')+'</ol>'+(r.dica?'<div class="dica-box"><b>Dica:</b> '+esc(r.dica)+'</div>':'')+'</section>' : '')+
    '<div class="nav-rec">'+(ant?'<a class="btn claro" href="#receita-'+ant.id+'">← '+esc(ant.nome)+'</a>':'<span></span>')+(prox?'<a class="btn roxo" href="#receita-'+prox.id+'">'+esc(prox.nome)+' →</a>':'<span></span>')+'</div>';
};

V.bonus = function(){
  var U = CFG.upsell || {};
  var cards = (CFG.bonus || []).map(function(b){
    return '<div class="bn"><span class="tag">Incluso</span><div class="i">'+b.icone+'</div><h3>'+esc(b.titulo)+'</h3><p>'+esc(b.desc)+'</p>'+
      (b.itens ? '<ul>'+b.itens.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>' : '')+
      (b.url ? '<a class="btn roxo" href="'+esc(b.url)+'" target="_blank" rel="noopener">Acessar bônus →</a>' : '<span class="btn off">Em breve</span>')+'</div>';
  }).join('');
  var up = '<div class="bn up"><span class="tag">🔒 Oferta especial</span><div class="i">🚀</div><h3>Método Chaveirinhos Lucrativos</h3><p>Da primeira peça à primeira encomenda: um plano prático para transformar seu crochê em uma fonte de renda.</p>'+
    '<ul><li>Plano de ação de 7 dias</li><li>Estratégias para as primeiras encomendas</li><li>Catálogo editável para WhatsApp</li><li>Mensagens prontas para clientes</li><li>Artes editáveis para Instagram</li><li>Kits e combos, embalagem e produção em lote</li></ul>'+
    (U.link ? '<a class="btn" href="'+esc(U.link)+'" target="_blank" rel="noopener">Quero liberar por '+esc(U.preco||'')+' →</a>' : '')+'</div>';
  return '<div class="sec-cab"><h2><span class="estrela">🎁</span>Bônus Exclusivos</h2></div><p class="res-info" style="margin-bottom:18px">Materiais extras do seu plano para fazer, presentear e vender melhor.</p><div class="bonus-grid">'+cards+up+'</div>';
};

V.loja = function(){
  var L = CFG.loja || {}, P = L.produtos || [];
  var cards = P.map(function(p){
    var fotos = (p.fotos||[]).filter(function(i){return BYID[i];}).slice(0,3).map(function(i,k){
      return '<img src="img/r/'+i+'.webp" alt="" loading="lazy" style="--k:'+k+'">'; }).join('');
    return '<article class="prod'+(p.destaque?' dest':'')+'">'+
      (p.capa ? '<div class="prod-capa img"><img src="'+esc(p.capa)+'" alt="" loading="lazy">'+(p.selo?'<span class="selo">'+esc(p.selo)+'</span>':'')+'</div>' : '')+
      (!p.capa && fotos ? '<div class="prod-capa">'+fotos+(p.selo?'<span class="selo">'+esc(p.selo)+'</span>':'')+'</div>' : '')+
      '<div class="prod-corpo"><div class="prod-i">'+(p.icone||'🛍️')+'</div><h3>'+esc(p.titulo)+'</h3><p>'+esc(p.desc||'')+'</p>'+
      (p.itens&&p.itens.length ? '<ul>'+p.itens.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>' : '')+
      '<div class="prod-preco">'+(p.de?'<s>'+esc(p.de)+'</s>':'')+'<b>'+esc(p.preco||'')+'</b><small>pagamento único</small></div>'+
      (p.link ? '<a class="btn" href="'+esc(p.link)+'" target="_blank" rel="noopener">'+esc(p.botao||'Comprar')+' →</a>' : '<span class="btn off">Em breve</span>')+
      '</div></article>';
  }).join('');
  var breve = '<article class="prod breve"><div class="prod-corpo"><div class="prod-i">🧵</div><h3>Novidades a caminho</h3><p>Estamos preparando novos materiais para a loja. Volte aqui em breve.</p></div></article>';
  return '<div class="sec-cab"><h2><span class="estrela">🛍️</span>'+esc(L.titulo||'Loja')+'</h2></div><p class="res-info" style="margin-bottom:18px">'+esc(L.sub||'')+'</p>'+
    '<div class="loja-grid">'+cards+breve+'</div>'+
    '<p class="res-info" style="margin-top:22px">O pagamento é feito em ambiente seguro de checkout, em nova aba. Dúvidas? Fale com o <a href="#suporte">suporte</a>.</p>';
};

V.materiais = function(){
  return '<div class="sec-cab"><h2><span class="estrela">🧶</span>Materiais e Dicas</h2></div><div class="acc">'+
  '<details class="ac" open><summary>Materiais básicos</summary><div class="cx"><table><thead><tr><th>Material</th><th>Para que serve e como escolher</th></tr></thead><tbody>'+
  '<tr><td>Linha de amigurumi ou de algodão</td><td>Fios de espessura média (aprox. 160 a 200 m por novelo de 100 g) deixam os pontos firmes. O algodão dá um acabamento mais definido; o acrílico fica mais macio.</td></tr>'+
  '<tr><td>Agulha de crochê de 2 a 2,5 mm</td><td>Use uma agulha um pouco menor do que a indicada na etiqueta da linha, para o tecido ficar fechado e o enchimento não aparecer.</td></tr>'+
  '<tr><td>Fibra para enchimento</td><td>Fibra siliconada. Encha aos poucos, em pequenas porções, para não deformar a peça.</td></tr>'+
  '<tr><td>Olhos de segurança</td><td>De 5 a 7 mm para chaveirinhos. Para peças destinadas a bebês, prefira olhos bordados.</td></tr>'+
  '<tr><td>Argolas de chaveiro</td><td>Argola com corrente e pino de rosca, ou argola simples com fecho. Mosquetões pequenos também funcionam.</td></tr>'+
  '<tr><td>Marcador de pontos</td><td>Marca o início da volta no trabalho em espiral. Um fio de outra cor também serve.</td></tr>'+
  '<tr><td>Agulha de tapeceiro e tesoura</td><td>Para costurar as partes, bordar detalhes e esconder fios.</td></tr></tbody></table>'+
  '<p><b>Trabalhando em espiral:</b> a maioria das peças de amigurumi é feita em espiral: as voltas seguem uma depois da outra, sem fechar com ponto baixíssimo. Coloque o marcador no primeiro ponto da volta e suba-o a cada volta nova.</p>'+
  '<p><b>Tensão do ponto:</b> mantenha os pontos firmes e regulares. Se aparecerem buraquinhos, aperte um pouco a tensão ou troque por uma agulha menor. O tamanho final pode variar conforme a linha, a agulha e o seu jeito de crochetar.</p></div></details>'+
  '<details class="ac"><summary>Como ler as receitas</summary><div class="cx"><p>Cada linha mostra uma volta (V) ou carreira (Carr.), a instrução e, no fim, o <b>total de pontos</b> que você deve ter ao terminar aquela volta. Use esse número para conferir seu trabalho.</p><p><b>Exemplo:</b> “V3: (1 pb, 1 aum) x6 (18)” quer dizer: na volta 3, faça 1 ponto baixo e 1 aumento, repetindo essa sequência 6 vezes. Ao final, você terá 18 pontos.</p><p>Dentro de cada receita, toque em uma linha para marcá-la como feita.</p></div></details>'+
  '<details class="ac"><summary>Glossário de pontos e abreviações</summary><div class="cx"><table><thead><tr><th>Abrev.</th><th>Significado</th><th>Como fazer</th></tr></thead><tbody>'+
  [['AM','Anel mágico','Enrole a linha duas vezes no dedo, faça os pontos dentro do anel e puxe a ponta para fechar o centro.'],['corr','Correntinha','Laçada e puxe por dentro da laçada da agulha.'],['pbx','Ponto baixíssimo','Insira a agulha, puxe a linha e passe direto pela laçada da agulha. Serve para fechar voltas e arrematar.'],['pb','Ponto baixo','Insira a agulha, puxe a linha (2 laçadas), laçada e passe pelas 2 laçadas.'],['mpa','Meio ponto alto','Laçada, insira a agulha, puxe a linha (3 laçadas), laçada e passe pelas 3 laçadas.'],['pa','Ponto alto','Laçada, insira a agulha, puxe a linha, laçada e passe por 2 laçadas, laçada e passe pelas 2 restantes.'],['pad','Ponto alto duplo','Duas laçadas antes de inserir a agulha; feche as laçadas de 2 em 2.'],['aum','Aumento','2 pb no mesmo ponto de base.'],['dim','Diminuição (invisível)','Pegue a alça da frente dos 2 pontos seguintes, puxe a linha e feche como um pb. Deixa a peça mais lisa.'],['3 pb no mesmo ponto','Aumento triplo','3 pb no mesmo ponto de base; usado nas pontas das bases ovais.'],['picô','Picô','3 corr e 1 pbx no mesmo ponto, formando uma pontinha.'],['alça da frente / de trás','Meio ponto','Trabalhar pegando só uma das duas alças do ponto, para criar bordas e vincos.'],['V','Volta','Uma volta completa em espiral ou fechada.'],['Carr.','Carreira','Uma fileira de pontos em peça plana, virando o trabalho ao final.'],['( … ) xN','Repetição','Repita o que está entre parênteses N vezes.'],['(12)','Total de pontos','Quantidade de pontos ao final da volta ou carreira.']].map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>';}).join('')+
  '</tbody></table><p><b>Bases usadas:</b></p><ul><li><b>Esfera:</b> começa com anel mágico, aumenta até o tamanho desejado, segue reto e diminui até fechar.</li><li><b>Oval:</b> começa com uma base de correntinhas trabalhada dos dois lados; ideal para corpos alongados.</li><li><b>Cilindro:</b> cresce até a base e sobe reto; usado em corpos, copos e baldes.</li><li><b>Peças planas:</b> discos, folhas e detalhes feitos em carreiras.</li></ul></div></details>'+
  '<details class="ac"><summary>Dicas de acabamento</summary><div class="cx"><p><b>Fechando a abertura</b></p><ol><li>Depois da última diminuição, corte a linha deixando uns 15 cm.</li><li>Passe a agulha de tapeceiro pela alça da frente de cada ponto restante, sempre de fora para dentro.</li><li>Puxe para fechar como uma bolsinha, dê um nó e esconda o fio por dentro da peça.</li></ol>'+
  '<p><b>Costurando as partes</b></p><ul><li>Use alfinetes para posicionar orelhas, focinhos e membros antes de costurar.</li><li>Costure com a mesma linha da peça, dando pontinhos pequenos ao redor de toda a borda.</li><li>Peças pequenas, como orelhas e asinhas, não precisam de enchimento; focinhos ficam melhores levemente enchidos.</li></ul>'+
  '<p><b>Bordando o rostinho</b></p><p>Borde nariz, boca e cílios com a agulha de tapeceiro. Para bochechas, use linha rosa em dois ou três pontinhos. Se usar olhos de segurança, coloque-os <b>antes</b> de fechar a peça e trave bem a arruela por dentro.</p></div></details>'+
  '<details class="ac"><summary>Como prender a argola</summary><div class="cx"><ol><li><b>Com alça de correntes:</b> no topo da peça, prenda a linha com 1 pbx, faça de 10 a 14 corr, volte ao mesmo ponto e feche com 1 pbx. Arremate e esconda o fio. Abra a argola e passe-a pela alça.</li><li><b>Com pino de rosca:</b> faça um pequeno furo entre os pontos do topo, rosqueie o pino com uma gotinha de cola e prenda a argola na outra ponta.</li><li><b>Costurada:</b> passe a argola ou a correntinha por um ponto firme do topo e costure ao redor com vários pontos, para não soltar com o uso.</li></ol><div class="dica-box"><b>Dica de venda:</b> puxe a argola com cuidado depois de prender. Se ela se mexer demais, reforce a costura antes de entregar ao cliente.</div></div></details>'+
  '<details class="ac"><summary>Cuidados com as peças</summary><div class="cx"><p>Lave à mão, com água fria e sabão neutro, e seque à sombra. Guarde longe de umidade para a argola não oxidar.</p></div></details>'+
  '</div>';
};

V.suporte = function(){
  var w = CFG.whatsapp, e = CFG.email;
  var canais = '';
  if (w) canais += '<a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+esc(w)+'?text='+encodeURIComponent(CFG.mensagemWhats||'')+'">💬 Falar no WhatsApp</a> ';
  if (e) canais += '<a class="btn roxo" href="mailto:'+esc(e)+'">✉ Enviar e-mail</a>';
  if (!canais) canais = '<p>Canal de atendimento em breve. Se precisar, fale pelo mesmo canal em que você recebeu seu acesso.</p>';
  return '<div class="sec-cab"><h2><span class="estrela">🎧</span>Suporte</h2></div><div class="sup"><div class="painel"><h3>Precisa de ajuda?</h3><p>Dúvidas sobre acesso, arquivos ou receitas? Fale com a gente.</p>'+canais+'</div>'+
  '<div class="painel"><h3>Perguntas frequentes</h3><div class="acc" style="margin-top:10px">'+
  '<details class="ac"><summary style="font-size:16px">Meu acesso expira?</summary><div class="cx">Não. O acesso é vitalício.</div></details>'+
  '<details class="ac"><summary style="font-size:16px">Posso ver pelo celular?</summary><div class="cx">Sim. A plataforma funciona no celular, no tablet e no computador.</div></details>'+
  '<details class="ac"><summary style="font-size:16px">Meus favoritos somem?</summary><div class="cx">Eles ficam salvos neste aparelho e navegador. Ao trocar de aparelho ou limpar os dados do navegador, será preciso favoritar de novo.</div></details>'+
  '<details class="ac"><summary style="font-size:16px">Onde estão os bônus?</summary><div class="cx">No menu <a href="#bonus"><b>Bônus Exclusivos</b></a>.</div></details></div></div></div>';
};

/* ---------- roteador ---------- */
var view = $('#view');
function route(){
  var h = (location.hash || '#inicio').slice(1), name = h, arg = '';
  var m = /^(receita|cat)-(.+)$/.exec(h); if (m){ name = m[1]; arg = m[2]; }
  if (!V[name]) name = 'inicio';
  view.innerHTML = V[name](arg);
  var base = name === 'receita' ? 'receitas' : name === 'cat' ? 'categorias' : name;
  $$('#menu a').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-r') === base); });
  if (name === 'receita' && BYID[arg]){
    var d = load(); d.rec = [arg].concat(d.rec.filter(function(x){return x!==arg;})).slice(0,8); save();
    document.title = 'Chaveiro ' + BYID[arg].nome + ' · Pontinho & Linha';
  } else document.title = 'Pontinho & Linha · Área de Receitas';
  window.scrollTo(0,0);
  closeMenu(); closePops(); hideSugg(); refreshMeta();
}
window.addEventListener('hashchange', route);

/* ---------- ações ---------- */
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-fav],[data-feito],[data-filtro],[data-mais],[data-print],[data-volta],[data-limpar-busca]');
  if (!t) return;
  var d = load();
  if (t.hasAttribute('data-fav')){
    var id = t.getAttribute('data-fav'); if (d.fav[id]) delete d.fav[id]; else d.fav[id] = 1; save();
    var on = !!d.fav[id];
    if (/^#favoritos/.test(location.hash) && !on) { route(); return; }
    $$('[data-fav="'+id+'"]').forEach(function(b){
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      if (b.classList.contains('btn')){ b.classList.toggle('claro', !on); b.textContent = on ? '♥ Favoritada' : '♡ Favoritar'; }
    });
    refreshMeta();
  } else if (t.hasAttribute('data-feito')){
    var id2 = t.getAttribute('data-feito'); if (d.feito[id2]) delete d.feito[id2]; else d.feito[id2] = 1; save();
    var on2 = !!d.feito[id2]; t.classList.toggle('on', on2); t.classList.toggle('roxo', !on2);
    t.textContent = on2 ? '✓ Receita feita' : 'Marcar como feita'; refreshMeta();
  } else if (t.hasAttribute('data-filtro')){
    estado.filtro = t.getAttribute('data-filtro'); estado.n = 24; route0();
  } else if (t.hasAttribute('data-mais')){
    estado.n += 24; var y = window.scrollY; route0(); window.scrollTo(0,y);
  } else if (t.hasAttribute('data-print')){
    try { window.print(); } catch(err){}
  } else if (t.hasAttribute('data-limpar-busca')){
    estado.q = ''; $('#q').value = ''; route0();
  } else if (t.hasAttribute('data-volta')){
    var rid = t.getAttribute('data-rid'), key = t.getAttribute('data-volta');
    var arr = d.voltas[rid] || []; var ix = arr.indexOf(key);
    if (ix > -1) arr.splice(ix,1); else arr.push(key);
    d.voltas[rid] = arr; save(); t.classList.toggle('feita', ix === -1);
  }
});
function route0(){ view.innerHTML = V.receitas(); }

/* ---------- busca ---------- */
var q = $('#q'), sg = $('#sugg');
function hideSugg(){ sg.hidden = true; }
q.addEventListener('input', function(){
  var v = q.value.trim(); if (!v){ hideSugg(); return; }
  var nq = norm(v), res = R.filter(function(r){ return match(r, nq); });
  sg.innerHTML = res.length ? res.slice(0,6).map(function(r){ return '<a href="#receita-'+r.id+'"><img src="'+SRC(r)+'" alt="" width="44" height="44"><span><b>Chaveiro '+esc(r.nome)+'</b><small>'+CATNOME[r.cat]+' · '+r.nivel+'</small></span></a>'; }).join('') + (res.length > 6 ? '<a href="#receitas" data-all="1"><span><b>Ver todos os '+res.length+' resultados</b></span></a>' : '') : '<div class="vazio">Nenhuma receita encontrada.</div>';
  sg.hidden = false;
});
q.addEventListener('keydown', function(e){
  if (e.key === 'Enter'){ estado.q = q.value.trim(); estado.filtro = 'todas'; estado.n = 24; hideSugg(); if (location.hash === '#receitas') route0(); else location.hash = '#receitas'; }
  if (e.key === 'Escape') hideSugg();
});
sg.addEventListener('click', function(e){ var a = e.target.closest('[data-all]'); if (a){ estado.q = q.value.trim(); estado.filtro = 'todas'; estado.n = 24; } hideSugg(); if (!a) q.value = ''; });
document.addEventListener('click', function(e){
  if (!e.target.closest('.search')) hideSugg();
  if (!e.target.closest('.top-right')) closePops();
});

/* ---------- menu, popovers ---------- */
function closeMenu(){ $('#side').classList.remove('open'); $('#scrim').classList.remove('on'); }
$('#burger').addEventListener('click', function(){ $('#side').classList.add('open'); $('#scrim').classList.add('on'); });
$('#scrim').addEventListener('click', closeMenu);
function closePops(){ $('#popBell').hidden = true; $('#popUser').hidden = true; }
$('#btnBell').addEventListener('click', function(){ var h = $('#popBell').hidden; closePops(); $('#popBell').hidden = !h; if (h){ load().avisos = true; save(); refreshMeta(); } });
$('#btnUser').addEventListener('click', function(){ var h = $('#popUser').hidden; closePops(); $('#popUser').hidden = !h; });
$('#btnReset').addEventListener('click', function(){ mem = {}; load(); save(); route(); });
document.addEventListener('keydown', function(e){ if (e.key === 'Escape'){ closePops(); closeMenu(); } });

function refreshMeta(){
  var d = load(), nf = Object.keys(d.fav).length, nd = Object.keys(d.feito).length;
  $('#cntFav').textContent = nf || '';
  $('#dotBell').style.display = d.avisos ? 'none' : 'block';
  $('#progBar').style.width = Math.round(nd / (R.length || 1) * 100) + '%';
  $('#progTxt').textContent = nd + ' de ' + R.length + ' receitas feitas';
}

load(); route();
})();
