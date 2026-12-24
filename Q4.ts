abstract class CrewMember{
    abstract getDetails():void
    abstract getRole():void
}

class Pilot extends CrewMember{
    name:string = "Tom"
    age:number = 30
    role:string = ""
    getDetails(): void {
        console.log("Pilot Details: ");
        
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
    getRole(): void {
        this.role = "Pilot"
        console.log("Role: "+ this.role);
    }
}

class CabinCrew extends CrewMember{
    name:string = "Jerry"
    age:number = 41
    role:string = ""
    constructor(name:string, age:number, role:string) {
        super()
        this.name = name
        this.age = age
        this.role = role
    }
    getDetails(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
    getRole(): void {
        console.log("Role: "+ this.role);
    }
}

const p = new Pilot()
const c = new CabinCrew("Harry", 29, "Crew")

p.getDetails()
p.getRole()

c.getDetails()
c.getRole()