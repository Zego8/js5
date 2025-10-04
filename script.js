let users = {};


for (let i = 1; i <= 10; i++) {

    let name = prompt(`Введите имя пользователя №${i}:`);
    let age = prompt(`Введите возраст пользователя №${i}:`);

    users[i] = {
        имя: name,
        возраст: Number(age)
    };
    
}


for (let key in users) {

    console.log(`Пользователь - ${key}`);
    console.log(`Имя - ${users[key].имя}`);
    console.log(`Возраст - ${users[key].возраст}`);

}

console.log("Вся база пользователей:", users);





const cart = cartObj();

console.log(cart);

let delivery = 9000

let message = `Вы заказали`

for (const key in cart) {
    message += " " + key;
    console.log(message);
    for (const key2 in cart[key]) {
        if (key2 == "info") {
            message += " " + cart[key][key2];
            console.log(message);
        }else if (key2 == "price") {
            delivery += cart[key][key2];
            console.log(delivery);
        }
    }
}
console.log(`${message}  |  общая стоимость ${delivery} сум с доставкой в (9000) ` );
