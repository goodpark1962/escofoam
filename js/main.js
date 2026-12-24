(function(){
  var $ = function(s){return document.querySelector(s)}, $$ = function(s){return [].slice.call(document.querySelectorAll(s))};

  // 모바일 메뉴
  var burger = $(".burger"), menu = $(".menu");
  burger.addEventListener("click", function(){
    var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", function(){ menu.classList.remove("open"); });

  // 스크롤 등장 + 막대그래프
  function show(el){
    el.classList.add("in");
    $$(".bar").forEach.call(el.querySelectorAll(".bar"), function(b){ b.style.width = b.dataset.w + "%"; });
  }
  var targets = $$(".rv, .panel");
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } });
    }, {threshold:.2});
    targets.forEach(function(t){ io.observe(t); });
  } else targets.forEach(show);

  // 문의 유형 탭
  var kind = "material";
  function setKind(k){
    kind = k;
    $$(".tabs button").forEach(function(b){ b.classList.toggle("on", b.dataset.kind === k); });
  }
  $$(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ setKind(b.dataset.kind); }); });
  $$("[data-tab]").forEach(function(a){ a.addEventListener("click", function(){ setKind(a.dataset.tab); }); });

  // 설정값 표시
  if (SITE.certNo) $("#certNo").textContent = " 인정번호 " + SITE.certNo;
  if (SITE.operator) $("#operator").textContent = "· 판매·운영 " + SITE.operator;
  var d = [];
  if (SITE.telMaterial) d.push((SITE.telInstall ? "자재 견적" : "견적·시공 상담") + ' <b><a href="tel:' + SITE.telMaterial.replace(/-/g,"") + '">' + SITE.telMaterial + "</a></b>");
  if (SITE.telInstall) d.push("시공 상담 <b>" + SITE.telInstall + "</b>");
  if (SITE.email) d.push('이메일 <b><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></b>");
  $("#direct").innerHTML = d.join(" &nbsp;·&nbsp; ");

  // 문의 전송 (방문자의 메일 프로그램을 엽니다)
  $("#inq").addEventListener("submit", function(e){
    e.preventDefault();
    var f = e.target, msg = $("#msg");
    if (!f.name.value.trim() || !f.tel.value.trim()){ msg.textContent = "회사명/담당자와 연락처를 입력해 주세요."; return; }
    if (!SITE.email){ msg.textContent = "문의 접수 준비 중입니다. 곧 연락처를 안내해 드리겠습니다."; return; }
    var label = kind === "install" ? "자재+시공" : "자재 구매";
    var body = [
      "문의 유형: " + label,
      "회사명/담당자: " + f.name.value,
      "연락처: " + f.tel.value,
      "현장 위치: " + f.site.value,
      "건물 용도: " + f.use.value,
      "시공 면적(㎡): " + f.area.value,
      "희망 두께·일정: " + f.spec.value,
      "", f.memo.value
    ].join("\n");
    location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("[" + label + " 문의] " + f.name.value) + "&body=" + encodeURIComponent(body);
    msg.textContent = "메일 프로그램이 열립니다. 전송 버튼을 눌러 주세요.";
  });
})();
