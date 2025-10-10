audio = new Audio("level2.mp3");
audio_dead = new Audio("music_cry.mp3");

button = document.getElementById("startBtn"); {
    button.addEventListener("click", () => {
        level2();
        if (audio.paused) {
            audio.play();
        }
    })
}

let rotate = true;
let alive = true;
let i = 0;
time = [];
const dino = document.querySelector(".dino");

document.onkeydown = function (e) {
    const dino = document.querySelector(".dino");
    const dinoX = parseInt(window.getComputedStyle(dino).getPropertyValue("left"));
    const dinoWidth = dino.offsetWidth;
    const screenWidth = window.innerWidth;

    if (e.code === "ArrowRight") {
        if (!rotate) {
            dino.style.transform = "scaleX(+1)";
            rotate = true;
        }
        if (dinoX + dinoWidth + 20 <= screenWidth) {
            dino.style.left = dinoX + 20 + "px";
        } else {
            dino.style.left = (screenWidth - dinoWidth) + "px";
        }
    }

    else if (e.code === "ArrowLeft") {
        if (rotate) {
            dino.style.transform = "scaleX(-1)";
            rotate = false;
        }

        
        if (dinoX - 20 >= 0) {
            dino.style.left = dinoX - 20 + "px";
        } else {
            dino.style.left = "0px";
        }
    }
};

    let obs = document.querySelector(".obstacle");
    let obs2 = document.querySelector(".obstacle2");

function level2() {
    score = document.querySelector(".scoreCount");
    setInterval(() => {
        if (alive) {
            score.innerHTML = `Score: ${i}`;
            i = i + 1;
        }
    },500)
    startScreen=document.querySelector("#startScreen")
    startScreen.style.visibility = "hidden";

    dino.style.visibility = "visible";

    GameOver = document.querySelector(".gameover");

    setTimeout(() => {
        GameOver.style.visibility = "visible";
    }, 500);
    setTimeout(() => {
        GameOver.style.visibility = "hidden";
    }, 2000);
    
    setTimeout(()=> {
    function isfalse(i){
        id1=setTimeout(() => {
        obs.classList.add("obstacleAni")
    }, 2000);
    time.push(id1);
    
    id2=setTimeout(() => {
        obs2.classList.add("obstacleAni2")
    }, 17000)
    time.push(id2);

    const bullets = document.querySelectorAll(".bullet");
    id3=setTimeout(() => {
        obs.classList.remove("obstacleAni")
    }, 38000);
    time.push(id3);
        
    id4=setTimeout(() => {
        obs2.classList.remove("obstacleAni2")
    }, 30000);
    time.push(id4);

    id5=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.add(`bullet${i+1}`);
    };
    }, 4000);
    time.push(id5);


    id6=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.add(`bullet${i + 1}`);
        
    };
    }, 8800);
    time.push(id6);

    id7=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 13500);
    time.push(id7);

    id8=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.add(`bullet${i+1}`);
    };
    }, 13600);
    time.push(id8);

    id9=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 18700);
    time.push(id9);

    id10=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.add(`bullet${i+1}`);
    };
    }, 18800);
    time.push(id10);


    id11=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 23400);
    time.push(id11);


    id12=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.add(`bullet${i+1}`);
    };
    }, 23450);
    time.push(id12);

    id13=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 28100);
    time.push(id13);

    id14=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.add(`bullet${i+1}`);
    };
    }, 28350);
    time.push(id14);


    id15=setTimeout(() => {
    for (let i = 9; i < 18; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 38100);
    time.push(id15);

    id16=setTimeout(() => {
    for (let i = 0; i < 9; i++){
        bullets[i].classList.remove(`bullet${i+1}`);
    };
    }, 33400);
    time.push(id16);
        setInterval(() => {
    
            function checkCollision(rect1, rect2) {
                const shrinkX = rect1.width * 0.23;
                const shrinkY = rect1.height * 0.20;

                const adjust = {
                    top: rect1.top + shrinkY,
                    bottom: rect1.bottom - shrinkY,
                    left: rect1.left + shrinkX,
                    right: rect1.right - shrinkX,
                };

                return !(
                    adjust.top > rect2.bottom ||
                    adjust.bottom < rect2.top ||
                    adjust.left > rect2.right ||
                    adjust.right < rect2.left
                );
            }

            setInterval(() => {
                const dino = document.querySelector(".dino");
                const dinoRect = dino.getBoundingClientRect();
                const bullets = document.querySelectorAll(".bullet");
                bullets.forEach((bullet) => {
                    if (getComputedStyle(bullet).visibility === "visible") {
                        const bulletRect = bullet.getBoundingClientRect();
                        if (checkCollision(dinoRect, bulletRect)) {
                            
                            audio.pause();
                            alive = false;
                            console.log("Collision detected!");
                            dino.style.filter = "brightness(0.4) saturate(1.5)";
                            setTimeout(() => {
                                dino.style.filter = "none";
                            }, 50);
                            time.forEach((id) => clearTimeout(id));
                            dino.classList.add("killed");
                            setTimeout(() => {
                                dino.style.visibility = "hidden";
                            }, 950)
                            setTimeout(() => {
                                GameOver.innerHTML = "Game  Over...";
                                GameOver.style.visibility = "visible";
                                rld = document.querySelector(".reload");
                                setTimeout(() => {
                                     rld.style.visibility = "visible";
                                    rld.addEventListener("click", () => {
                                    window.location.href = "index.html";
                                })
                                }, 1000);

                            }, 2000);
                            
                            return;
                        }
                    }
                });
            }, 50);
        }, 50);
}
if (alive) {
    isfalse(i);
    i++;
    setInterval(() => {
        if (alive) {
            isfalse(i);
            i++;
        }
    }, 36000); 
}
}, 3000);

}
