const products = [
    {name:"Laptop", price:55000, stock: 5},
    {name:"Mouse", price:500, stock: 0},
    {name:"Keyboard", price:1200, stock: 15},
    {name:"Monitor", price:12000, stock: 2},
    {name:"USB Cable", price:150, stock: 100},
    ]

    // const inStock = products.filter(product => product.stock > 0)
    // console.log(inStock)

    const onePick = products.filter(item=> item.price<5000)
    console.log(onePick)
     
    const Pname = products.map(item => item.name)
    console.log(Pname)

    const totalValue = products.reduce((sum,item)=> sum + item.price * item.stock, 0)
    console.log(totalValue)

    const expensive = products.filter(item => item.price >1000)
    console.log(expensive)

// array.filter(item => condition)

