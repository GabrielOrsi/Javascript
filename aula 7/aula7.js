const numeros = [1,2,3,4,5]

const dobro = numeros.map(numero => numero * 2)

console.log(dobro)


/*const numeros = [1,2,3,4,5]*/

const soma = numeros.reduce((acumulador, atual) => {
    const total = acumulador + atual

    return total 
})

/*console.log(soma)*/