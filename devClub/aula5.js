/*const user = ['joão', 'maria', 'aline']


for (let i = 0; i < user.length; i++){
    console.log(user[i])
}
*/

/*const user = ['joão', 'maria', 'aline']


for (let name of user){
    console.log(user[i])
}
*/


const user = {
    name: "gabriel",
    age: 21,
    street: "João Dalmolin"
}

/*console.log(user.age)*/

for( let key in user ) {
    console.log(`${key} : ${user[key]}`)
}