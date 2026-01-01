"use strict";

// let tshrit_size : string = "Maaz"
// let delieveryStatus = "Shipp"
var Size;

(function (Size) {
  Size[Size["Small"] = 0] = "Small";
  Size[Size["Medium"] = 1] = "Medium";
  Size[Size["Large"] = 2] = "Large";
})(Size || (Size = {}));

var orangeShirtSize = Size.Large;
console.log(orangeShirtSize);