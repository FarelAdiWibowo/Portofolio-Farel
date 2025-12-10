document.addEventListener("DOMContentLoaded", function () {
    const loader = document.getElementById("loader");
    if(loader){
        setTimeout(() => { loader.style.display = "none"; }, 1000);
    }

    const links = document.querySelectorAll("a[href]");
    links.forEach(link => {
        if(link.hostname === window.location.hostname){ 
            link.addEventListener("click", function(e){
                e.preventDefault();
                document.body.style.opacity = "0";
                setTimeout(() => { window.location.href = link.href; }, 500);
            });
        }
    });
});

window.onload = () => { document.body.style.opacity = "1"; };

// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
