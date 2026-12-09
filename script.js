const itemForm = document.querySelector(".item-form");
console.log(itemForm);

const itemInput = document.querySelector("#item-input");
console.log(itemInput);

const itemCount = document.querySelector(".item-count");
console.log(itemCount);

const shoppingList = document.querySelector(".shopping-list");
console.log(shoppingList);

const clearButton = document.querySelector(".clear-button");
console.log(clearButton);

itemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(itemInput.value);
    if (itemInput.value === "") return;

    const item = document.createElement("li");
    item.textContent = itemInput.value;

    shoppingList.appendChild(item);
    updateCount();
});

function updateCount() {
    const count = shoppingList.querySelectorAll("li").length;
    const text = count <= 1 ? "article" : "articles";
    
    return itemCount.textContent = `${count} ${text}`;
};

clearButton.addEventListener("click", () => {
    shoppingList.textContent = "";

    updateCount();
});
