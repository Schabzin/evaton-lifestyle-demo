const test = require("node:test");
const assert = require("node:assert/strict");
const { checkQuote } = require("./corporate.js");

const TODAY = "2026-11-28";
const GOOD = { company: "Vaal Bank", date: "2026-12-10", guests: "40", setupId: "classroom" };

test("a complete request passes", () => {
    assert.equal(checkQuote(GOOD, TODAY), "");
});

test("a past date is refused", () => {
    assert.match(checkQuote({ ...GOOD, date: "2026-11-01" }, TODAY), /already passed/);
});

test("no set-up chosen is refused", () => {
    assert.match(checkQuote({ ...GOOD, setupId: "" }, TODAY), /how the room should be set up/);
});

test("half a guests is refused", () => {
    assert.match(checkQuote({ ...GOOD, guests: "2.5" }, TODAY), /whole number/);
});

test("too many guests for the set-up names the limit", () => {
    assert.equal(checkQuote({ ...GOOD, guests: "70" }, TODAY),
      "Classroom (tables facing the front) seats up to 60. For 70 guests, please choose a bigger set-up.");
});