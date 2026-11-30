function checkPassword() {

    let password = document.getElementById("password").value;

    if (password === "shahd") {

        document.getElementById("login").classList.add("hidden");

        document.getElementById("message").classList.remove("hidden");

        createHearts(25);

    } else {

        document.getElementById("error").innerText =
            "الباسورد غلط، حاولي تاني يا شهد ❤️";

    }

}

function moreHearts() {
    createHearts(50);
}

function createHearts(amount) {

    const symbols = ["❤️", "💗", "💕", "💖", "💘"];

    for (let i = 0; i < amount; i++) {

        let heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (20 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        heart.addEventListener("animationend", function() {
            heart.remove();
        });

    }
}