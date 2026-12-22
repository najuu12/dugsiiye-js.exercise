function getSuccessMessage() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Success! Promise resolved after 2 seconds.");
        }, 2000);
    });
}

// Handle the Promise
getSuccessMessage()
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log("Error:", error);
    });