document.getElementById("buscarcep").addEventListener("click", () =>{
    const cep = document.getElementById("cep").value
    const p = document.querySelector("p")
    
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(resposta => resposta.json())
    .then(data =>{

        p.innerHTML += `${data.logradouro} <br> ${data.bairro} <br> ${data.estado}`
        
    })
})