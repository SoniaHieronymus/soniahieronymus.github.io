/* 人物データページ一括装飾 ― NOIZ人物ファイル風パネルを全キャラページに注入する */
(function(){
  var path=decodeURIComponent(location.pathname);
  var isIndex=/\/(人物データ|用語解説)\/?$/.test(path);
  /* 全ページ共通: ナビにツール一覧を追加、検索窓に閉じるボタンを付ける */
  function globalNav(){
    var nav=document.querySelector('.jtpl-navigation ul, nav ul');
    if(nav&&!nav.querySelector('a[href*="tools.html"]')){
      var li=document.createElement('li');
      var sample=nav.querySelector('li');
      if(sample)li.className=sample.className;
      var a=document.createElement('a');
      a.href='https://soniahieronymus.github.io/tools.html';
      a.textContent='ツール一覧';
      var sa=nav.querySelector('a');
      if(sa)a.className=sa.className;
      li.appendChild(a); nav.appendChild(li);
    }
    var boxes=document.querySelectorAll('div[style*="position:fixed"],div[style*="position: fixed"]');
    boxes.forEach(function(b){
      if(b.querySelector('input')&&!b.querySelector('.ce-close')){
        var c=document.createElement('button');
        c.className='ce-close'; c.textContent='×';
        c.style.cssText='position:absolute;top:-10px;right:-6px;background:#39ff6a;color:#020604;border:none;border-radius:50%;width:22px;height:22px;font-weight:900;cursor:pointer;line-height:1';
        c.onclick=function(){b.style.display='none'};
        b.style.position='fixed'; b.appendChild(c);
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',globalNav);else globalNav();
  function indexBanner(){
    var kind=path.includes('用語解説')?'用語解説':'人物データ';
    var d=document.createElement('div');
    d.style.cssText='border:1px solid rgba(57,255,106,.65);background:rgba(0,18,7,.92);color:#eaffef;padding:14px 16px;margin:14px 0;font-family:sans-serif;box-shadow:0 0 12px rgba(57,255,106,.25)';
    var btn='display:inline-block;color:#39ff6a;border:1px solid #39ff6a;font-weight:900;font-size:13px;padding:7px 13px;text-decoration:none;border-radius:4px;margin:4px 6px 0 0';
    d.innerHTML='<div style="font-size:11px;letter-spacing:.25em;color:#6fc98a">NOIZ ARCHIVE — '+kind+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+(kind==='人物データ'?'レート・所属・特区で絞り込める人物フィルターがあります。':'用語は検索から引くのが早いです。')+'</div>'
      +(kind==='人物データ'?'<a href="https://soniahieronymus.github.io/filter.html" style="'+btn+'">人物フィルター</a>':'')
      +'<a href="https://soniahieronymus.github.io/search.html" style="'+btn+'">サイト内検索</a>'
      +'<a href="https://soniahieronymus.github.io/random.html" style="'+btn+'">ランダムページ</a>'
      +'<a href="https://soniahieronymus.github.io/guide.html" style="'+btn+'">はじめての検証特区</a>'
      +'<iframe src="https://soniahieronymus.github.io/'+(kind==='人物データ'?'filter.html':'glossary.html')+'" style="width:100%;height:520px;border:1px solid rgba(57,255,106,.5);background:#020604;margin-top:12px" loading="lazy"></iframe>';
    var main=document.querySelector('.jtpl-content__inner')||document.querySelector('main');
    if(main)main.insertBefore(d,main.firstChild);
    else{var h1=document.querySelector('h1');if(h1&&h1.parentNode)h1.parentNode.insertBefore(d,h1.nextSibling);else document.body.insertBefore(d,document.body.firstChild);}
  }
  if(isIndex){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',indexBanner);else indexBanner();
    return;
  }
  var ORGS=['エルドレッド魔法学園','アルトリーゼ記念学校','総合監督機関NOIZ','NOIZ','黄金の鍵','武龍會','麗会','聖サザンクロス騎士団','第6インターナショナル','亡霊局','魔術協会','陰陽師協会','白星財団','八百万','ハイパーポール','劇団','PGSZ','MiNT','ギャツビー商会','南海虎頭','応龍會','幽玄協会','エネルゲイア','メセトラ'];
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function run(){
    if(!isIndex&&!path.includes('人物データ'))return;
    var h1=document.querySelector('h1');
    var name=(h1?h1.textContent:document.title).trim().replace(/\s+/g,' ');
    if(name.includes('お探しのページ'))return;
    if(!name)return;
    var slug=decodeURIComponent(location.pathname).split('/').filter(Boolean).pop()||'';
    var jpName=slug.replace(/-\d+$/,'');
    var ALIAS={'メルティ・キッス':'メル','パルシャコフ':'パルシャコフ'};
    // slugは「ベレト-ハートフィリア」のようにハイフン区切りが多いので、
    // ファーストネームはページ名（h1）から取る
    var firstName=ALIAS[name]||ALIAS[jpName]||name.split(/[・=＝]/)[0]||jpName;
    var bodyText=document.body.innerText||'';
    var rate=(bodyText.match(/(SSSSS|SSSS|SSS|SS|S\+|S|A|B|C|D|X)\s*レート/)||bodyText.match(/レート[：:\s]*(SSSSS|SSSS|SSS|SS|S\+|S|A|B|C|D|X)/)||[])[1];
    var age=(bodyText.match(/(\d{1,3})\s*歳/)||[])[1];
    var attr=(bodyText.match(/(炎|水|氷|雷|風|土|光|闇|霊|肉|血|影|夢|音|時|空|重|毒|植物|金属|電気)属性/)||[])[1];
    var orgs=ORGS.filter(function(o){return bodyText.includes(o)});if(orgs.includes('総合監督機関NOIZ'))orgs=orgs.filter(function(o){return o!=='NOIZ'});orgs=orgs.slice(0,4);
    var fileNo='NOIZ-P-'+String(hash(name)%90000+10000);
    var chips=[];
    if(rate)chips.push('レート '+rate);
    if(age)chips.push(age+'歳');
    if(attr)chips.push(attr+'属性');
    orgs.forEach(function(o){chips.push(o)});
    var panel=document.createElement('div');
    panel.style.cssText='border:1px solid #39ff6a;background:rgba(2,10,5,.92);color:#eaffef;padding:14px 16px;margin:14px 0;font-family:"Zen Kaku Gothic New",sans-serif;border-radius:6px;box-shadow:0 0 14px rgba(57,255,106,.25)';
    panel.innerHTML=
      '<div style="font-family:monospace;font-size:12px;color:#6fc98a;letter-spacing:.18em">NOIZ PERSONNEL FILE ― '+fileNo+'</div>'+
      (chips.length?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">'+chips.map(function(c){var q=c.replace('レート ','')===c?c:c.replace('レート ','')+'レート';return '<a href="https://soniahieronymus.github.io/search.html?q='+encodeURIComponent(q)+'" title="タグ検索" style="border:1px solid rgba(57,255,106,.6);color:#c9f5d6;font-size:12px;padding:3px 9px;border-radius:20px;text-decoration:none">'+esc(c)+'</a>'}).join('')+'</div>':'')+
      '<div id="ce-latest" style="font-size:13px;color:#c9f5d6;margin:6px 0"></div>'+
      '<div id="ce-quote" style="font-size:14px;color:#eaffef;margin:8px 0"></div>'+
      '<div id="ce-related" style="font-size:13px;color:#6fc98a">関連人物を検索中…</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">'+
      '<a href="https://soniahieronymus.github.io/search.html?q='+encodeURIComponent(name)+'" style="color:#020604;background:#39ff6a;font-weight:900;font-size:13px;padding:7px 13px;text-decoration:none;border-radius:4px">言及を検索</a>'+
      '<a href="https://soniahieronymus.github.io/relations-char.html?v=3&name='+encodeURIComponent(jpName)+'&first='+encodeURIComponent(firstName)+'&title='+encodeURIComponent(name)+'" style="color:#39ff6a;border:1px solid #39ff6a;font-weight:900;font-size:13px;padding:7px 13px;text-decoration:none;border-radius:4px">関係図</a>'+
      '<button id="ce-random" style="color:#39ff6a;background:transparent;border:1px solid #39ff6a;font-weight:900;font-size:13px;padding:7px 13px;border-radius:4px;cursor:pointer">ランダム人物</button>'+
      '</div>';
    var content=document.querySelector('.jtpl-content__inner');
    var header=content?content.querySelector('.j-header'):null;
    if(header&&header.parentNode){header.parentNode.insertBefore(panel,header.nextSibling)}
    else if(h1&&h1.parentNode){h1.parentNode.insertBefore(panel,h1.nextSibling)}
    else if(content){var firstP=content.querySelector('p');if(firstP&&firstP.parentNode){firstP.parentNode.insertBefore(panel,firstP.nextSibling)}else{content.insertBefore(panel,content.firstChild)}}
    else{document.body.insertBefore(panel,document.body.firstChild)}
    fetch('https://soniahieronymus.github.io/latest.json').then(function(r){return r.json()}).then(function(d){
      var e=d[firstName]||d[name]; var el=document.getElementById('ce-latest');
      if(e&&el)el.innerHTML='最新動向: <b>'+esc(e.ch)+'</b>（投稿日 '+esc(e.ts.slice(0,10))+'）<br><span style="color:#9fd8ae">'+esc(e.x)+'</span>';
    }).catch(function(){});
    fetch('https://soniahieronymus.github.io/char-quotes.json').then(function(r){return r.json()}).then(function(d){
      var lines=(d.quotes||{})[path.replace(/^\/+|\/+$/g,'')];
      var el=document.getElementById('ce-quote');
      if(!lines||!lines.length||!el)return;
      function draw(){
        var q=lines[Math.floor(Math.random()*lines.length)];
        el.innerHTML='<span style="font-size:11px;letter-spacing:.2em;color:#6fc98a">台詞</span><br>'
          +'<button id="ce-quote-reroll" title="別の台詞" style="color:#39ff6a;background:transparent;border:1px solid rgba(57,255,106,.6);font-size:14px;line-height:1;width:1.6em;height:1.6em;padding:0;border-radius:50%;cursor:pointer;vertical-align:middle;margin-right:6px">↻</button>'
          +esc(q);
        document.getElementById('ce-quote-reroll').onclick=draw;
      }
      draw();
    }).catch(function(){});
    fetch('https://soniahieronymus.github.io/search-index.json').then(function(r){return r.json()}).then(function(idx){
      var rel=idx.filter(function(e){return e.t!==name&&e.u.includes('%E4%BA%BA%E7%89%A9')&&(e.x.includes(name)||(firstName.length>=3&&e.x.includes(firstName)))})
        .map(function(e){return{e:e,n:(e.x.split(name).length-1)*3+(firstName.length>=3?e.x.split(firstName).length-1:0)}})
        .sort(function(a,b){return b.n-a.n}).slice(0,6);
      var el=document.getElementById('ce-related');
      if(el){
        el.innerHTML=rel.length?'関連人物: '+rel.map(function(r){return '<a href="'+r.e.u+'" style="color:#39ff6a">'+esc(r.e.t)+'</a>'}).join(' ／ '):'関連人物: 記録なし';
      }
      var btn=document.getElementById('ce-random');
      if(btn)btn.onclick=function(){
        var pool=idx.filter(function(e){return e.u.includes('%E4%BA%BA%E7%89%A9')&&e.x.length>30});
        location.href=pool[Math.floor(Math.random()*pool.length)].u;
      };
    }).catch(function(){
      var el=document.getElementById('ce-related');if(el)el.textContent='';
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
