// Progressivo calcolato, ma non ancora confermato
let progressivoInAttesa = null;

// Numero completo dell'M40 in attesa
let numeroM40InAttesa = null;

// Finestra dell'archivio
let finestraArchivio = null;


// GENERA L'ANTEPRIMA

document.getElementById("generaM40").onclick = function () {

    // Legge i dati inseriti nel modulo

    let treno =
        document.getElementById("numeroTreno").value.trim();

    let stazione =
        document.getElementById("nomeStazione").value.trim();

    let dataTreno =
        document.getElementById("datadeltreno").value;

    let regolatoreSelezionato =
        document.querySelector('input[name="tipo"]:checked');

    let localitaRegolatore =
        document
            .getElementById("localitaRegolatore")
            .value
            .trim();

    let cognomeMacchinista =
        document.getElementById("cognomePDC").value.trim();

    let cognomeRegolatore =
        document.getElementById("cognomeRDC").value.trim();

    let saltuarioPDC =
        document.getElementById("saltuarioPDC").value;

    let progressivoRDC =
        document.getElementById("progressivoRDC").value;

    let saltuarioRDC =
        document.getElementById("saltuarioRDC").value;

    let oraTrasmissione =
        document.getElementById("oraTrasmissione").value;


    // CONTROLLI SUI CAMPI OBBLIGATORI

    if (treno === "") {
        alert("Inserire il numero del treno.");
        return;
    }

    if (stazione === "") {
        alert("Inserire la stazione di giunto treno.");
        return;
    }

    if (dataTreno === "") {
        alert("Inserire la data.");
        return;
    }

    if (regolatoreSelezionato === null) {
        alert("Selezionare DM oppure DCO.");
        return;
    }

    if (localitaRegolatore === "") {
        alert("Inserire la località del DM/DCO.");
        return;
    }

    if (cognomeMacchinista === "") {
        alert("Inserire il cognome del macchinista.");
        return;
    }

    if (cognomeRegolatore === "") {
        alert("Inserire il cognome del regolatore.");
        return;
    }

    if (saltuarioPDC === "") {
        alert("Inserire il numero saltuario PdC.");
        return;
    }

    if (progressivoRDC === "") {
        alert("Inserire il progressivo comunicato dal RdC.");
        return;
    }

    if (saltuarioRDC === "") {
        alert("Inserire il numero saltuario RdC.");
        return;
    }

    if (oraTrasmissione === "") {
        alert("Inserire l'ora di trasmissione concordata.");
        return;
    }


    // Legge DM oppure DCO

    let tipoRegolatore =
        regolatoreSelezionato.value;


    // CALCOLO DEL PROSSIMO PROGRESSIVO PDC

    let ultimoProgressivoSalvato =
        localStorage.getItem("progressivoPDC");

    let prossimoProgressivo;

    if (
        ultimoProgressivoSalvato === null ||
        isNaN(Number(ultimoProgressivoSalvato))
    ) {
        prossimoProgressivo = 1;
    } else {
        prossimoProgressivo =
            Number(ultimoProgressivoSalvato) + 1;
    }

    // Dopo il progressivo 25 riparte da 1

    if (prossimoProgressivo > 25) {
        prossimoProgressivo = 1;
    }

    // Il progressivo viene tenuto in memoria
    // e salvato solamente dopo la conferma

    progressivoInAttesa =
        prossimoProgressivo;


    // FORMATTAZIONE DEI NUMERI

    let progressivoPDCFormattato =
        String(prossimoProgressivo).padStart(2, "0");

    let saltuarioPDCFormattato =
        String(saltuarioPDC).padStart(2, "0");

    let progressivoRDCFormattato =
        String(progressivoRDC).padStart(2, "0");

    let saltuarioRDCFormattato =
        String(saltuarioRDC).padStart(2, "0");


    // NUMERI COMPLETI M40

    let numeroM40PDC =
        progressivoPDCFormattato +
        "/" +
        saltuarioPDCFormattato;

    let numeroM40RDC =
        progressivoRDCFormattato +
        "/" +
        saltuarioRDCFormattato;


    // Conserva il numero fino alla conferma

    numeroM40InAttesa =
        numeroM40PDC;


    // Mostra il progressivo nel modulo

    document
        .getElementById("progressivoPDC")
        .textContent =
        progressivoPDCFormattato;


    // CREA L'ANTEPRIMA

    document
        .getElementById("anteprimaM40")
        .innerHTML = `

        <table
            border="1"
            cellpadding="15"
            cellspacing="0"
            width="750"
            style="
                border-collapse: collapse;
                font-family: Arial, sans-serif;
            "
        >

            <tr>
                <td>
                    <strong>MERCITALIA RAIL</strong>
                </td>

                <td align="right">
                    <strong>M. 40</strong>
                    <br>
                    N. ${numeroM40PDC}
                </td>
            </tr>

            <tr>
                <td colspan="2" align="center">

                    <strong>
                        Stazione di ${stazione}
                    </strong>

                    &nbsp;&nbsp;&nbsp;&nbsp;

                    Data: ${dataTreno}

                </td>
            </tr>

            <tr>
                <td colspan="2">

                    <strong>Treno:</strong>
                    ${treno}

                </td>
            </tr>

            <tr>
                <td colspan="2">

                    <strong>
                        Testo del giunto:
                    </strong>

                    <br><br>

                    Si dà avviso al
                    <strong>
                        ${tipoRegolatore}
                        di
                        ${localitaRegolatore}
                    </strong>
                    che il treno
                    <strong>${treno}</strong>
                    del
                    <strong>${dataTreno}</strong>
                    è giunto completo nella stazione di
                    <strong>${stazione}</strong>.

                    <br><br><br>

                </td>
            </tr>

            <tr>
                <td colspan="2">

                    <strong>M40 RdC n.</strong>
                    ${numeroM40RDC}

                </td>
            </tr>

            <tr>
                <td colspan="2">

                    <strong>
                        Ora di trasmissione:
                    </strong>

                    ${oraTrasmissione}

                </td>
            </tr>

            <tr>
                <td align="center">

                    <strong>Il Regolatore</strong>

                    <br><br>

                    ${cognomeRegolatore}

                    <br>

                    ______________________

                </td>

                <td align="center">

                    <strong>Il Macchinista</strong>

                    <br><br>

                    ${cognomeMacchinista}

                    <br>

                    ______________________

                </td>
            </tr>

        </table>
    `;
};


