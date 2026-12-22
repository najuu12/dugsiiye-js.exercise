function getSuccessMessage() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Success! Data fetched successfully.");
        }, 2000);
    });
}

// Using Async and Await
async function displayMessage() {
    try {
        const message = await getSuccessMessage();
        console.log(message);
    } catch (error) {
        console.log("Error:", error);
    }
}

// Call the function
displayMessage();