import { getcartproductfromLS } from "./getcartproduct";
import { removeproductfromcart } from "./removeproductfromcart";
import { updatecartproducttotal } from "./updatecartproducttotal";

export const incredecre = (event,id,stock,price)=>{
    const curElem = document.querySelector(`#card${id}`)
    const productQuantity = curElem.querySelector('.productQuantity');
    const producprice = curElem.querySelector('.productPrice')

    let quantity = 1;
    let localStorageprice = 0;
    // console.log(quantity) 

    let localcartproduct = getcartproductfromLS()
    let existingprod = localcartproduct.find((ele)=> ele.id === id );  
    // console.log(existingprod)

    if(existingprod){
        quantity = Number(existingprod.quantity);
        // console.log(quantity)
        localStorageprice = existingprod.price
    }
    else{
        localStorageprice = price;
        price = price;
    }

  if(event.target.className === "cartIncrement" ){
        if(quantity < stock){
            quantity += 1;
        }else if(quantity === stock){
            quantity = stock;
            localStorageprice = price*stock;
        }
  }

    if(event.target.className === "cartDecrement" ){
        if(quantity >1){
            quantity -= 1;
        }
    }
    
       localStorageprice = price*quantity;
       localStorageprice = Number(localStorageprice.toFixed(2))

       let updatecart = {id,quantity,price : localStorageprice }
        updatecart = localcartproduct.map((curr)=>{
            return curr.id === id ? updatecart : curr ;
        })
        console.log(updatecart)
        localStorage.setItem("cardProductLS",JSON.stringify(updatecart));

        productQuantity.innerText = quantity;
        // console.log(quantity)
        producprice.innerText = localStorageprice;

        updatecartproducttotal();
}