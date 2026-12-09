// List where the products are saved
let cart = [];

// Add the product and clear the box
// If the box is empty, show a warning instead
function addProduct() {
    let input = document.getElementById("newProduct");
    let product = input.value.trim(); // trim removes spaces at the start and end
    if (product === "") {
        document.getElementById("output").value = "Please write a product.";
        return; // stop here, so nothing is added
    }
    cart.push(product);
    input.value = "";
}
// Write the list in the messages box
function showProducts() {
    let text = "";
    for (let i = 0; i < cart.length; i++) {
        text += i + ": " + cart[i] + "\n";
    }
    document.getElementById("output").value = text;
}
// Change the product in the given position
// Check first that the position exists and the new text is not empty
function modifyProduct() {
    let position = Number(document.getElementById("position").value);
    let newText = document.getElementById("newText").value.trim();
    let output = document.getElementById("output");
    if (!Number.isInteger(position) || position < 0 || position >= cart.length) {
        output.value = "That position doesn't exist.";
        return; // stop here, so nothing changes
    }
    if (newText === "") {
        output.value = "Please write the new product.";
        return;
    }
    cart[position] = newText;
    showProducts();
}