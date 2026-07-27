async function classifyIntent(question) {

    const text = question.toLowerCase();


    const travelKeywords = [
        "hotel",
        "stay",
        "room",
        "resort",
        "villa",
        "book",
        "booking",
        "trip",
        "travel",
        "vacation",
        "holiday",
        "honeymoon",
        "beach",
        "mountain",
        "budget",
        "luxury",
        "destination",
        "family"
    ];


    const platformKeywords = [
        "login",
        "signup",
        "sign up",
        "account",
        "listing",
        "review",
        "cancel",
        "refund",
        "payment",
        "website",
        "tripnest",
        "profile"
    ];


    for (let word of travelKeywords) {
        if (text.includes(word)) {
            return "TRAVEL";
        }
    }


    for (let word of platformKeywords) {
        if (text.includes(word)) {
            return "PLATFORM";
        }
    }


    return "GENERAL";
}


module.exports = classifyIntent;