// CONFERMA E SALVA L'M40

document.getElementById("confermaM40").onclick = function () {

    if (progressivoInAttesa === null) {
        alert("Generare prima un M40.");
        return;
    }

    let anteprima =
        document
            .getElementById("anteprimaM40")
            .innerHTML;

    if (anteprima === "") {
        alert("L'anteprima dell'M40 è vuota.");
        return;
    }

    let regolatoreSelezionato =
        document.querySelector('input[name="tipo"]:checked');

    if (regolatoreSelezionato === null) {
        alert("Selezionare DM oppure DCO.");
        return;
    }


    // Crea l'oggetto completo dell'M40

    let nuovoM40 = {

        numero:
            numeroM40InAttesa,

        treno:
            document
                .getElementById("numeroTreno")
                .value
                .trim(),

        data:
            document
                .getElementById("datadeltreno")
                .value,

        ora:
            document
                .getElementById("oraTrasmissione")
                .value,

        stazione:
            document
                .getElementById("nomeStazione")
                .value
                .trim(),

        regolatore:
            regolatoreSelezionato.value,

        localita:
            document
                .getElementById("localitaRegolatore")
                .value
                .trim(),

        macchinista:
            document
                .getElementById("cognomePDC")
                .value
                .trim(),

        cognomeRegolatore:
            document
                .getElementById("cognomeRDC")
                .value
                .trim(),

        html:
            anteprima
    };


    // Legge l'archivio esistente

    let archivioSalvato =
        localStorage.getItem("archivioM40");

    let archivio;

    if (archivioSalvato === null) {
        archivio = [];
    } else {
        try {
            archivio =
                JSON.parse(archivioSalvato);
        } catch (errore) {
            archivio = [];
        }
    }


    // Aggiunge il nuovo M40

    archivio.push(nuovoM40);


    // Salva tutto l'archivio

    localStorage.setItem(
        "archivioM40",
        JSON.stringify(archivio)
    );


    // Salva il progressivo confermato

    localStorage.setItem(
        "progressivoPDC",
        String(progressivoInAttesa)
    );


    // Impedisce una seconda conferma dello stesso M40

    progressivoInAttesa = null;
    numeroM40InAttesa = null;

    alert(
        "M40 confermato e salvato nell'archivio."
    );
};


// STAMPA L'ANTEPRIMA CORRENTE

document.getElementById("stampaM40").onclick = function () {

    let anteprima =
        document
            .getElementById("anteprimaM40")
            .innerHTML;

    if (anteprima === "") {
        alert(
            "Generare prima l'anteprima dell'M40."
        );
        return;
    }

    stampaDocumento(anteprima);
};


