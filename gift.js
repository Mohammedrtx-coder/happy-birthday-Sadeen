const text = `👀 كتبتلك رسالة حلوة هناك`;

let index = 0;

function typeText(){
    const el = document.getElementById("typing-text");

    if(index < text.length){
        el.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 40);
    }
}

typeText();