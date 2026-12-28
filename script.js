/* ============================================================
   ▼▼▼  EDIT EVERYTHING HERE  ▼▼▼
   ============================================================ */

var SERVER_IP   = 'play.rebelsmp.fun';
var SERVER_PORT = '19135';

/* Get your Discord Server ID:
   Right-click your server icon → Copy Server ID
   (Enable Developer Mode in Discord Settings → Advanced first) */
var DISCORD_SERVER_ID  = 'YOUR_SERVER_ID';
var DISCORD_INVITE_URL = 'https://discord.gg/mCkZDft42E';

/* YouTube: paste the video ID (the part after ?v= in the URL)
   and your channel URL */
var YT_VIDEO_ID      = 'q7mfCv9yM6w';
var YT_CHANNEL_URL   = 'https://youtube.com/@X-RebelGamerz';
var YT_SUBSCRIBERS   = '5K';
var YT_VIDEOS        = '200+';
var YT_VIEWS         = '500k+';

/* 4 Stat boxes in About section */
var TOTAL_PLAYERS = 500;
var TOTAL_KILLS   = 9850;
var SEASON_NUMBER = 3;
var EVENTS_HELD   = 24;

/* Leaderboards — exactly 3 players each
   avatar = Minecraft username (used to fetch skin) */
var LB_BALANCE = [
  { name: 'SteveKing',   value: '$2,400,000', avatar: 'SteveKing'   },
  { name: 'CreeperBoss', value: '$1,850,000', avatar: 'CreeperBoss' },
  { name: 'EndSlayer',   value: '$1,200,000', avatar: 'EndSlayer'   }
];
var LB_PLAYTIME = [
  { name: 'NightOwl99',  value: '312 hrs',    avatar: 'NightOwl99'  },
  { name: 'GrindMaster', value: '278 hrs',    avatar: 'GrindMaster' },
  { name: 'CaveRunner',  value: '241 hrs',    avatar: 'CaveRunner'  }
];
var LB_KILLS = [
  { name: 'BloodReaper', value: '847 kills',  avatar: 'BloodReaper' },
  { name: 'PhantomX',    value: '634 kills',  avatar: 'PhantomX'    },
  { name: 'IronFang',    value: '512 kills',  avatar: 'IronFang'    }
];

/* Hall of Flame — exactly 5 legends */
var HALL_OF_FAME = [
  { icon:'flame', title:'Season 1 Champion',  name:'BloodReaper', desc:'Dominated Season 1 with 847 kills and the most feared name on the server.' },
  { icon:'coin',  title:'Richest Player',     name:'SteveKing',   desc:'Built an empire worth over $2.4 million through trading and grinding.' },
  { icon:'shield',title:'Last Man Standing', name:'PhantomX',    desc:'Survived three server wipes without losing a single item.' },
  { icon:'bolt',  title:'Fastest Kill Streak',name:'IronFang',    desc:'Achieved a 50-kill streak in a single session during the Blood Moon event.' },
  { icon:'crown', title:'OG Rebel',           name:'NightOwl99',  desc:'One of the first 10 players ever to join REBEL SMP. A true legend.' }
];

/* Latest News */
var NEWS_FEATURED = {
  icon:  'flame',
  tag:   'ANNOUNCEMENT',
  title: 'Season 4 is Coming — The Map Resets!',
  body:  'The REBEL SMP Season 4 map reset is officially confirmed! A brand new world, new rules, new events, and new legends. Season 1 closes on July 31st. Prepare for the chaos.',
  date:  'July 18, 2027'
};
var NEWS_ITEMS = [
  { tag:'EVENT',   title:'Blood Moon Event — Every Friday Night!',           date:'July 15, 2025' },
  { tag:'UPDATE',  title:'New PvP Arena Added: The Crimson Pit',             date:'July 10, 2025' },
  { tag:'PATCH',   title:'Economy Rebalance: Shops & Trade Updated',         date:'July 5, 2025'  },
  { tag:'DISCORD', title:'REBEL SMP Discord hits 500 members!',              date:'June 30, 2025' },
  { tag:'SEASON',  title:'Season 1 Hall of Fame officially announced',       date:'June 22, 2025' }
];

