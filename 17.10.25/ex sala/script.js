document.getElementById("buscarcep").addEventListener("click", () => {
    const cep = document.getElementById("cep").value
    const p = document.querySelector("p")

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(resposta => resposta.json())
    .then(data => {
        console.log(data)
        let keys = Object.keys(data)
        let valores = Object.values(data)

        p.innerHTML = ""
        keys.forEach(el=>{
            p.innerHTML+=`${el}: ${valores[keys.indexOf(el)]} <br>`
        })
    })
})