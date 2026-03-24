let nome = prompt(`Insira seu nome: `)
let passageiro = parseFloat(prompt(`Insira a sua categoria (1 - Adulto, 2 - Estudante, 3 - Idoso, 4 - Criança menor de 5 anos): `))
let destino = parseFloat(prompt(`Insira seu destino  (1 - Destino A: R$ 45,00 / 2 - Destino B: R$ 72,00 / 3 - Destino C: R$ 110,00 / 4 - Destino D: R$ 138,00): `))
let quantidade = parseFloat(prompt(`Insira a quantidade de passagens: `))

let valor
let desconto

switch(destino){
    case 1:
        valor = 45
        break
    case 2:
        valor = 72
        break
    case 3: 
        valor = 110
        break
    case 4:
        valor = 138
        break
    default:
        console.log(`Destino inválido!`)
}

switch(passageiro){
    case 1:
        passageiro = `Adulto`
        desconto = 0
        break
    case 2:
        passageiro = `Estudante`
        desconto = 50
        break
    case 3: 
        passageiro = `Idoso`
        desconto = 50
        break
    case 4:
        passageiro = `Criança menor de 5 anos`
        desconto = 100
        break
    default:
        console.log(`Passageiro inválido!`)
}

let subtotal = valor * quantidade
let valorDesconto = subtotal * (desconto / 100)
let total = subtotal - valorDesconto

let pagamento = total < 100 ? `PAGAMENTO À VISTA` : `PARCELÁVEL EM ATÉ 3X SEM JUROS`

switch(true){
    case total == 0:
        console.log(`Embarque gratuito liberado.`)
        break
    case total < 100:
        console.log(`Dirija-se ao guichê para pagamento.`)
        break
    case total < 200:
        console.log(`Pagamento via terminal disponível.`)
        break
    case total >= 200:
        console.log(`Atendimento prioritário no guichê VIP.`)
        break
}

console.log(`Destino: ${destino}`)
console.log(`Valor: R$ ${total.toFixed(2)}`)
