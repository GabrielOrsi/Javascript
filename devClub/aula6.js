const user = [
    {name: 'Rodolfo', age: 33, contact: '(19) 94343-3434'},
    {name: 'Paulo', age: 21, contact: '(19) 94443-3434'},
    {name: 'Aline', age: 40, contact: '(19) 94553-3434'},
    {name: 'Maria', age: 12, contact: '(19) 94366-3774'},
]

/*user.forEach (function(item, index){
    console.log(item)
    console.log(index)
}) */

    user.forEach (function(item, index){
        if(item.age <18){
            console.log(`o cliente ${item.name}, posição ${index} é menor de idade`)
        }
    })