/* Gallery images
   Put your images in a folder called "images" on GitHub.
   Use exact filenames. If an image is missing a placeholder shows. */
var GALLERY = [
  { src:'images/slide6.png',  caption:'Wither Battle' },
  { src:'images/slide5.png',  caption:'Ender Dragon Arena' },
  { src:'images/slide4.png',  caption:'Server In Action' },
  { src:'images/slide1.png',  caption:'REBEL SMP' }
];

/* ============================================================
   ▲▲▲  END OF CONFIG  ▲▲▲
   ============================================================ */


/* ---- helpers ---- */
function g(id){ return document.getElementById(id); }
function txt(id,v){ var e=g(id); if(e) e.textContent=v; }
function href(id,v){ var e=g(id); if(e) e.href=v; }
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function iconSvg(name,className){
  var validIcons = ['sword','users','chat','clipboard','coin','trophy','map','gift','device','clock','play','flame','shield','bolt','crown','calendar','warning'];
  if(validIcons.indexOf(name) === -1) name = 'sword';
  return '<svg class="icon'+(className ? ' '+className : '')+'" aria-hidden="true" focusable="false"><use href="#icon-'+name+'"></use></svg>';
}

/* ---- toast ---- */
function toast(msg){
  var t=g('toast'); if(!t) return;
  t.textContent=msg; t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 2800);
}

