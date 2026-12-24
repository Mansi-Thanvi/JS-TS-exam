class SeatException {
    constructor(message) {
        
    }
}

function Seats(num) {
    try {
        const seat = 10;
        seat = seat - num;
        if (seat < 5) {
            throw new SeatException
            
        } else {
            
        }
    } catch (Exception ) {
        
    }   
}