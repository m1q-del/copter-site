const cart = document.querySelector(".cart")
const overlay = document.querySelector(".overlay")
const cartBtn = document.querySelector(".cart__btn")

const closeBtn = document.querySelector(".btn__cart")

const openCart = ()=>{
    cartBtn.addEventListener("click", () =>{
        cart.classList.add("active")
        overlay.classList.add("active")
    })
};

const closeCart = () => {
    closeBtn.addEventListener("click", () =>{
        cart.classList.remove('active')
        overlay.classList.remove("active")
    })
};

openCart();
closeCart();