/* ---- navbar toggle ---- */
function toggleNav(){
  g('hamburger').classList.toggle('open');
  g('nav-links').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(function(a){
  a.addEventListener('click',function(){
    g('hamburger').classList.remove('open');
    g('nav-links').classList.remove('open');
  });
});

/* ---- copy IP ---- */
function copyIP(){
  var msg = 'Copied! '+SERVER_IP+'  |  Port: '+SERVER_PORT;
  if(navigator.clipboard){
    navigator.clipboard.writeText(SERVER_IP).then(function(){ toast(msg); }).catch(function(){ toast(msg); });
  } else { toast(msg); }
}

/* ---- apply config to static elements ---- */
(function applyConfig(){
  txt('hero-badge-txt','Bedrock Edition · Season '+SEASON_NUMBER);
  g('ip-display').textContent = SERVER_IP;
  g('port-display').textContent = SERVER_PORT;
  txt('cnt-season','S'+SEASON_NUMBER);
  var cp=g('cnt-players'); if(cp) cp.dataset.target=TOTAL_PLAYERS;
  var ck=g('cnt-kills');   if(ck) ck.dataset.target=TOTAL_KILLS;
  var ce=g('cnt-events');  if(ce) ce.dataset.target=EVENTS_HELD;
  txt('yt-subs',  YT_SUBSCRIBERS);
  txt('yt-vids',  YT_VIDEOS);
  txt('yt-views', YT_VIEWS);

  var dcBtns = ['nav-dc','hero-dc-btn','dc-join','f-dc'];
  dcBtns.forEach(function(id){ href(id, DISCORD_INVITE_URL); });
  href('yt-ch-btn', YT_CHANNEL_URL);
  href('f-yt',      YT_CHANNEL_URL);

  var ytEl = g('yt-embed');
  if(ytEl) ytEl.innerHTML = '<iframe src="https://www.youtube.com/embed/'+YT_VIDEO_ID+'?rel=0&modestbranding=1" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen allow="encrypted-media" loading="lazy" title="REBEL SMP YouTube"></iframe>';
})();

/* ---- gallery ---- */
(function buildGallery(){
  var grid = g('gallery-grid'); if(!grid) return;
  var html = '<div class="gallery-slideshow block-surface reveal" id="gallery-slideshow" tabindex="0" aria-roledescription="carousel" aria-label="REBEL SMP server gallery. Use the left and right arrow keys to change slides.">';
  html += '<div class="gallery-track">';
  GALLERY.forEach(function(item,index){
    html += '<div class="g-slide'+(index === 0 ? ' active' : '')+'" data-slide="'+index+'" aria-hidden="'+(index === 0 ? 'false' : 'true')+'">';
    html += '<button class="g-slide-button" type="button" onclick="openLightbox(\''+esc(item.src)+'\',\''+esc(item.caption)+'\')" aria-label="View '+esc(item.caption)+' in full screen">';
    html += '<img src="'+esc(item.src)+'" alt="'+esc(item.caption)+'" loading="'+(index === 0 ? 'eager' : 'lazy')+'">';
    html += '<span class="g-slide-caption">'+esc(item.caption)+'</span>';
    html += '</button></div>';
  });
  html += '</div>';
  html += '<button class="gallery-nav gallery-prev" type="button" data-gallery-prev aria-label="Previous slide">&#10094;</button>';
  html += '<button class="gallery-nav gallery-next" type="button" data-gallery-next aria-label="Next slide">&#10095;</button>';
  html += '<div class="gallery-dots" role="tablist" aria-label="Choose gallery slide">';
  GALLERY.forEach(function(item,index){
    html += '<button class="gallery-dot'+(index === 0 ? ' active' : '')+'" type="button" role="tab" data-gallery-dot="'+index+'" aria-label="Show '+esc(item.caption)+'" aria-selected="'+(index === 0 ? 'true' : 'false')+'"></button>';
  });
  html += '</div></div>';
  grid.innerHTML = html;

  var slideshow = g('gallery-slideshow');
  var slides = Array.prototype.slice.call(slideshow.querySelectorAll('.g-slide'));
  var dots = Array.prototype.slice.call(slideshow.querySelectorAll('.gallery-dot'));
  var current = 0;
  var timer = null;

  function showSlide(nextIndex){
    var safeIndex = (nextIndex + slides.length) % slides.length;
    if(safeIndex === current && slides[current].classList.contains('active')) return;
    slides[current].classList.remove('active');
    slides[current].setAttribute('aria-hidden','true');
    dots[current].classList.remove('active');
    dots[current].setAttribute('aria-selected','false');
    current = safeIndex;
    slides[current].classList.remove('fade-in');
    void slides[current].offsetWidth;
    slides[current].classList.add('active','fade-in');
    slides[current].setAttribute('aria-hidden','false');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-selected','true');
  }

  function startTimer(){
    clearInterval(timer);
    timer = setInterval(function(){ showSlide(current + 1); }, 3000);
  }

  slideshow.querySelector('[data-gallery-prev]').addEventListener('click',function(){
    showSlide(current - 1);
    startTimer();
  });
  slideshow.querySelector('[data-gallery-next]').addEventListener('click',function(){
    showSlide(current + 1);
    startTimer();
  });
  dots.forEach(function(dot,index){
    dot.addEventListener('click',function(){
      showSlide(index);
      startTimer();
    });
  });
  slideshow.addEventListener('mouseenter',function(){ clearInterval(timer); });
  slideshow.addEventListener('mouseleave',startTimer);
  slideshow.addEventListener('focusin',function(){ clearInterval(timer); });
  slideshow.addEventListener('focusout',function(){ startTimer(); });
  document.addEventListener('keydown',function(event){
    if(event.key === 'ArrowLeft' || event.key === 'ArrowRight'){
      var activeElement = document.activeElement;
      var editing = activeElement && activeElement.matches('input, textarea, select, [contenteditable="true"]');
      var gallerySection = g('gallery').getBoundingClientRect();
      var galleryVisible = gallerySection.top < window.innerHeight && gallerySection.bottom > 0;
      if(editing || (!slideshow.contains(activeElement) && !galleryVisible)) return;
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
      startTimer();
    }
  });

  startTimer();
})();

/* ---- lightbox ---- */
function openLightbox(src,alt){
  var img=g('lb-img'); if(img){ img.src=src; img.alt=alt||''; }
  g('lightbox').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  g('lightbox').classList.remove('open');
  document.body.style.overflow='';
}
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeLightbox(); });

