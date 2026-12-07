/* パソコンで LINE のボタンを押したとき、同じ行き先の QR を出す。スマホ・タブレットでは何もしない。
   作り直しは tools/pcqr_build.py（このファイルを手で直さない） */
(function(){
var ua=navigator.userAgent;
if(/iPhone|iPad|iPod|Android/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))return;
var MAP={"https://line.me/R/oaMessage/@260picvu/?%E6%A1%88%E5%B8%8C%E6%9C%9B":"q1","https://line.me/R/oaMessage/@260picvu/?%E7%82%B9%E6%A4%9C%E5%B8%8C%E6%9C%9B":"q2","https://line.me/R/oaMessage/@260picvu/?%E7%A2%BA%E8%AA%8D":"q3","https://line.me/R/oaMessage/@260picvu/?%E9%A0%BC%E3%82%80%E5%89%8D%E3%81%AE3%E6%9E%9A%E3%81%8C%E3%81%BB%E3%81%97%E3%81%84%E3%81%A7%E3%81%99":"q4","https://line.me/R/oaMessage/@260picvu/?AI%E3%81%AE%E7%82%B9%E6%A4%9C%E5%B8%8C%E6%9C%9B":"q5","https://line.me/R/oaMessage/@260picvu/?LP%E7%9B%B8%E8%AB%87%E4%BC%9A%EF%BC%88%E7%84%A1%E6%96%99%E3%83%BBZoom30%E5%88%86%EF%BC%89%E3%82%92%E4%BA%88%E7%B4%84%E3%81%97%E3%81%9F%E3%81%84%E3%81%A7%E3%81%99%E3%80%82":"q6"},pq,img,txt,note;
function build(){
var st=document.createElement("style");
st.textContent=".pcqr{position:fixed;inset:0;z-index:2147483000;background:rgba(11,59,64,.55);display:none;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}.pcqr.on{display:flex}.pcqr .bx{background:#fff;border-radius:22px;max-width:480px;width:100%;max-height:96vh;overflow:auto;padding:32px 30px 26px;box-sizing:border-box;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25);font-family:'M PLUS Rounded 1c','Hiragino Maru Gothic ProN','Hiragino Sans','Yu Gothic',sans-serif;color:#17363a}.pcqr h2{margin:0 0 10px;padding:0;border:0;background:none;font-size:26px;font-weight:900;color:#0E7C86;line-height:1.4;letter-spacing:0}.pcqr p{margin:0 0 14px;padding:0;font-size:18px;font-weight:700;line-height:1.8;color:#17363a}.pcqr img{display:block;margin:0 auto 14px;padding:8px;border:3px solid #06C755;border-radius:16px;width:250px;height:250px;background:#fff;box-sizing:content-box}.pcqr .nt{font-size:16px;line-height:1.7;color:#4b6a6d;margin:0 0 18px}.pcqr button{appearance:none;border:2px solid #0E7C86;background:#fff;color:#0E7C86;font:inherit;font-size:17px;font-weight:900;border-radius:999px;padding:10px 34px;cursor:pointer}";
document.head.appendChild(st);
pq=document.createElement("div");pq.className="pcqr";pq.setAttribute("role","dialog");pq.setAttribute("aria-modal","true");pq.setAttribute("aria-label","スマホのカメラで読み取ってください");
pq.innerHTML='<div class="bx"><h2>スマホのカメラで<br>読み取ってください</h2><p class="tx"></p><img alt="LINEを開くQR" width="250" height="250"><p class="nt"></p><button type="button">閉じる</button></div>';
document.body.appendChild(pq);
img=pq.querySelector("img");txt=pq.querySelector(".tx");note=pq.querySelector(".nt");
pq.querySelector("button").addEventListener("click",close);
pq.addEventListener("click",function(e){if(e.target===pq)close()});
addEventListener("keydown",function(e){if(e.key==="Escape")close()});
}
function close(){pq&&pq.classList.remove("on")}
function open(href){
if(!pq)build();
var k=MAP[href],m="";try{m=decodeURIComponent((href.split("/?")[1]||"").replace(/\+/g," "))}catch(e){}
img.src="/pcqr/"+(k||"tomodachi")+".svg";
if(k){txt.innerHTML="LINEが開きます。<br>そのまま送信を押してください。";note.textContent=m?"送られる文：「"+m+"」":"LINEは、スマホで開きます。"}
else{txt.innerHTML="LINEの友だち追加が開きます。";note.textContent=m?"追加したあと、「"+m+"」と送ってください。":"LINEは、スマホで開きます。"}
pq.classList.add("on");
try{window.clarity&&clarity("event","LineQrPc")}catch(e){}
}
document.addEventListener("click",function(e){
var a=e.target&&e.target.closest?e.target.closest('a[href^="https://line.me/R/oaMessage/"]'):null;
if(!a)return;e.preventDefault();open(a.getAttribute("href"));
},true);
})();
