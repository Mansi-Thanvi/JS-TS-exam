class Passenger{
    pname:string = "Tom"
    passengerId:number = 12
    seatNumber:number = 25
    address:string = "Mumbai"

    constructor(pname:string, passengerId:number, seatNumber:number, address:string){
        this.pname = pname
        this.passengerId = passengerId
        this.seatNumber = seatNumber
        this.address = address
    }

    displayInfo(){
        console.log("Name: "+ this.pname);
        console.log("Id: "+ this.passengerId);
        console.log("Seat No.: "+ this.seatNumber);
        console.log("Address: "+ this.address);
        
    }
}

const p = new Passenger("Jerry", 23, 40, "London")
p.displayInfo()