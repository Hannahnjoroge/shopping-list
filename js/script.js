// const price = document.getElementById("price");
// const add = document.getElementById("add");
// const minus = document.getElementById("minus");
// const quantity = document.getElementById("quantity");
// const deleteItem = document.getElementById("deleteItem");
// // const hearts = document.querySelector("i.fas.fa-heart")
// const itemOne = document.getElementById("itemOne");
// const like = document.getElementById("like");

// let total = 0;
// const priceOfOne = parseInt(price.textContent.replace(/\D/g, ''), 10);

// add.addEventListener("click", () => {
//     total += 1
//     quantity.textContent = total
//     const totalPrice = priceOfOne * total
//     price.textContent = totalPrice + " $"
// })


// minus.addEventListener("click", () => {
//     total > 0 ? total -= 1 : total = 0
//     quantity.textContent = total
//     price.textContent = priceOfOne * total + " $";
// })

// deleteItem.addEventListener("click", () => {
//     itemOne.remove();
// })

// like.addEventListener("click", () => {
//     like.classList.toggle("liked")
// })

const cards = document.querySelectorAll(".outerCard")

cards.forEach(card => {
    const priceEl = card.querySelector(".unit-price");
    const add = card.querySelector(".add");
    const minus = card.querySelector(".minus");
    const quantityEl = card.querySelector(".quantity");
    const deleteItem = card.querySelector(".delete");
    const like = card.querySelector(".like");

    let quantity = 0
    const unitPrice = parseInt(priceEl.textContent.replace(/\D/g, ''), 10)

    add.addEventListener("click", () => {
        quantity += 1
        quantityEl.textContent = quantity
        let totalPrice = unitPrice * quantity
        priceEl.textContent = totalPrice + " $"

    })

    minus.addEventListener("click", () => {
        quantity > 0 ? quantity -= 1 : quantity = 0
        quantityEl.textContent = quantity
        priceEl.textContent = unitPrice * quantity + " $"
    })

    like.addEventListener("click", () => {
        like.classList.toggle("liked")
    
    })

    deleteItem.addEventListener("click", () => {
        const productContainer = card.closest(".outerCard");
        productContainer.remove()
    })
})