
function changeImage() {

    // Ask for a new image URL
    let imageUrl = prompt("Enter the new image URL:");

    // Ask for border color
    let borderColor = prompt("Enter border color:");

    // Ask for image width
    let width = prompt("Enter image width in pixels:");

    // Ask for image height
    let height = prompt("Enter image height in pixels:");

    // Ask for border radius
    let borderRadius = prompt("Enter border radius in pixels:");

    // Select the image
    let image = document.getElementById("myImage");

    // Change image URL
    if (imageUrl) {
        image.src = imageUrl;
    }

    // Apply styles dynamically
    image.style.border = "5px solid " + borderColor;
    image.style.width = width + "px";
    image.style.height = height + "px";
    image.style.borderRadius = borderRadius + "px";
}
