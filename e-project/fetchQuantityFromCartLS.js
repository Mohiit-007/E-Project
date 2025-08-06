import { getcartproductfromLS } from "./getcartproduct";
    let cartproducts = getcartproductfromLS()

    export const fetchQuantityFromCartLS = (id,price)=>{
    let existingproduct = cartproducts.find((curr)=> curr.id === id )
    console.log(existingproduct)
    let quantity = 1
    if(existingproduct){
        quantity = existingproduct.quantity;
        price = existingproduct.price;
    }
    return {quantity , price}
};