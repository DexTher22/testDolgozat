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
import { calcArea } from "../src/circle";



describe("calcArea()", () => {
    it("sugár 1, terület 3.14", () => {
        expect(calcArea(1).closeTo(3.14,0.01))
    });
    it("sugár 10, terület 314", () => {
        expect(calcArea(10).closeTo(314,0.01))
    });
    it("sugár -1, error", () => {
        expect(() => calcArea(-1)).to.throw(Error);
    });
    it("sugár 0, error ", () => {
        expect(() => calcArea(0)).to.throw(Error);
    });
    it("sugár 0.00001, terület 00000314", () => {
        expect(calcArea(0.00001).closeTo(0.0000314,0.0000001));
    });

});