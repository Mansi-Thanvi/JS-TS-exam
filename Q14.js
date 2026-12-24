function flightDetails(process) {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
        if (process) {
            resolve("Flight Details:");
            console.log("No. "+ 20);
            console.log("Fare: "+ 30000);
            console.log("Availability: "+ "OPEN");
            
        } else {
            reject("Something occurred. Please try again later.");
        }
    }, 2000);
    })
}

async function Task() {
    try {
        flightDetails(true)
        
    } catch (error) {
        console.log(error);
        
    }
}

console.log(Task());
