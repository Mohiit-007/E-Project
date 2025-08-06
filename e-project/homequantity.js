export const homeQuantityToggle = (e,id,stock)=>{
    const currentcardElement = document.querySelector(`#card${id}`)
    // console.log(currentcardElement)

    const productQunatity  = currentcardElement.querySelector('.productQuantity ')
    let quantity = parseInt(productQunatity.getAttribute("data-quantity")) || 1; // for Updated data


    if(e.target.className === "cartIncrement" ){
        if(quantity < stock){
            quantity += 1;
        }
        else if(quantity === stock){
            quantity = stock;
        }
    }

    if(e.target.className === "cartDecrement" ){
        if(quantity >1){
            quantity -= 1;
        }   
    }
    productQunatity.innerText = quantity;
    productQunatity.setAttribute("data-quantity",quantity)
    console.log(quantity)
}