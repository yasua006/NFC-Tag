// hent express fra npm biblioteket
const express = require('express');
// hent helmet fra npm biblioteket
const helmet = require('helmet'); // brukt for mer sikkerhet
// hent crypto fra npm biblioteket
const crypt = require('crypto'); // brukt for random id

const app = express();

// lag en port nummer
const port: number = 3000;

interface ELEVER_INFO {
    "elever info": [
        {
            "id": string,
            "levert": boolean
        }
    ]
}

// lag mock json
let json: ELEVER_INFO = {
    "elever info": [
    {
        "id": "1",
        "levert": false
    }
]
}

// litt http sikkerhet
app.use(
  helmet({
    // grunn: default er av
    crossOriginEmbedderPolicy: true,
    // grunn: personvern
    xDnsPrefetchControl: { allow: true },
  }),
);

app.use(express.json()); // gjor json til JSON API

// vis frontend filer
app.use(express.static('public'));

// hent json data og vise det
app.get('/api', (req: any, res: any) => {
    res.json(json); // bruk json
});

// lag mer json data
app.post('/api', (req: any, res: any) => {
    // lag en ny id
    const ny_id = crypt.randomUUID();

    interface Elev_INFO {
        "id": string,
        "levert": false
    }

    // lag elev info
    const elev_info: Elev_INFO = {
        "id": ny_id,
        "levert": false
    };

    // lag ny elev
    json["elever info"].push(elev_info);

    res.status(201).json(elev_info);
});

app.post('/api/elever/info/:id', (req: any, res: any) => {
    // få elev id
    const elev_id = req.params.id;
    // få elev info
    const elev_info = json["elever info"].find((elev) => elev.id === elev_id);

    // håndtere ugyldig elev info
    if (!elev_info) {
        return res.status(404).json({"error": "Elev finnes ikke!"});
    }

    // bruk den nye elev info
    res.json(elev_info);
});

app.post('/api/elever/info/:id/levert', (req: any, res: any) => {
    // få elev id
    const elev_id = req.params.id;
    // få elev info
    const elev_info = json["elever info"].find((elev) => elev.id === elev_id);

    // håndtere ugyldig elev info
    if (!elev_info) {
        return res.status(404).json({"error": "Elev finnes ikke!"});
    }

    // toggle
    elev_info.levert = !elev_info.levert;

    // lag den nye elev info
    res.json(elev_info); // bruk oppdatert json
});

// start serveren
app.listen(port, () => {
    console.log("JSON", port);
});