/* ---- podium builder ---- */
function buildPodium(panelId, players, label){
  var el = g(panelId); if(!el) return;
  var html = '<div class="podium">';
  players.slice(0,3).forEach(function(p,i){
    var av = 'https://mc-heads.net/avatar/'+encodeURIComponent(p.avatar||p.name)+'/60';
    html += '<div class="p-card block-surface r'+(i+1)+' reveal">';
    html += '<div class="p-medal" role="img" aria-label="Rank '+(i+1)+'">'+(i+1)+'</div>';
    html += '<div class="p-avatar"><img src="'+esc(av)+'" alt="'+esc(p.name)+'" onerror="this.style.display=\'none\'"></div>';
    html += '<div class="p-name">'+esc(p.name)+'</div>';
    html += '<div class="p-val">'+esc(p.value)+'</div>';
    html += '<div class="p-lbl">'+esc(label)+'</div>';
    html += '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
}
buildPodium('panel-balance',  LB_BALANCE,  'Balance');
buildPodium('panel-playtime', LB_PLAYTIME, 'Playtime');
buildPodium('panel-kills',    LB_KILLS,    'Kills');

/* ---- tab switcher ---- */
function switchTab(id, btn){
  document.querySelectorAll('.lb-tab').forEach(function(t){ t.classList.remove('active'); });
  document.querySelectorAll('.lb-panel').forEach(function(p){ p.classList.remove('active'); });
  btn.classList.add('active');
  var panel = g('panel-'+id);
  if(panel){
    panel.classList.add('active');
    panel.querySelectorAll('.reveal').forEach(function(r){
      r.classList.remove('vis');
      setTimeout(function(){ r.classList.add('vis'); }, 60);
    });
  }
}

/* ---- Hall of Fame ---- */
(function buildHOF(){
  var el = g('hof-wrap'); if(!el) return;
  var html = '<div class="hof block-surface reveal">';
  html += '<div class="hof-hdr"><h3>'+iconSvg('flame')+' Hall of Flame</h3><p>Legends of REBEL SMP</p></div>';
  html += '<div class="hof-grid">';
  HALL_OF_FAME.slice(0,5).forEach(function(h){
    html += '<div class="hof-card block-surface">';
    html += '<div class="hof-ico">'+iconSvg(h.icon)+'</div>';
    html += '<div class="hof-ttl">'+esc(h.title)+'</div>';
    html += '<div class="hof-name">'+esc(h.name)+'</div>';
    html += '<div class="hof-desc">'+esc(h.desc)+'</div>';
    html += '</div>';
  });
  html += '</div></div>';
  el.innerHTML = html;
})();

/* ---- News ---- */
(function buildNews(){
  var el = g('news-layout'); if(!el) return;
  var f = NEWS_FEATURED;
  var html = '<div class="news-feat block-surface reveal">';
  html += '<div class="news-thumb">'+iconSvg(f.icon)+'</div>';
  html += '<div class="news-body">';
  html += '<span class="news-tag">'+esc(f.tag)+'</span>';
  html += '<h3>'+esc(f.title)+'</h3>';
  html += '<p>'+esc(f.body)+'</p>';
  html += '<div class="news-date">'+iconSvg('calendar')+' '+esc(f.date)+'</div>';
  html += '</div></div>';
  html += '<div class="news-list">';
  NEWS_ITEMS.forEach(function(n){
    html += '<div class="n-item block-surface reveal">';
    html += '<span class="news-tag">'+esc(n.tag)+'</span>';
    html += '<h4>'+esc(n.title)+'</h4>';
    html += '<div class="news-date">'+iconSvg('calendar')+' '+esc(n.date)+'</div>';
    html += '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
})();

/* ---- Reveal on scroll ---- */
var revObs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('vis'); });
},{ threshold: 0.07 });
document.querySelectorAll('.reveal').forEach(function(el){ revObs.observe(el); });

