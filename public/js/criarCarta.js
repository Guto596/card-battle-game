let imgButton = document.querySelector("#add-img-button");
let inputFile = document.querySelector("#inp-file-img-carta");
let imagemCarta = null;

imgButton.addEventListener("click", () => {
    inputFile.click()
});

inputFile.addEventListener("change", () => {
    imagemCarta = inputFile.files[0].name;
    console.log(imagemCarta);
});

async function addCarta() {
    let nomeCarta = document.querySelector("#nome-carta").value;
    let danoCarta = document.querySelector("#dano-carta").value;
    let hpCarta = document. querySelector("#hp-carta").value;
    
    const response = await fetch("/criar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ imagemCarta, nomeCarta, danoCarta, hpCarta  })
    })
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
}

document.querySelector("#button-criar-carta").addEventListener("click", addCarta)