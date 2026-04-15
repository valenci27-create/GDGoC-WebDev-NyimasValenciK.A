// AOS
AOS.init();

// navbar mobile
function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("active");
}

// scroll
function scrollToRegister(){
    document.getElementById("register").scrollIntoView({
        behavior:"smooth"
    });
}

// form + payment
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let ticket = document.getElementById("ticket").value;

    if(name=="" || ticket==""){
        alert("Please fill data");
        return;
    }

    alert("Payment Success 💳\n"+name+" - "+ticket);

    this.reset();
});

// countdown
let target = new Date("June 26, 2026 19:00:00").getTime();

setInterval(function(){
    let now = new Date().getTime();
    let distance = target - now;

    let days = Math.floor(distance/(1000*60*60*24));

    document.getElementById("countdown").innerHTML =
        "Event starts in "+days+" days";
},1000);