/* ---- Counter animation ---- */
var counted = new Set();
var cntObs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting && !counted.has(e.target)){
      counted.add(e.target);
      var target = parseInt(e.target.dataset.target)||0;
      var el = e.target, cur = 0, step = Math.ceil(target/55);
      var tid = setInterval(function(){
        cur = Math.min(cur+step, target);
        el.textContent = cur.toLocaleString();
        if(cur >= target) clearInterval(tid);
      }, 20);
    }
  });
},{ threshold: 0.3 });
document.querySelectorAll('[data-target]').forEach(function(el){ cntObs.observe(el); });

/* ---- Live Server Status ---- */
function fetchServerStatus(){
  fetch('https://api.mcsrvstat.us/bedrock/3/'+SERVER_IP, { cache:'no-cache' })
    .then(function(r){ return r.json(); })
    .then(function(d){
      var online = d && d.online;
      var pl = online && d.players ? d.players.online : 0;
      var mx = online && d.players ? d.players.max : '?';
      var dot = document.querySelector('.pill.live .pill-dot');
      if(online){
        if(dot){ dot.style.background='#00ff88'; dot.style.boxShadow='0 0 5px #00ff88'; }
        txt('pill-status','Online');
        txt('pill-players', pl);
        txt('about-status','Online');
        txt('about-players', pl+' / '+mx);
      } else {
        if(dot){ dot.style.background='#ff4444'; dot.style.boxShadow='0 0 5px #ff4444'; }
        txt('pill-status','Offline');
        txt('pill-players','0');
        txt('about-status','Offline');
        txt('about-players','0 / 0');
      }
    })
    .catch(function(){
      txt('pill-status','Status unavailable');
      txt('about-status','Status unavailable');
    });
}
fetchServerStatus();
setInterval(fetchServerStatus, 60000);

/* ---- Live Discord Widget ---- */
function fetchDiscord(){
  var id = DISCORD_SERVER_ID;
  if(!id || id === 'YOUR_SERVER_ID'){
    showDcFallback('Put your Discord Server ID in the config at the top of this file.');
    return;
  }
  fetch('https://discord.com/api/guilds/'+id+'/widget.json', { cache:'no-cache' })
    .then(function(r){
      if(!r.ok) throw new Error('Widget disabled or wrong ID');
      return r.json();
    })
    .then(function(d){
      var members = d.members || [];
      var count = members.length;
      txt('pill-dc', count);
      txt('dc-online', count);
      txt('dc-total', d.presence_count || count);
      txt('w-online-txt', count+' members online');
      txt('w-foot','Live · updated '+new Date().toLocaleTimeString());

      var list = g('member-list');
      if(!list) return;
      if(count === 0){
        list.innerHTML = '<div class="dc-msg">No visible members right now.</div>';
        return;
      }
      list.innerHTML = '';
      members.slice(0,20).forEach(function(m){
        var av = m.avatar_url || ('https://cdn.discordapp.com/embed/avatars/'+(Math.floor(Math.random()*5))+'.png');
        var st = m.status || 'online';
        var act = (m.game && m.game.name) || (st==='dnd' ? 'Do Not Disturb' : st==='idle' ? 'Away' : 'Playing Minecraft');
        var clr = st==='dnd' ? '#ed4245' : st==='idle' ? '#faa81a' : '#57f287';
        var div = document.createElement('div');
        div.className = 'm-item';
        div.innerHTML =
          '<div class="m-av"><img src="'+esc(av)+'" alt="'+esc(m.username)+'" onerror="this.src=\'https://cdn.discordapp.com/embed/avatars/0.png\'">'
          +'<div class="m-sdot" style="background:'+clr+';box-shadow:0 0 4px '+clr+'"></div></div>'
          +'<div><div class="m-name">'+esc(m.username)+'</div><div class="m-act">'+esc(act)+'</div></div>';
        list.appendChild(div);
      });
    })
    .catch(function(err){
      showDcFallback('Enable Widget: Discord Server Settings → Widget → Enable Server Widget');
    });
}

