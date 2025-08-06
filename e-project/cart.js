import { updatecartvalue } from "./cartvalue";
import { getcartproductfromLS } from "./getcartproduct";
import { showToast } from "./showToast";

getcartproductfromLS();

export  const addtocart = (e,id,stock)=>{
    let arrlocalstorage = getcartproductfromLS();  
      const currentproelement = document.querySelector(`#card${id}`)
    //   console.log(currentproelement)
      let quantity = currentproelement.querySelector('.productQuantity').innerText;
      let price = currentproelement.querySelector('.productPrice').innerText;

    //   console.log(quantity,price);
    price = price.replace("₹","")

    let exisitngProd = arrlocalstorage.find((curr)=>{
       return curr.id === id;
    })
    // console.log(exisitngProd)
    if(exisitngProd && quantity >1 ){
       quantity = Number(exisitngProd.quantity) + Number(quantity)
        price = Number(price*quantity);
        let updatecart = {id,quantity,price}
        arrlocalstorage.map((curr)=>{
            return curr.id === id? updatecart : curr ;
        })
        console.log(updatecart)
        localStorage.setItem("cardProductLS",JSON.stringify(arrlocalstorage))
    }


    if(exisitngProd){
        return false;
    }

    price = Number(price*quantity)
    console.log(quantity,price);

     arrlocalstorage.push({id,quantity,price})

     localStorage.setItem("cardProductLS",JSON.stringify(arrlocalstorage))
     console.log(arrlocalstorage)

     updatecartvalue(arrlocalstorage);

    //  showToast("add",id);
     
}