import './style.css'

import products from './api/products.json'
import { showProductContainer } from './homeproductcards'
console.log(products)

showProductContainer(products);
