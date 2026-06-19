let noCount = 0;

let yesFont = 24;

const messages = [

    "Are you sure? 🥺",

    "Think again 😭",

    "Really sure? 💔",

    "Don't break my heart say the truth😔",

    "why? just say it😢",

    "Please? 💔",

    "Its easy just say that you love me😭",

    "Okay one final choice, do you love me?🥺"

];



function noAnswer(){

    const noBtn = document.getElementById("no-btn");

    const yesBtn = document.getElementById("yes-btn");

    const question = document.getElementById("question");



    if(noCount < messages.length){

        question.innerHTML = messages[noCount];

    }



    noCount++;



    // YES يكبر

  yesFont += 3.5; // بدل 7

yesBtn.style.fontSize = yesFont + "px";

yesBtn.style.padding =
`${18 + noCount * 0.5}px ${40 + noCount * 5}px`; // كان 4 و 8

// NO يصغر بشكل أبطأ
let noScale = Math.max(
    0.45,          // كان 0.35
    1 - noCount * 0.04 // كان 0.08
);



    // NO يبعد عن YES

    const distance = noCount * 15;



    noBtn.style.transform =

    `translateX(${distance}px) scale(${noScale})`;



    // بالجوال ينزل شوي لتحت

    if(window.innerWidth < 768){

        noBtn.style.transform =

        `translate(${distance}px, ${noCount * 8}px) scale(${noScale})`;

    }



    if(noCount >= 8){

        noBtn.style.display = "none";

    }

}

function spawnHearts(){

    for(let i = 0; i < 25; i++){

        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "absolute";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = "100%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.opacity = "1";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        let fall = heart.animate([

            { transform: "translateY(0)", opacity: 1 },

            { transform: `translateY(-800px)`, opacity: 0 }

        ], {
            duration: 2500 + Math.random() * 1500,
            easing: "ease-out"
        });

        fall.onfinish = () => heart.remove();
    }
}



function yesAnswer(){

    document.body.style.opacity = "0";



    setTimeout(() => {

        document.body.style.opacity = "1";



        document.body.style.overflow = "hidden";



        document.querySelector(".love-game").innerHTML = `

            <div class="final-screen">

                

                <div class="stars"></div>

                <audio autoplay loop>
                    <source src="music.mp3" type="audio/mpeg">
                </audio>

                <img src="photo.jpg" class="final-photo">

                <h1 class="final-title">
                    I love you more❤️
                </h1>

                <p id="final-text"></p>

                <div class="days-counter">
                    Happy birthday sadeen❤️
                </div>



                <div class="letter-container" onclick="openLetter()">

                    <div class="real-letter">

                        <h2>For You ❤️</h2>

                        <p>
                            I love you and im faling deably more and more in your love evrey momment i think about you, so pleas just dont go.
                        </p>

                    </div>

                    <div class="top-cover">

                        <span>Open Me ❤️</span>

                    </div>

                </div>

            </div>

        `;



        typeFinalText();
     
     setTimeout(() => {
    spawnHearts();
}, 500);
       

    }, 400);

}
const finalMessage =
"                   I hop i made somthing can make your day be better."
    ;

let finalIndex = 0;



function typeFinalText(){

    if(finalIndex < finalMessage.length){

        document.getElementById("final-text").innerHTML += finalMessage.charAt(finalIndex);

        finalIndex++;

        setTimeout(typeFinalText, 50);

    }

}
let clickCount = 0;
let maxClicks = 3 + Math.floor(Math.random() * 5); // 3 إلى 7

let audioLoaded = false;
let openAudio = new Audio("open.mp3");

openAudio.preload = "auto";

openAudio.oncanplaythrough = () => {
    audioLoaded = true;
};



function openLetter(){

    const box = document.querySelector(".letter-container");



    // اهتزاز مع كل ضغطة
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");



    clickCount++;



    // إذا ما وصل للعدد المطلوب
    if(clickCount < maxClicks){
        return;
    }



    // منع تكرار
    box.onclick = null;



    // تشغيل الصوت أولاً
    openAudio.play();



    // بعد الصوت أو مباشرة إذا جاهز
    const open = () => {
        box.classList.add("open");
    };



    if(audioLoaded){
        open();
    } else {
        openAudio.oncanplaythrough = open;
    }

}