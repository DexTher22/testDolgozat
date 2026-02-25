/*
* File: calcArea.spec.js
* Author: Magyar Márk
* Copyright: 2026, Magyar Márk
* Group: Szoft V
* Date: 2026-02-25
* Github: https://github.com/DexTher22/testDolgozat
* Licenc: MIT
*/

import { expect } from "chai";
import { calcArea } from "../src/circle.js";



describe("calcArea()", () => {
    it("sugár 1, terület 3.14", () => {
        expect(calcArea(1)).to.be.closeTo(3.14159, 0.0001);
    });
    it("sugár 10, terület 314", () => {
        expect(calcArea(30)).to.be.closeTo(2827.43, 0.01);
    });
    it("sugár -1, error", () => {
        expect(() => calcArea(-1)).to.throw(Error);
    });
    it("sugár 0, error ", () => {
        expect(() => calcArea(0)).to.throw(Error);
    });
    it("sugár 0.00001, terület 00000314", () => {
        expect(calcArea(0.00001)).to.be.closeTo(0.0000314159, 0.0001);
    });
    it("Szöveges bemenet, error", () => {
        expect(calcArea("abc")).to.throw("Hibás adat (betű) ");
    })

});