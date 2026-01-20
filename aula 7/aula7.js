const numeros = [1,2,3,4,5]

const dobro = numeros.map(numero => numero * 2)

console.log(dobro)


/*const numeros = [1,2,3,4,5]*/

const soma = numeros.reduce((acumulador, atual) => {
    const total = acumulador + atual

    return total 
})

/*console.log(soma)*/


const totalVendas = produtos.reduce((acumulador, produto) => {



    return acumulador + (produto.preco * produto.quantidade)
}, 0)

/*console.log(totalVendas.toLocaleString('pt-br', {
            style: 'currency', currency: 'BRL'
}))*/


const novosProdutos = produtos.map( produto => { 
    
    
    const novoPreco = produto.temDesconto ? produto.preco * 0.9 : produto.preco 
    return {
        id: produto.id,
        nome: produto.nome,
        preco: novoPreco.toLocaleString('pt-br', {
            style: 'currency', currency: 'BRL'
        }), 
        quantidade: produto.quantidade
    }

})