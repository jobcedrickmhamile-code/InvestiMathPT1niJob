// ======================================
// INVESTIMATH
// script.js
// ======================================

// ----------------------
// SETTINGS
// ----------------------

const goal = 6000;
const monthlyDeposit = 500;
const totalMonths = goal / monthlyDeposit;

// ----------------------
// DASHBOARD ELEMENTS
// ----------------------

const currentSavingsText = document.getElementById("currentSavings");
const currentMonthText = document.getElementById("currentMonth");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const depositBtn = document.getElementById("depositBtn");

const tableBody = document.getElementById("tableBody");

// ----------------------
// VALUES
// ----------------------

let currentSavings = 0;
let currentMonth = 0;

// ----------------------
// CREATE TABLE
// ----------------------

for (let i = 1; i <= totalMonths; i++) {

    const amount = monthlyDeposit * i;

    tableBody.innerHTML += `

        <tr>

            <td>${i}</td>

            <td>₱${amount.toLocaleString()}</td>

        </tr>

    `;

}

// ----------------------
// CHART
// ----------------------

const labels = [];
const data = [];

for(let i=1;i<=totalMonths;i++){

    labels.push("Month "+i);

    data.push(i*monthlyDeposit);

}

const ctx = document.getElementById("myChart");

const savingsChart = new Chart(ctx,{

    type:"line",

    data:{

        labels:labels,

        datasets:[{

            label:"Savings",

            data:data,

            borderColor:"#22c55e",

            backgroundColor:"rgba(34,197,94,.2)",

            fill:true,

            tension:.35,

            borderWidth:4,

            pointRadius:5,

            pointHoverRadius:8

        }]

    },

    options:{

        responsive:true,

        animation:{

            duration:1800

        },

        plugins:{

            legend:{

                labels:{

                    color:"#111"

                }

            }

        },

        scales:{

            y:{

                beginAtZero:true

            }

        }

    }

});

// ----------------------
// UPDATE DASHBOARD
// ----------------------

function updateDashboard(){

    currentSavingsText.innerHTML="₱"+currentSavings.toLocaleString();

    currentMonthText.innerHTML=currentMonth;

    let percent=(currentSavings/goal)*100;

    progressFill.style.width=percent+"%";

    progressText.innerHTML=Math.round(percent)+"%";

}

// ----------------------
// DEPOSIT BUTTON
// ----------------------

depositBtn.addEventListener("click",()=>{

    if(currentSavings>=goal){

        return;

    }

    currentMonth++;

    currentSavings+=monthlyDeposit;

    updateDashboard();

    animateNumber();

    if(currentSavings>=goal){

        depositBtn.innerHTML="🎉 Goal Achieved!";

        depositBtn.disabled=true;

        depositBtn.style.background="#2563eb";

        launchConfetti();

    }

});

// ----------------------
// COUNTER ANIMATION
// ----------------------

function animateNumber(){

    currentSavingsText.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.15)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:350

    });

}

// ----------------------
// CONFETTI
// ----------------------

function launchConfetti(){

    for(let i=0;i<120;i++){

        const piece=document.createElement("div");

        piece.style.position="fixed";

        piece.style.width="8px";

        piece.style.height="8px";

        piece.style.background=
        `hsl(${Math.random()*360},100%,50%)`;

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-10px";

        piece.style.zIndex="9999";

        piece.style.borderRadius="50%";

        piece.style.pointerEvents="none";

        document.body.appendChild(piece);

        piece.animate([

            {

                transform:"translateY(0) rotate(0deg)",

                opacity:1

            },

            {

                transform:
                `translateY(${window.innerHeight+50}px)
                rotate(${Math.random()*720}deg)`,

                opacity:0

            }

        ],{

            duration:2500+Math.random()*1500,

            easing:"ease-out"

        });

        setTimeout(()=>{

            piece.remove();

        },4000);

    }

}

// ----------------------
// SCROLL ANIMATION
// ----------------------

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

sections.forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

// ----------------------
// NAVBAR SHADOW
// ----------------------

window.addEventListener("scroll",()=>{

    const nav=document.querySelector("nav");

    if(window.scrollY>50){

        nav.style.boxShadow="0 8px 30px rgba(0,0,0,.35)";

    }

    else{

        nav.style.boxShadow="none";

    }

});

// ----------------------
// INITIALIZE
// ----------------------


updateDashboard();
// Floating Bike Animation

const bike = document.querySelector(".hero-bike");

setInterval(()=>{

    bike.animate([

        {
            transform:"rotate(-2deg)"
        },

        {
            transform:"rotate(2deg)"
        },

        {
            transform:"rotate(-2deg)"
        }

    ],{

        duration:1500

    });

},1500);
