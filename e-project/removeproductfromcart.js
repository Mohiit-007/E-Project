import { updatecartvalue } from "./cartvalue"
import { getcartproductfromLS } from "./getcartproduct"
import { showToast } from "./showToast";
import { updatecartproducttotal } from "./updatecartproducttotal";

export const removeproductfromcart = (id)=>{
    let cartProducts = getcartproductfromLS();
    cartProducts = cartProducts.filter((currele)=> currele.id !== id )
    localStorage.setItem("cardProductLS",JSON.stringify(cartProducts))
    
    console.log(id)
    let removediv = document.getElementById(`card${id}`)
    console.log(removediv)
    if(removediv){
        removediv.remove();

        // showToast("delete",id)
    }
    updatecartproducttotal();
    return updatecartvalue(cartProducts)

}