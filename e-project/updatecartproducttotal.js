import { getcartproductfromLS } from "./getcartproduct"

export const updatecartproducttotal = ()=> {

    let productsubtotal = document.querySelector('.productSubTotal')
    let productfinaltotal = document.querySelector('.productFinalTotal')

    let localcartproduct  = getcartproductfromLS()
    let initailvalue = 0;
    let totalproductprice = localcartproduct.reduce( (acc,num)=>{
        let producprice = parseInt(num.price) || 0; 
        return acc+producprice;
    },initailvalue)
    productfinaltotal.innerHTML = (`₹${totalproductprice  + 50 }`)
    productsubtotal.innerHTML = (`₹${totalproductprice}`)
}