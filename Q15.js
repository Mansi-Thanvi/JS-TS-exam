function BookingHistory(process) {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
        if (process) {
            resolve("History:");
            console.log("No. "+ 20);
            console.log("Fare: "+ 30000);
            console.log("Destination: "+ "Mumbai");
            console.log("Date of Booking: " + "23-dec-2025");
            
            
        } else {
            reject("Something occurred. Please try again later.");
        }
    }, 2000);
    })
}

async function Task2() {
    try {
        BookingHistory(true)
        
    } catch (error) {
        console.log(error);
        
    }
}

console.log(Task2());
