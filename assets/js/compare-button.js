/* 작업 페이지 오른쪽 위 전후 비교 버튼: 처음 만든 이미지 페이지 ↔ 새로 만든 페이지 */
(function(){
  var pairs=[ /* [처음 페이지, 새 페이지] */
    ['portfolio-details-d1.html','portfolio-details-d1-web.html'], /* 매직샵 */
    ['portfolio-details-d3.html','portfolio-details-d3-web.html'], /* 연동이 */
    ['portfolio-details-d4.html','portfolio-details-d4-web.html'], /* 한입 */
    ['portfolio-details-s2.html','portfolio-details-m6-web.html']  /* CK 상세페이지 */
  ];
  var here=location.pathname.split('/').pop().replace(/(\.html)?$/,'.html'),to,isNew;
  pairs.forEach(function(p){if(p[0]==here){to=p[1];isNew=false}if(p[1]==here){to=p[0];isNew=true}});
  if(!to)return;
  var css='.mycmp{position:fixed;right:28px;top:28px;z-index:45;box-sizing:border-box;height:56px;display:flex;align-items:center;gap:12px;padding:0 22px 0 10px;border-radius:999px;'
   +'background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.8);box-shadow:0 10px 30px rgba(30,20,60,.2);'
   +'color:#16151a;text-decoration:none;white-space:nowrap;font:700 16px/1 Pretendard,"Pretendard Variable",system-ui,"Malgun Gothic",sans-serif;letter-spacing:-.02em;transition:background .25s,color .25s,transform .3s,opacity .3s,visibility .3s;animation:mycmp 3.2s ease-in-out infinite}'
   +'.mycmp b{padding:11px 13px;border-radius:999px;background:#6d4fd8;color:#fff;font-weight:700;font-size:13px;line-height:1;letter-spacing:.04em;transition:background .25s,color .25s}'
   +'.mycmp:hover,.mycmp:focus-visible{background:#6d4fd8;color:#fff;animation:none;outline:none}.mycmp:focus-visible{box-shadow:0 0 0 3px #fff,0 0 0 6px #6d4fd8}'
   +'.mycmp:hover b,.mycmp:focus-visible b{background:#fff;color:#6d4fd8}'
   +'@keyframes mycmp{0%,70%,100%{translate:0 0}78%{translate:0 -5px}86%{translate:0 0}92%{translate:0 -2px}}'
   +'@media(max-width:700px){.mycmp{right:14px;height:46px;padding:0 16px 0 7px;gap:9px;font-size:14px}.mycmp b{padding:10px 11px;font-size:12px}'
   +'.mycmp.off{opacity:0;visibility:hidden;transform:translateY(-12px)}}'
   +'@media(prefers-reduced-motion:reduce){.mycmp{animation:none;transition:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var a=document.createElement('a');a.className='mycmp';a.href=to;
  a.innerHTML=isNew?'<b>BEFORE</b>처음 버전 보기':'<b>AFTER</b>새 버전 보기';
  document.body.appendChild(a);
  /* 뒤로가기 버튼과 같은 높이. 페이지 배율(zoom)과 상관없이 같은 크기 */
  function place(){
    a.style.zoom=1/(parseFloat(getComputedStyle(document.documentElement).zoom)||1);
    var bk=document.querySelector('.mybk');if(bk&&bk.style.top)a.style.top=bk.style.top}
  place();addEventListener('load',place);addEventListener('resize',place);setTimeout(place,820);
  /* 휴대폰: 내려 읽는 동안에는 숨고, 위로 올리면 다시 보임 */
  var last=scrollY;
  addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-last)<8)return;a.classList.toggle('off',y>last&&y>200);last=y},{passive:true});
})();
