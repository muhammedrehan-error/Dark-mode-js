const body = document.body;

const btn = document.querySelector("#button");

const title = document.querySelector("#title");

btn.addEventListener("click", function () {

    body.classList.toggle("dark");//agar body kai pass dark class nahi hai to dark class add kar do when click

    if (body.classList.contains("dark")) { //kya jo body hai vo dark class contain karta hai agar ha to dark mode text show karo
        title.textContent = "Dark Mode";
        title.style.color="white"

    }

     else{ //agarm body dark class contain nahi karta to light mode on wala text show karo
        title.textContent = "Light Mode";
        title.style.color="black"
    }

});
