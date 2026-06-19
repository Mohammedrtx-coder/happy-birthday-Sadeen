const text = `كل عام و انتي بخير سدونتيييييي و كل عام و انتي معي و جبمي 
وبجننك و بتنكدي علي و بتزعلي وبراضيكي و نضل مع بعض دايمااا
و تضلي مبسوطة طول حياتك يا رببب و اضل شايف الفرحة بعيونك
و عقبال ال 120 سنة :) و احنا مع بعض و نضل لبعض و ما حدا بينا
بحبك و بتضلي الوحيدة الي حبيتها و بحبها و رح احبها هيك و يا رب
 هديتي تعجبك لاني عملتها ونا متحمس اورجيكي ايش بقدر اعملك
`;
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