// Function to fetch JSON data
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const jsonData = '{"name": "Ahmed", "age": 25, "city": "Borama"}';

            resolve(jsonData);
        }, 2000);
    });
}

// Fetch and parse JSON data
async function getData() {
    try {
        const response = await fetchData();

        const data = JSON.parse(response);

        console.log("JSON Data:", data);

    } catch (error) {
        console.log("Error:", error);
    }
}

// Call the function
getData();

// Other code can run while waiting
console.log("Other code is running...");