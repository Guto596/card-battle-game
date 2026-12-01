import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";
import path from "path"


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/criar", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "html", "criarCarta.html"))
});

app.post("/criar", (req, res) => {
    const objetoCarta = req.body;
    console.log(objetoCarta);
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});