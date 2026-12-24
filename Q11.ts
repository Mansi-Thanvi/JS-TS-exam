class Flight1 {
    name = "Indigo"
    flightId = 12
    fare = 89000
    constructor(name: string, flightId: number, fare: number) {
        this.name = name
        this.flightId = flightId
        this.fare = fare
    }
    displayDetails(){
        console.log("Flight Details:");
        
        console.log("Name: " + this.name);
        console.log("Flight Id: "+ this.flightId);
        console.log("Fare: "+ this.fare);
        
    }
}

const f = new Flight1("Thomas Airlines", 30, 900000)
f.displayDetails()