export const showToast = (operation,id)=>{
    const toast = document.querySelector('div')
    toast.classList.add('toast')

    if(operation === "add"){
        toast.textContent = `Product with ID ${id} has been added.`
    }
    else{
        toast.textContent = `Product with ID ${id} has been deleted.`
    }

    document.body.appendChild(toast)

    setTimeout( ()=>{
        toast.remove();
    },2000 )

}