// APRE L'ARCHIVIO

document.getElementById("archivioM40").onclick = function () {
    apriArchivio();
};


// FUNZIONE PER APRIRE L'ARCHIVIO

function apriArchivio() {

    let finestra = window.open("", "_blank");

    if (finestra === null) {
        alert("Il browser ha bloccato la finestra dell'archivio.");
        return;
    }

    finestra.document.write(`

        <!DOCTYPE html>

        <html lang="it">

        <head>

            <meta charset="UTF-8">

            <title>Archivio M40</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 25px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th,
                td {
                    border: 1px solid black;
                    padding: 10px;
                    text-align: left;
                }

                th {
                    background-color: #eeeeee;
                }

                button {
                    margin: 3px;
                    padding: 7px 10px;
                    cursor: pointer;
                }

                .messaggio {
                    padding: 20px;
                    text-align: center;
                }

            </style>

        </head>

        <body>

            <h1>Archivio M40</h1>

            <p id="numeroDocumenti"></p>

            <table>

                <thead>

                    <tr>
                        <th>N. M40</th>
                        <th>Data</th>
                        <th>Treno</th>
                        <th>Stazione</th>
                        <th>DM/DCO</th>
                        <th>Azioni</th>
                    </tr>

                </thead>

                <tbody id="corpoArchivio"></tbody>

            </table>


            <script>

                function leggiArchivio() {

                    let archivioSalvato =
                        localStorage.getItem("archivioM40");

                    if (archivioSalvato === null) {
                        return [];
                    }

                    try {
                        return JSON.parse(archivioSalvato);
                    } catch (errore) {
                        return [];
                    }
                }


                function mostraArchivio() {

                    let archivio =
                        leggiArchivio();

                    let corpoArchivio =
                        document.getElementById("corpoArchivio");

                    document
                        .getElementById("numeroDocumenti")
                        .textContent =
                        "M40 salvati: " + archivio.length;

                    corpoArchivio.innerHTML = "";


                    if (archivio.length === 0) {

                        corpoArchivio.innerHTML = \`

                            <tr>

                                <td
                                    colspan="6"
                                    class="messaggio"
                                >
                                    Nessun M40 presente nell'archivio.
                                </td>

                            </tr>
                        \`;

                        return;
                    }


                    archivio.forEach(function (m40, indice) {

                        let riga =
                            document.createElement("tr");

                        riga.innerHTML = \`

                            <td>
                                \${m40.numero || ""}
                            </td>

                            <td>
                                \${m40.data || ""}
                            </td>

                            <td>
                                \${m40.treno || ""}
                            </td>

                            <td>
                                \${m40.stazione || ""}
                            </td>

                            <td>
                                \${m40.regolatore || ""}
                                \${m40.localita || ""}
                            </td>

                            <td>

                                <button
                                    class="visualizza"
                                    data-indice="\${indice}"
                                >
                                    Visualizza
                                </button>

                                <button
                                    class="stampa"
                                    data-indice="\${indice}"
                                >
                                    Stampa
                                </button>

                                <button
                                    class="elimina"
                                    data-indice="\${indice}"
                                >
                                    Elimina
                                </button>

                            </td>
                        \`;

                        corpoArchivio.appendChild(riga);
                    });


                    document
                        .querySelectorAll(".visualizza")
                        .forEach(function (pulsante) {

                            pulsante.onclick = function () {

                                let indice =
                                    Number(this.dataset.indice);

                                visualizzaM40(indice);
                            };
                        });


                    document
                        .querySelectorAll(".stampa")
                        .forEach(function (pulsante) {

                            pulsante.onclick = function () {

                                let indice =
                                    Number(this.dataset.indice);

                                stampaM40(indice);
                            };
                        });


                    document
                        .querySelectorAll(".elimina")
                        .forEach(function (pulsante) {

                            pulsante.onclick = function () {

                                let indice =
                                    Number(this.dataset.indice);

                                eliminaM40(indice);
                            };
                        });
                }


                function visualizzaM40(indice) {

                    let archivio =
                        leggiArchivio();

                    let m40 =
                        archivio[indice];

                    if (!m40) {
                        alert("M40 non trovato.");
                        return;
                    }

                    let finestraM40 =
                        window.open("", "_blank");

                    if (finestraM40 === null) {
                        alert("Il browser ha bloccato la finestra.");
                        return;
                    }

                    finestraM40.document.write(\`

                        <!DOCTYPE html>

                        <html lang="it">

                        <head>

                            <meta charset="UTF-8">

                            <title>M40 \${m40.numero}</title>

                            <style>

                                body {
                                    font-family: Arial, sans-serif;
                                    padding: 25px;
                                }

                                table {
                                    border-collapse: collapse;
                                }

                            </style>

                        </head>

                        <body>

                            \${m40.html}

                        </body>

                        </html>
                    \`);

                    finestraM40.document.close();
                }


                function stampaM40(indice) {

                    let archivio =
                        leggiArchivio();

                    let m40 =
                        archivio[indice];

                    if (!m40) {
                        alert("M40 non trovato.");
                        return;
                    }

                    let finestraStampa =
                        window.open("", "_blank");

                    if (finestraStampa === null) {
                        alert("Il browser ha bloccato la stampa.");
                        return;
                    }

                    finestraStampa.document.write(\`

                        <!DOCTYPE html>

                        <html lang="it">

                        <head>

                            <meta charset="UTF-8">

                            <title>Stampa M40</title>

                            <style>

                                body {
                                    font-family: Arial, sans-serif;
                                    padding: 20px;
                                }

                                table {
                                    border-collapse: collapse;
                                }

                                @media print {

                                    body {
                                        margin: 0;
                                        padding: 0;
                                    }

                                }

                            </style>

                        </head>

                        <body>

                            \${m40.html}

                        </body>

                        </html>
                    \`);

                    finestraStampa.document.close();
                    finestraStampa.focus();

                    setTimeout(function () {
                        finestraStampa.print();
                    }, 300);
                }


                function eliminaM40(indice) {

                    let archivio =
                        leggiArchivio();

                    let m40 =
                        archivio[indice];

                    if (!m40) {
                        alert("M40 non trovato.");
                        return;
                    }

                    let conferma =
                        confirm(
                            "Vuoi eliminare l'M40 n. " +
                            m40.numero +
                            "?"
                        );

                    if (conferma === false) {
                        return;
                    }

                    archivio.splice(indice, 1);

                    localStorage.setItem(
                        "archivioM40",
                        JSON.stringify(archivio)
                    );

                    mostraArchivio();
                }


                mostraArchivio();

            <\/script>

        </body>

        </html>
    `);

    finestra.document.close();
}

