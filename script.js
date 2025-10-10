button = document.getElementById("startBtn"); {
    button.addEventListener("click", () => {
        level1();
        if (audio.paused) { 
            audio.play();  
        }
    })
}

dino = document.querySelector(".dino");
obstacle = document.querySelector(".obstacle");
gamecontainer = document.querySelector(".gamecontainer");
gameover = document.querySelector(".gameover");

score= 9;
cross = true;
rotate=true

audiogo = new Audio("music_cry.mp3");
audio = new Audio("music.mp3");

document.onkeydown = function (e) {
    
    console.log("Key code is :", e.code);
    if (e.code == "ArrowUp") {
        dino = document.querySelector(".dino");
        dino.classList.add("animateDino");
        setTimeout(() => {
            dino.classList.remove("animateDino");
        },1200);
    }

    else if (e.code == "ArrowRight") {
        dino = document.querySelector(".dino");
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue("left"));
        if (rotate == false) {
            dino.style.transform = "scaleX(+1)";
            rotate = true;
        }
        dino.style.left = dinoX + 50 +"px";
    }
    else if (e.code == "ArrowLeft") {
        dino = document.querySelector(".dino");
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue("left"));

        if (rotate) {
            dino.style.transform = "scaleX(-1)";
            rotate = false;
        }
        dino.style.left = dinoX - 50 + "px";
        
    }
    else if (e.code == "ArrowDown") {
        dino = document.querySelector(".dino");
        dino.classList.remove("animateDino");
        
    }
}
function level1() {
    gamecontainer = document.querySelector(".level1");
    gamecontainer.style.visibility = "visible";
    startScreen = document.getElementById("startScreen");
    startScreen.style.visibility = "hidden";
        let level=setInterval(() => {
        dino = document.querySelector(".dino");
        obstacle = document.querySelector(".obstacle");
        
        dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue("left"));
        dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue("bottom"));

        ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue("left"));
        oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue("bottom"));

            
        offsetX = Math.abs(dx - ox);
        offsetY = Math.abs(dy - oy);
        console.log(offsetX, offsetY);
        if (offsetX < 100 && offsetY < 50) {
            obstacle.classList.remove("obstacleAni");
            audio.pause();
            audiogo.play();
            audiogo.currentTime = 0;
            setTimeout(() => {
                audiogo.pause();
            }, 1000)
            obstacle.style.backgroundImage = "none";
            obstacle.style.backgroundImage = "url('static_obs.png')";
            dino.classList.remove("animateDino");
            dino.classList.add("killed");
        
            setTimeout(()=>{
                dino.classList.remove("dino");
            }, 1000)
            
            reload = document.querySelector(".reload");
            setTimeout(() => {
                gameover.innerHTML="<p>Game Over.. Try Again</p>"
                reload.style.visibility = "visible";
            }, 2000)

            reload.addEventListener("click", () => {
                window.location.reload();
            })
            
        }
        else if(cross && offsetX <100) {
                score += 1;
                scoreUpg(score);
                cross = false;
                setTimeout(() => {
                    cross = true;
                },1000)
            setTimeout(() => { 
                aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue("animation-duration"));
                newDur = aniDur - 0.1;
                obstacle.style.animationDuration = newDur + `s`;
            },1000)


            if (score >= 10) {
            
            clearInterval(level);
            audio.pause();
            level2Fn();
        }
    }

},10)
    }

function scoreUpg(score) {
    scoreCount = document.querySelector(".scoreCount");
    scoreCount.innerHTML = `Your Score: ` + score +`/10`;
}

level2 = document.querySelector(".level2");

function level2Fn() {

    gameover.style.visibility = "visible";
    gameover.innerHTML = "<p>Level 1 Completed..</p>";

    setTimeout(() => {
        gamecontainer.style.visibility = "hidden";
        window.location.href = ("index2.html");
        audio.pause();
    }, 2000);
    

}