const SETUPS = [
    { id: "theatre", name: "Theatre (rows of chairs)", capacity: 120 },
    { id: "classroom", name: "Classroom (tables facing the front)", capacity: 60 },
    { id: "banquet", name: "Banquet (round tables)", capacity: 80 },
    { id: "boardroom", name: "Boardroom (one long table)", capacity: 20 },
];

function findSetup(id) {
    return SETUPS.find((setup) => setup.id === id);
}

function checkQuote(request, today) {
    if (request.company.trim() === "") {
        return "Please enter your company or organisation name.";
    }
    if (request.date === "") {
        return "Please choose a date for your event.";
    }
    if (request.date < today) {
        return "That date has already passed. Please choose a future date.";
    }
    const setup = findSetup(request.setupId);
    if (!setup) {
        return "Please choose how the room should be set up.";
    }
    const guests = Number(request.guests);
    if (!Number.isInteger(guests) || guests < 1) {
        return "Please enter the number of guests as a whole number.";
    }
    if (guests > setup.capacity) {
        return `${setup.name} seats up to ${setup.capacity}. For ${guests} guests, please choose a bigger set-up.`;
    }
    return "";
}

if (typeof module !== "undefined") {
    module.exports = { SETUPS, findSetup, checkQuote };
}