
function zmienNaTrojkat() {
    document.getElementById("glownyObraz").src = "1d.bmp";
}

function zmienNaProstokat() {
    document.getElementById("glownyObraz").src = "2d.bmp";
}
function obliczPole() {
    let bokA = parseFloat(document.getElementById("bokA").value);
    let bokB = parseFloat(document.getElementById("bokB").value);
    let akapitWynik = document.getElementById("wynik");
    let aktualnyObraz = document.getElementById("glownyObraz").getAttribute("src");

    if (isNaN(bokA) || isNaN(bokB)) {
        akapitWynik.innerHTML = "Proszę uzupełnić oba pola liczbowe.";
        return;
    }

    if (aktualnyObraz === "2d.bmp") {
        let poleProstokata = bokA * bokB;
        akapitWynik.innerHTML = poleProstokata;
    } else {
        let poleTrojkata = (bokA * bokB) / 2;
        akapitWynik.innerHTML = poleTrojkata;
    }
}