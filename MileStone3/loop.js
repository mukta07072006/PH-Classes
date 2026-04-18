const mobile ={
    brand: 'samsung',
    model: 's23 ultra',
    price: 120000,
    features: ['5g', '128gb', '8gb ram', '108mp camera'],
    variant: {
        colors: ['black', 'blue', 'green'],
        warranty: '1 year'
    }

}
// in for Object
// of for Array

for (let prop in mobile){
    console.log(prop);
    console.log(mobile[prop]);
}


for (const key of Object.keys(mobile)){
    console.log(key, ':', mobile[key]);
}