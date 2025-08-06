import products from './api/products.json'
import { fetchQuantityFromCartLS } from './fetchQuantityFromCartLS'
import { getcartproductfromLS } from './getcartproduct'
import { incredecre } from './incredecre'
import { removeproductfromcart } from './removeproductfromcart'
import { updatecartproducttotal } from './updatecartproducttotal'

let cartproducts = getcartproductfromLS()

let filterProducts = products.filter((curr)=>{
    return cartproducts.some((curElem) => curElem.id === curr.id )
})


const cartelement = document.querySelector('#productCartContainer')
const templatecontainer = document.querySelector('#productCartTemplate')

const showCartProduct = ()=>{
    filterProducts.forEach((curProd) => {
        const{id,name,price,image,category,stock} = curProd;

        let productClone = document.importNode(templatecontainer.content, true);

        const lSAtualData = fetchQuantityFromCartLS(id,price)

        productClone.querySelector('#cardValue').setAttribute('id',`card${id}`)
        productClone.querySelector('.category').textContent =category;
        productClone.querySelector('.productName').textContent = name;
        productClone.querySelector('.productImage').src = image;
        productClone.querySelector('.productQuantity').textContent = lSAtualData.quantity
        productClone.querySelector('.productPrice').textContent = lSAtualData.price

        productClone.querySelector('.stockElement').addEventListener('click',(event)=>{
             incredecre(event,id,stock,price)
            })

        productClone.querySelector('.remove-to-cart-button').addEventListener('click',()=> removeproductfromcart(id))
        cartelement.appendChild(productClone)
    })
}

// console.log(filterProducts)
showCartProduct();

updatecartproducttotal();
