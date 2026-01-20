const produtos = [
    {id: 1, nome:'Smartphone Galaxy s21', preco: 3999.99, temDesconto: true, quantidade: 1},
    {id: 2, nome:'Notebook Dell', preco: 4500.99, temDesconto: false, quantidade: 3},
    {id: 3, nome:'Smart TV', preco: 2700.99, temDesconto: false, quantidade: 5},
    {id: 4, nome:'Fone', preco: 329.99, temDesconto: true, quantidade: 3},
    {id: 5, nome:'Câmera', preco: 3222.99, temDesconto: false, quantidade: 8},
    {id: 6, nome:'Tablet', preco: 4999.99, temDesconto: true, quantidade: 2},
    {id: 7, nome:'Console', preco: 4222.99, temDesconto: false, quantidade: 8},
    {id: 8, nome:'Smartwatch', preco: 2399.99, temDesconto: true, quantidade: 5},
    {id: 9, nome:'Impressora', preco: 499.99, temDesconto: false, quantidade: 16},
    {id: 10, nome:'Caixa de Som', preco: 1000.99, temDesconto: true, quantidade: 7},
];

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

const totalVendas = produtos.reduce((acumulador, produto) => {



    return acumulador + (produto.preco * produto.quantidade)
}, 0)

console.log(totalVendas.toLocaleString('pt-br', {
            style: 'currency', currency: 'BRL'
}))