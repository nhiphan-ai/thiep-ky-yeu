const btn=document.getElementById("openBtn");
const music=document.getElementById("music");

/* bật nhạc + hiệu ứng */
btn.onclick=()=>{
    music.play();
    fireworks();
    bubbles();
    btn.innerText="CAM ON EM VI DA DEN";
};

/* pháo hoa */
function fireworks(){
    for(let i=0;i<120;i++){
        let s=document.createElement("div");
        s.className="spark";

        let x=(Math.random()-0.5)*600+"px";
        let y=(Math.random()-0.5)*600+"px";

        s.style.setProperty("--x",x);
        s.style.setProperty("--y",y);

        s.style.left=innerWidth/2+"px";
        s.style.top=innerHeight/2+"px";

        document.body.appendChild(s);
        setTimeout(()=>s.remove(),1200);
    }
}

/* bong bóng */
function bubbles(){
    setInterval(()=>{
        let b=document.createElement("div");
        b.className="bubble";

        b.style.left=Math.random()*100+"vw";
        b.style.animationDuration=(Math.random()*5+5)+"s";

        document.body.appendChild(b);
        setTimeout(()=>b.remove(),10000);
    },300);
}

/* parallax chuột */
document.addEventListener("mousemove",e=>{
    let x=(e.clientX/window.innerWidth-0.5)*30;
    let y=(e.clientY/window.innerHeight-0.5)*30;

    document.getElementById("card").style.transform=
        `rotateY(${x}deg) rotateX(${-y}deg)`;
});