// STAMPA UN M40 ARCHIVIATO

function stampaM40Archiviato(indice) {

    let archivio =
        leggiArchivio();

    if (
        indice < 0 ||
        indice >= archivio.length
    ) {
        alert("M40 non trovato.");
        return;
    }

    stampaDocumento(
        archivio[indice].html
    );
}


// ELIMINA UN M40 DALL'ARCHIVIO

function eliminaM40(indice) {

    let archivio =
        leggiArchivio();

    if (
        indice < 0 ||
        indice >= archivio.length
    ) {
        alert("M40 non trovato.");
        return;
    }

    let numero =
        archivio[indice].numero;

    let conferma =
        confirm(
            "Eliminare l'M40 n. " +
            numero +
            " dall'archivio?"
        );

    if (conferma === false) {
        return;
    }

    archivio.splice(indice, 1);

    localStorage.setItem(
        "archivioM40",
        JSON.stringify(archivio)
    );

    alert("M40 eliminato dall'archivio.");

    apriArchivio();
}


// LEGGE L'ARCHIVIO

function leggiArchivio() {

    let archivioSalvato =
        localStorage.getItem("archivioM40");

    if (archivioSalvato === null) {
        return [];
    }

    try {
        return JSON.parse(archivioSalvato);
    } catch (errore) {
        return [];
    }
}


// STAMPA UN DOCUMENTO HTML

function stampaDocumento(contenutoHTML) {

    let finestra =
        window.open("", "_blank");

    if (finestra === null) {
        alert(
            "Il browser ha bloccato la finestra di stampa."
        );
        return;
    }

    finestra.document.write(`

        <!DOCTYPE html>

        <html lang="it">

        <head>

            <meta charset="UTF-8">

            <title>Stampa M40</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                }

                table {
                    border-collapse: collapse;
                }

                @media print {

                    body {
                        margin: 0;
                        padding: 0;
                    }

                }

            </style>

        </head>

        <body>

            ${contenutoHTML}

        </body>

        </html>
    `);

    finestra.document.close();

    finestra.focus();

    setTimeout(function () {
        finestra.print();
    }, 300);
}