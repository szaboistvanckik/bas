const values = [31, 32, 41, 42, 43, 51, 52, 53, 54, 61, 62, 63, 64, 65, 11, 22, 33, 44, 55, 66, 21]
var table = document.querySelector("table tbody");
var korok;
var jatekosok;

var data;
var points;
var cplayer;
var currenti;
var lasti;
var roundc;
var hazudott;
var restart;

function rng(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function hazudj() {
    data[1] = values[currenti];
    data[2] = values[rng(lasti + 1, values.length - 1)]
}

function game() {
    hazudott = false;
    var choice;

    if (restart) {
        const br = document.createElement("p");
        br.innerText = "Újra:"
        table.appendChild(br);
    }

    if (roundc == 1 || restart) {
        data[0] = cplayer;

        cplayer = cplayer < jatekosok ? ++cplayer : 1;
        lasti = rng(0, values.length - 1);

        data[1] = values[lasti];
        data[2] = (rng(1, 5) == 1) 
        ? (hazudott = true, values[rng(0, values.length - 1)]) 
        : values[lasti];

        data[3] = rng(0, 1) == 1 ? choice = true : choice = false;
        restart = false;
    }
    else {
        data[0] = cplayer;

        cplayer = cplayer < jatekosok ? ++cplayer : 1;
        currenti = rng(0, values.length - 1);

        if (lasti >= currenti) {
            hazudj();
            hazudott = true;
        }
        else {
            data[1] = values[currenti];
            data[2] = values[currenti];

            lasti = currenti;
        }

        data[3] = rng(0, 1) == 1 ? choice = true : choice = false;
    }

    if (choice && hazudott) {
        lasti = values.indexOf(data[2]);
    }
    
    if (!choice) {
        check();
    }

    if (lasti + 1 == values.length) {
        currenti = 0
        restart = true;
    }

    showdata();   
}

function check() {
    if (lasti + 1 == values.length) {
        currenti = 0;
        restart = true;
    }

    if (data[2] < data[1]) {
        console.log(`${roundc}. kör \nPontkapás++: ${cplayer}-nek.`);
        points[cplayer-1]++;
    }
    else {
        console.log(`${roundc}. kör \nPontlevonás--: ${cplayer}-nek.`);
        points[cplayer-1]--; 
    }
}

function showdata() {
    const tr = document.createElement("tr");
    for (let i = 0; i < data.length; i++) {
        const td = document.createElement("td");
        td.innerText = data[i];

        tr.appendChild(td);
    }

    table.appendChild(tr);

    data.length = 0;

    if (roundc < korok) {
        roundc++;
        setTimeout(game, 200);
    }
    else {
        assess();
    }
}

function clearfield() {
    const tbody = document.querySelector("table tbody");

    tbody.innerHTML = "";

    cplayer = 1;
    currenti = 0;
    lasti = 0;
    roundc = 1;
    points = [];
    data = [];

    for (let i = 0; i < jatekosok; i++) {
        points[i] = 10; //10 gyufaval kezd mindenki mondjuk,, az nyer akinek tobb marad
    }
}

function assess() {
    const tr = document.createElement("tr");
    for (let i = 0; i < jatekosok; i++) {
        const td = document.createElement("td");
        const td2 = document.createElement("td");

        td.innerText = `${i+1}. játékos: `;
        td2.innerText = points[i];

        tr.appendChild(td);
        tr.appendChild(td2)
    }

    var winner = 0;

    for (let i = 1; i < points.length; i++) {
        if (points[i] > points[winner]) {
            winner = i;
        }
    }
    const p = document.createElement("p");
    
    if (points.every(v => v == points[0])) {
        p.innerText = `Döntetlen!`;
    }
    else {
        p.innerText = `Nyertes: ${winner+1}. játékos!`;
    }
  
    table.appendChild(tr);
    table.appendChild(p);
}

function main() {
    korok = parseInt(document.getElementById("korok").value);
    jatekosok = parseInt(document.getElementById("jatekosok").value);
    clearfield();
    
    game();
}