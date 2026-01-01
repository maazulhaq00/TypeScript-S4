// let tshrit_size : string = "Maaz"
// let delieveryStatus = "Shipp"
var Size;
(function (Size) {
    Size["Small"] = "s";
    Size["Medium"] = "m";
    Size["Large"] = "l";
})(Size || (Size = {}));
let orangeShirtSize = Size.Large;
console.log(orangeShirtSize);
var Status;
(function (Status) {
    Status["pending"] = "p";
    Status["approved"] = "a";
    Status["shipped"] = "s";
    Status["delievered"] = "d";
})(Status || (Status = {}));
let myOrderStatus = Status.shipped;
console.log(myOrderStatus);
export {};
