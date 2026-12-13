/* 작업 페이지 왼쪽 위 둥근 뒤로가기 버튼 */
(function(){
  var css='.mybk{position:fixed;left:28px;top:28px;z-index:2147483000;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;'
   +'background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.8);'
   +'box-shadow:0 10px 30px rgba(30,20,60,.16);color:#16151a;text-decoration:none;transition:background .25s,color .25s,transform .25s}'
   +'.mybk svg{width:22px;height:22px}'
   +'.mybk:hover,.mybk:focus-visible{background:#6d4fd8;color:#fff;transform:translateX(-3px);outline:none}'
   +'.mybk .mybk-tip{position:absolute;left:68px;white-space:nowrap;font:600 14px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;padding:9px 14px;border-radius:999px;background:#16151a;color:#fff;opacity:0;transform:translateX(-6px);transition:.25s;pointer-events:none}'
   +'.mybk:hover .mybk-tip,.mybk:focus-visible .mybk-tip{opacity:1;transform:none}'
   +'@media(max-width:700px){.mybk{left:14px;width:46px;height:46px}.mybk svg{width:19px;height:19px}.mybk .mybk-tip{display:none}}'
   +'@media(prefers-reduced-motion:reduce){.mybk,.mybk .mybk-tip{transition:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var a=document.createElement('a');a.className='mybk';a.href='index.html#featured-projects';a.setAttribute('aria-label','포트폴리오로 돌아가기');
  a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span class="mybk-tip">포트폴리오로</span>';
  a.addEventListener('click',function(e){
    var r=document.referrer,same=false;try{same=r&&new URL(r).origin==location.origin}catch(x){}
    if(same&&history.length>1){e.preventDefault();history.back()}
  });
  document.body.appendChild(a);
  /* 페이지 자체 상단 메뉴가 고정돼 있으면 그 아래로 */
  function place(){
    var top=28,base=innerWidth<=700?14:28;top=base;
    var els=document.querySelectorAll('body *');
    for(var i=0;i<els.length;i++){var el=els[i];if(el===a||a.contains(el))continue;var cs=getComputedStyle(el);
      if((cs.position=='fixed'||cs.position=='sticky')&&cs.display!='none'&&cs.visibility!='hidden'&&+cs.opacity>0){
        var b=el.getBoundingClientRect();if(b.top<=4&&b.height>0&&b.height<160&&b.width>innerWidth*.5&&b.left<120)top=Math.max(top,b.bottom+base*.6)}}
    a.style.top=Math.round(top)+'px'}
  place();addEventListener('load',place);addEventListener('resize',place);setTimeout(place,800);
})();
