class InvalidPromoCode extends Error{
    constructor(msg) {
        super(msg)
        // name = "InvalidPromoCodeError"
    }
}

function PromoCode(bol) {
    try {
        if (bol != true) {
            throw new InvalidPromoCode("Please enter correct promo code.")
        } else {
            console.log("YAAAY! Code applied!");
        }
    } catch (error) {
        console.log(error);
    }
}

PromoCode(true)
PromoCode(false)