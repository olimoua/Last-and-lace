/* ============================================================
   LAST + LACE — App shell + inline SVG icon system
   ============================================================ */
(function (global) {

  const I = {
    dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/>',
    inventory:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5"/><path d="M12 12v9"/>',
    diamond:'<path d="M12 3 2.5 9 12 21l9.5-12z"/><path d="M2.5 9h19"/><path d="M9 3 7 9l5 12 5-12-2-6"/>',
    badge:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><circle cx="12" cy="10" r="2.4"/><path d="M8 16.2c0-2 1.9-3 4-3s4 1 4 3"/>',
    priority:'<path d="M12 4v9"/><circle cx="12" cy="18.5" r="1.1" fill="currentColor" stroke="none"/>',
    bell:'<path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8.5-2.5 8.5h17S18 15 18 8.5"/><path d="M13.7 20.5a2 2 0 0 1-3.4 0"/>',
    share:'<path d="M12 15.5V4"/><path d="M8.2 7.8 12 4l3.8 3.8"/><path d="M6 11.5H5.2A1.2 1.2 0 0 0 4 12.7v6.1A1.2 1.2 0 0 0 5.2 20h13.6a1.2 1.2 0 0 0 1.2-1.2v-6.1a1.2 1.2 0 0 0-1.2-1.2H18"/>',
    more:'<circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
    sparkle:'<path d="M12 2.5 14.1 9 20.5 11 14.1 13 12 19.5 9.9 13 3.5 11 9.9 9z" fill="currentColor" stroke="none"/><path d="M19 3.5 19.7 5.5 21.5 6.2 19.7 7 19 9 18.3 7 16.5 6.2 18.3 5.5z" fill="currentColor" stroke="none" opacity=".75"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/>',
    up:'<path d="M12 20V4"/><path d="m6 10 6-6 6 6"/>',
    forward:'<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
    back:'<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
    doc:'<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4"/><path d="M9 13h6M9 17h5"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    check:'<path d="M5 12.5 9.5 17 19 6.5"/>',
    close:'<path d="M6 6 18 18M18 6 6 18"/>',
    warning:'<path d="M12 3.5 21 19H3z"/><path d="M12 10v4"/><circle cx="12" cy="16.8" r="0.7" fill="currentColor" stroke="none"/>',
    truck:'<path d="M3 6.5h11v9H3z"/><path d="M14 9.5h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/>',
    trendup:'<path d="M3 17 9.5 10.5l4 4L21 7"/><path d="M15.5 7H21v5.5"/>',
    trenddown:'<path d="M3 7 9.5 13.5l4-4L21 17"/><path d="M15.5 17H21v-5.5"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 3v4M16 3v4"/>',
    tune:'<path d="M5 21v-6M5 11V3M12 21v-8M12 9V3M19 21v-4M19 13V3"/><path d="M2.5 15h5M9.5 9h5M16.5 17h5"/>',
    groups:'<circle cx="9" cy="9" r="3"/><path d="M3.2 19.5c0-3.2 2.8-5 5.8-5s5.8 1.8 5.8 5"/><circle cx="17.5" cy="8" r="2.3"/><path d="M16.5 14c3 .1 4.8 2 4.8 5"/>',
    star:'<path d="m12 3 2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.8 6 20.4l1.4-6.3L2.6 9.5l6.4-.6z"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>',
    add:'<path d="M12 5v14M5 12h14"/>',
    gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2 7.3 7.3M16.7 16.7l2.1 2.1M18.8 5.2 16.7 7.3M7.3 16.7l-2.1 2.1"/>',
    store:'<path d="M4.5 9.5 6 4h12l1.5 5.5"/><path d="M4.5 9.5h15M6 9.8V20h12V9.8"/><path d="M4.5 9.5a2.4 2.4 0 0 0 4.9 0 2.4 2.4 0 0 0 4.9 0 2.4 2.4 0 0 0 4.7 0"/>',
    payments:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.4"/><path d="M6 9.5v5M18 9.5v5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
    note:'<path d="M4 4h16v10.5L14.5 20H4z"/><path d="M20 14.5h-5.5V20"/>',
    person:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
    bolt:'<path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z"/>',
    map:'<path d="M9 4 3 6.2v14l6-2.2 6 2.2 6-2.2v-14L15 6.2z"/><path d="M9 4v13.8M15 6.2V20"/>',
    edit:'<path d="M4 20h4.5L20 8.5 15.5 4 4 15.5z"/><path d="m13.5 6 4.5 4.5"/>',
    location:'<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    arrowdown:'<path d="M12 4v16"/><path d="m6 14 6 6 6-6"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-.5-.2-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-7.7-9-7.7z"/><circle cx="7.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="8" r="1.1" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1.1" fill="currentColor" stroke="none"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/>',
    puzzle:'<path d="M9 4.5a1.8 1.8 0 0 1 3.6 0c0 .5-.2.9-.4 1.3-.2.3-.2.7 0 1 .2.3.6.4 1 .4h2.4a1 1 0 0 1 1 1v2.4c0 .4.1.8.4 1 .3.2.7.2 1-.0.4-.3.8-.5 1.3-.5a1.8 1.8 0 0 1 0 3.6c-.5 0-.9-.2-1.3-.4-.3-.2-.7-.2-1 0-.3.2-.4.6-.4 1V19a1 1 0 0 1-1 1h-2.4c-.4 0-.8.1-1 .4-.2.3-.2.7 0 1 .2.4.4.8.4 1.3a1.8 1.8 0 0 1-3.6 0H5.5a1 1 0 0 1-1-1v-2.5c0-.4-.1-.8-.4-1-.3-.2-.7-.2-1 0-.4.2-.8.4-1.3.4a1.8 1.8 0 0 1 0-3.6c.5 0 .9.2 1.3.4.3.2.7.2 1 0 .3-.2.4-.6.4-1V8.6a1 1 0 0 1 1-1H8c.4 0 .8-.1 1-.4.2-.3.2-.7 0-1-.2-.4-.4-.8-.4-1.3z"/>',
    download:'<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',
    chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    attach:'<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    emoji:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14s1.5 2 3.5 2 3.5-2 3.5-2"/><circle cx="9.5" cy="10" r="0.8" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10" r="0.8" fill="currentColor" stroke="none"/>'
  };

  function svg(name){ return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[name]||'') + '</svg>'; }
  function ic(name, cls){ return '<span class="ic'+(cls?' '+cls:'')+'">'+svg(name)+'</span>'; }
  function paintIcons(root){
    (root||document).querySelectorAll('[data-ic]').forEach(function(el){ el.innerHTML = svg(el.getAttribute('data-ic')); });
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  const NAV = [
    { id:'hub',       label:'Hub',         icon:'dashboard', href:'hub.html' },
    { id:'inventory', label:'Inventory',   icon:'inventory', href:'inventory.html' },
    { id:'vip',       label:'VIP Clients', icon:'diamond',   href:'vip-health.html' },
    { id:'staff',     label:'Staff',       icon:'badge',     href:'staff.html' },
    { id:'integrations', label:'Integrations', icon:'puzzle',  href:'#' },
    { id:'settings',  label:'Settings',    icon:'gear',      href:'#' },
  ];

  const BOUTIQUES = [
    { label:'Flagship',      href:'riverside.html', flagged:false },
    { label:'Highland Park', href:'riverside.html', flagged:false },
    { label:'Riverside',     href:'riverside.html', flagged:true },
  ];

  const MESSAGES = [
    { id:'flagship',  name:'Annika Lindqvist', initials:'AL', role:'Flagship',      preview:'Great week \u2014 Theo just closed another Edward Green.', time:'Yesterday', unread:0 },
    { id:'highland',  name:'Saoirse Hartwell', initials:'SH', role:'Highland Park', preview:'Caspian is on a run \u2014 $6.3k so far in May.', time:'3h ago', unread:0 },
    { id:'riverside', name:'Tobias Greenwood', initials:'TG', role:'Riverside',     preview:'Can we talk about Saturday coverage?', time:'2h ago', unread:2 },
  ];

  function renderNav(cfg){
    var host = document.querySelector('[data-ll-nav]'); if(!host) return;
    var b = cfg.brand || { mark:'LAST + LACE', sub:'Boutique Operations' };
    var badges = cfg.badges || {};
    var msgActive = cfg.active === 'chat';

    var navItems = NAV.map(function(n){
      var active = n.id === cfg.active;
      var c = badges[n.id];
      var cnt = c == null ? '' : '<span class="count'+(c.alert?' alert':'')+'">'+esc(c.value!=null?c.value:c)+'</span>';
      return '<a class="nav-item'+(active?' active':'')+'" href="'+n.href+'">'+ic(n.icon)+'<span class="nav-label">'+n.label+'</span>'+cnt+'</a>';
    }).join('');

    var boutiques = BOUTIQUES.map(function(x){
      return '<a class="boutique'+(x.flagged?' flagged':'')+'" href="'+x.href+'"><span class="nav-label">'+x.label+'</span>'+(x.flagged ? ic('priority','flag') : '<span class="bdot"></span>')+'</a>';
    }).join('');

    var msgs = MESSAGES.map(function(m){
      var href = 'Teams Chat.html?mgr='+m.id;
      var isActive = cfg.active === 'chat' && cfg.chatMgr === m.id;
      var unread = m.unread > 0 ? '<span class="count alert">'+m.unread+'</span>' : '';
      return '<a class="msg-item'+(isActive?' active':'')+'" href="'+href+'">'
        + '<span class="avatar avatar-sm"'+( m.id==='riverside' ? ' style="background:var(--red-soft);color:var(--red)"' : '')+'>'+m.initials+'</span>'
        + '<span class="msg-meta"><span class="msg-name">'+m.name+'</span><span class="msg-preview">'+esc(m.preview)+'</span></span>'
        + '<span class="msg-time">'+m.time+'</span>'
        + unread
        + '</a>';
    }).join('');

    host.innerHTML =
      '<div class="side-brand"><div class="mark">'+b.mark+'</div><div class="sub label-sm">'+b.sub+'</div></div>'
      + '<div class="side-scroll">'
      +   '<div class="nav-group"><span class="label-sm">Studio</span><nav class="stack gap1">'+navItems+'</nav></div>'
      +   '<div class="nav-group"><span class="label-sm">Boutiques</span><nav class="stack gap1">'+boutiques+'</nav></div>'
      +   '<div class="nav-group"><span class="label-sm">Messages</span><nav class="stack" style="gap:2px">'+msgs+'</nav></div>'
      + '</div>'
      + '<a class="side-user" href="#"><span class="avatar avatar-md avatar-ink">MR</span>'
      +   '<span class="meta"><span class="label-sm" style="display:block">Marisol R.</span><span class="text-xs t-2">Settings</span></span></a>';
  }

  function renderLacey(cfg){
    var head = document.querySelector('[data-ll-lacey-head]');
    var foot = document.querySelector('[data-ll-lacey-foot]');
    var l = cfg.lacey || {};
    if(head) head.innerHTML =
      '<div class="lacey-id"><span class="lacey-avatar">'+ic('sparkle')+'</span>'
      + '<span class="stack"><span class="lacey-name">Lacey AI</span>'+(l.sub?'<span class="lacey-sub label-sm t-2">'+l.sub+'</span>':'')+'</span></div>'
      + '<button class="iconbtn">'+ic('more')+'</button>';
    if(foot) foot.innerHTML =
      '<div class="input-wrap"><span class="lead">'+ic('search')+'</span>'
      + '<input class="input input-icon input-pill" placeholder="'+esc(l.placeholder||'Ask Lacey\u2026')+'"/>'
      + '<button class="iconbtn tail">'+ic('up')+'</button></div>'
      + '<div class="lacey-ver label-sm">Lacey AI Assistant \u00b7 v2.4.0</div>';
  }

  global.LL = {
    icon: ic,
    svg: svg,
    paint: paintIcons,
    init: function(cfg){
      cfg = cfg || {};
      renderNav(cfg);
      renderLacey(cfg);
      paintIcons(document);
      document.title = (cfg.title ? cfg.title + ' \u00b7 ' : '') + 'Last + Lace';
    }
  };
})(window);
