// =========================
// PAGE SYSTEM
// =========================

window.onload = function () {

    const urlParams = new URLSearchParams(window.location.search);

    const state = urlParams.get("state");

    const welcome = document.getElementById("welcome-screen");

    const main = document.getElementById("main-content");



    // فقط داخل الصفحة الرئيسية
    if(welcome && main){

        if(state === "menu"){

            welcome.style.display = "none";

            main.style.display = "flex";

        }else{

            welcome.style.display = "flex";

            main.style.display = "none";

        }

    }

};





function showMainContent(){

    document.body.style.opacity = "0";



    setTimeout(() => {

        document.getElementById("welcome-screen").style.display = "none";

        document.getElementById("main-content").style.display = "flex";



        document.body.style.opacity = "1";

    }, 400);

}





// =========================
// HEART SYSTEM
// =========================

let holdTimer;



document.addEventListener("mousedown", function(event){

    const yesBtn = event.target.closest("#yes-btn");



    // ======================
    // 1. إذا ضغط على YES
    // ======================
    if(yesBtn){

        const rect = yesBtn.getBoundingClientRect();

        const sizeFactor = rect.width / 180;



        createHeart(event.pageX, event.pageY, true, sizeFactor);



        return; // مهم جدًا يمنع باقي الكود
    }



    // ======================
    // 2. قلب عادي
    // ======================
    createHeart(event.pageX, event.pageY, false);



    // ======================
    // 3. hold effect
    // ======================
    holdTimer = setTimeout(() => {

        createHeart(event.pageX, event.pageY, true);

    }, 500);

});



document.addEventListener("mouseup", function(){

    clearTimeout(holdTimer);

});



function createHeart(x, y, big = false, scale = 1){

    let heart = document.createElement("div");



    heart.className = big ? "big-heart" : "heart";

    heart.innerHTML = "❤️";



    heart.style.left = x + "px";

    heart.style.top = y + "px";



    document.body.appendChild(heart);



    let moveX = (Math.random() - 0.5) * 150;

    let moveY = -150 - Math.random() * 100;



    heart.animate([

        {
            transform: "translate(0px,0px) scale(1)",
            opacity: 1
        },

        {
            transform: `translate(${moveX}px, ${moveY}px) scale(${big ? scale * 2 : 1})`,
            opacity: 0
        }

    ], {

        duration: 2000,
        easing: "ease-out"

    });



    setTimeout(() => heart.remove(), 2000);

}