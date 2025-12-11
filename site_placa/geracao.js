    // calcular a media de geracao de consumo  das placas solares
    let resposta = document.getElementById('resposta')

    function calcular(potencia,radiacao){
        let calcularPlaca = (potencia*radiacao) / 1000
        return calcularPlaca

    }
    function principal(){
       // let potencia = 305, radiacao = 3.1
       let potencia = Number(document.getElementById(`potencia`).value)
       let radiacao = Number(document.getElementById('radiacao').value)

        let calcular2 = calcular(potencia, radiacao)



       console.log(calcular2)
       resposta.innerHTML = ``
       resposta.innerHTML += `${calcular2}`

    }

principal()