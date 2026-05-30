const music =
document.getElementById("music");

const btn =
document.getElementById("playBtn");

btn.addEventListener("click",()=>{

if(music.paused){

music.play();

btn.textContent =
"⏸ Pausar";

}else{

music.pause();

btn.textContent =
"▶ Reproducir";

}

});