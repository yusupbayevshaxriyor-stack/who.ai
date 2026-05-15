/* MATRIX EFFECT */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"WHOSHAX010101010101010101HACKERWORLD";

const array = letters.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){

    drops[i] = 1;

}

function draw(){

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#00ff88";

    ctx.font =
    fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text =
        array[
            Math.floor(
                Math.random() *
                array.length
            )
        ];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if(
            drops[i] * fontSize >
            canvas.height
            &&
            Math.random() > 0.975
        ){

            drops[i] = 0;

        }

        drops[i]++;

    }

}

setInterval(draw,33);

/* WINDOW RESIZE */

window.addEventListener(
    "resize",
    () => {

        canvas.width =
        window.innerWidth;

        canvas.height =
        window.innerHeight;

    }
);

/* HERO BUTTON */

function scrollToSection(){

    document
    .getElementById("about")
    .scrollIntoView({
        behavior:"smooth"
    });

}

/* MODAL */

const modal =
document.getElementById("modal");

const modalText =
document.getElementById("modalText");

function openModal(type){

    modal.style.display = "flex";

    if(type === "html"){

        modalText.innerHTML = `

        <h1 style="
        color:#00ff88;
        margin-bottom:25px;
        ">
        HTML COURSE
        </h1>

        <p style="
        line-height:2;
        color:#cfcfcf;
        ">

        HTML bu website skeleti.

        <br><br>

        HTML yordamida:
        <br>
        • Text yoziladi
        <br>
        • Rasm qo‘shiladi
        <br>
        • Button yaratiladi
        <br>
        • Video qo‘shiladi
        <br>
        • Audio ishlatiladi
        <br>
        • Sectionlar qilinadi

        <br><br>

        MISOL:
        <br><br>

        &lt;h1&gt;WHOSHAX&lt;/h1&gt;
        <br>
        &lt;p&gt;Cyberpunk Developer&lt;/p&gt;

        </p>

        `;

    }

    if(type === "css"){

        modalText.innerHTML = `

        <h1 style="
        color:#00ff88;
        margin-bottom:25px;
        ">
        CSS COURSE
        </h1>

        <p style="
        line-height:2;
        color:#cfcfcf;
        ">

        CSS website dizayni uchun ishlatiladi.

        <br><br>

        CSS yordamida:
        <br>
        • Neon effect
        <br>
        • Animation
        <br>
        • Hover effect
        <br>
        • Responsive design
        <br>
        • Hacker style
        <br>
        • Matrix design

        <br><br>

        MISOL:
        <br><br>

        body{
        <br>
        background:black;
        <br>
        color:#00ff88;
        <br>
        }

        </p>

        `;

    }

    if(type === "js"){

        modalText.innerHTML = `

        <h1 style="
        color:#00ff88;
        margin-bottom:25px;
        ">
        JAVASCRIPT COURSE
        </h1>

        <p style="
        line-height:2;
        color:#cfcfcf;
        ">

        JavaScript websitega hayot beradi.

        <br><br>

        JavaScript yordamida:
        <br>
        • Tugmalar ishlaydi
        <br>
        • O‘yin yaratiladi
        <br>
        • Matrix animation
        <br>
        • Modal oynalar
        <br>
        • AI systems
        <br>
        • Dynamic sayt

        <br><br>

        MISOL:
        <br><br>

        alert('WHOSHAX');

        </p>

        `;

    }

    if(type === "python"){

        modalText.innerHTML = `

        <h1 style="
        color:#00ff88;
        margin-bottom:25px;
        ">
        PYTHON COURSE
        </h1>

        <p style="
        line-height:2;
        color:#cfcfcf;
        ">

        Python juda kuchli dasturlash tili.

        <br><br>

        Python yordamida:
        <br>
        • Botlar
        <br>
        • O‘yinlar
        <br>
        • AI
        <br>
        • Hacker tools
        <br>
        • Automation
        <br>
        • Telegram bot

        <br><br>

        MISOL:
        <br><br>

        print('WHOSHAX')

        </p>

        `;

    }

}

/* CLOSE MODAL */

function closeModal(){

    modal.style.display = "none";

}

/* CLOSE CLICK OUTSIDE */

window.onclick = function(e){

    if(e.target == modal){

        modal.style.display = "none";

    }

}

/* TYPING EFFECT */

const text =
"CYBERPUNK DEVELOPER";

let i = 0;

function typing(){

    const typingText =
    document.getElementById("typing");

    if(!typingText) return;

    if(i < text.length){

        typingText.innerHTML +=
        text.charAt(i);

        i++;

        setTimeout(typing,100);

    }

}

typing();

/* RANDOM PARTICLES */

for(let i = 0; i < 30; i++){

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    document.body.appendChild(
        particle
    );

    particle.style.left =
    Math.random() * 100 + "vw";

    particle.style.top =
    Math.random() * 100 + "vh";

    particle.style.animationDuration =
    Math.random() * 10 + 5 + "s";

}

/* CONSOLE EFFECT */

setInterval(() => {

    console.log(
        "WHOSHAX SYSTEM ACTIVE"
    );

},2000);

/* FAKE TERMINAL */

const commands = [

"ACCESS GRANTED",
"LOADING CYBER SYSTEM",
"CONNECTING MATRIX",
"HACKER MODE ENABLED",
"GAME SYSTEM READY",
"FRONTEND ACTIVE",
"PYTHON ACTIVE"

];

setInterval(() => {

    const terminal =
    document.getElementById("terminal");

    if(!terminal) return;

    const p =
    document.createElement("p");

    p.innerText =
    commands[
        Math.floor(
            Math.random() *
            commands.length
        )
    ];

    p.style.color = "#00ff88";

    terminal.appendChild(p);

    terminal.scrollTop =
    terminal.scrollHeight;

},2000);