function showDcFallback(msg){
  txt('pill-dc','—'); txt('dc-online','—'); txt('dc-total','—');
  txt('w-online-txt','Widget offline');
  txt('w-foot', msg || 'Widget not enabled');
  var list = g('member-list');
  if(!list) return;
  list.innerHTML =
    '<div class="dc-msg">'
    +'<div class="dc-msg-ico">'+iconSvg('chat')+'</div>'
    +'<div style="color:#dcddde;font-weight:700;margin-bottom:6px">Join REBEL SMP Discord</div>'
    +'<div style="color:#555;font-size:.74rem;margin-bottom:14px;max-width:220px;line-height:1.5">'+esc(msg||'')+'</div>'
    +'<a class="dc-fallback-btn" href="'+esc(DISCORD_INVITE_URL)+'" target="_blank">JOIN DISCORD →</a>'
    +'</div>';
}
fetchDiscord();
setInterval(fetchDiscord, 30000);

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  });
}

function startHeroTyping(){
  var lines = Array.prototype.slice.call(document.querySelectorAll('#hero-title [data-typing-text]'));
  if(!lines.length) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    lines.forEach(function(line){ line.classList.remove('typing-pending'); });
    return;
  }

  lines.forEach(function(line){ line.textContent = ''; });
  var lineIndex = 0;
  var characterIndex = 0;

  function typeNextCharacter(){
    var line = lines[lineIndex];
    var text = line.getAttribute('data-typing-text');
    if(characterIndex < text.length){
      line.appendChild(document.createTextNode(text.charAt(characterIndex)));
      characterIndex++;
      window.setTimeout(typeNextCharacter,110);
      return;
    }

    if(lineIndex < lines.length - 1){
      line.classList.remove('typing-active');
      lineIndex++;
      characterIndex = 0;
      lines[lineIndex].classList.remove('typing-pending');
      lines[lineIndex].classList.add('typing-active');
      window.setTimeout(typeNextCharacter,180);
    }else{
      line.classList.remove('typing-active');
    }
  }

  lines[0].classList.remove('typing-pending');
  lines[0].classList.add('typing-active');
  typeNextCharacter();
}

(function hideSiteLoader(){
  var loader = g('site-loader');
  if(!loader) return;

  var hidden = false;
  function hide(){
    if(hidden) return;
    hidden = true;
    loader.classList.add('is-hidden');
    startHeroTyping();
  }

  if(document.readyState === 'complete') hide();
  else window.addEventListener('load',hide,{once:true});
  window.setTimeout(hide,6000);
})();

(function addCursorTrail(){
  if(!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var trail = document.createElement('div');
  trail.id = 'cursor-trail';
  trail.setAttribute('aria-hidden','true');
  document.body.appendChild(trail);

  var lastX = 0;
  var lastY = 0;
  var lastTime = 0;
  document.addEventListener('pointermove',function(event){
    if(event.pointerType === 'touch') return;

    var now = performance.now();
    var dx = event.clientX - lastX;
    var dy = event.clientY - lastY;
    if(now - lastTime < 34 || dx * dx + dy * dy < 36) return;

    lastX = event.clientX;
    lastY = event.clientY;
    lastTime = now;

    var spark = document.createElement('span');
    spark.className = 'cursor-spark';
    spark.style.left = event.clientX + 'px';
    spark.style.top = event.clientY + 'px';
    spark.style.setProperty('--spark-drift-x',(Math.random() * 24 - 12) + 'px');
    spark.style.setProperty('--spark-drift-y',(Math.random() * 22 - 18) + 'px');
    spark.addEventListener('animationend',function(){ spark.remove(); },{once:true});
    trail.appendChild(spark);
  });
})();
