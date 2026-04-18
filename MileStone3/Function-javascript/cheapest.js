const phones = [
    {name: 'Samsung', Price: 122000},
    {name: 'Oppo', Price: 42000},
    {name: 'Iphone', Price: 222000},
    {name: 'Nothing', Price: 32000},
    {name: 'Motorolla', Price: 92000}
]


function cheapPhone(phones){
    let cheapestPrice = phones[0];
    for (const name of phones){
        if (name.Price < cheapestPrice.Price){
            cheapestPrice = name;
        }
    }
    return cheapestPrice;
}

const cheapestPhone = cheapPhone(phones);
console.log(cheapestPhone);

