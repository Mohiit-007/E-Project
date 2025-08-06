import { updatecartvalue } from "./cartvalue";

export const getcartproductfromLS = ()=>{
    let cartproducts = localStorage.getItem("cardProductLS")
    if(!cartproducts){
        return [];
    }
    cartproducts = JSON.parse(cartproducts)
    updatecartvalue(cartproducts);
    return cartproducts;
}