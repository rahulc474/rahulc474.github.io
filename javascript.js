`use strict`;

document.body.innerHTML = '<h1>Hallo Welt</h1>';

document.body.innerHTML = document.body.innerHTML + '<p>weiter</p>';

function taschenrechner(zahl1, zahl2, operator) {

    let ergebnis;

    if (operator === "+") {
        ergebnis = zahl1 + zahl2;

    } else if (operator === "-") {
        ergebnis = zahl1 - zahl2;

    } else if (operator === "*") {
        ergebnis = zahl1 * zahl2;

    } else if (operator === "/") {

        if (zahl2 === 0) {
            console.log("Eine Zahl kann nicht durch Null dividiert werden.");
            return;
        }

        ergebnis = zahl1 / zahl2;

    } else {
        console.log("Unbekannter Operator: " + operator + ". Nur + - * / möglich!");
        return;
    }

    console.log("Das Ergebnis von " + zahl1 + " " + operator + " " + zahl2 + " ist " + ergebnis + " !");
}

taschenrechner(10, 5, "+");
taschenrechner(19, 32, "-");
taschenrechner(3, 5, "*");
taschenrechner(100, 3, "/");
taschenrechner(27, 0, "/");
taschenrechner(27, 10, "?");
