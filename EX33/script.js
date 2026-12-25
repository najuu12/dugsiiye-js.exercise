
// Function to add a new item
function addItem() {

    let list = document.querySelector("#myList");

    let newItem = document.createElement("li");

    newItem.textContent = "Python";

    list.appendChild(newItem);
}


// Function to remove the last item
function removeItem() {

    let list = document.querySelector("#myList");

    if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
    }

}
