var shopName = "shoptrack"
var openingYear = 2026
var isOpen = true;
var manager = null;
var nextPromo;
var categoriesCount = 4;

console.log(shopName, typeof shopName);     //String
console.log(openingYear, typeof openingYear);   //number
console.log(isOpen, typeof isOpen);     //boolean
console.log(manager, typeof manager);   //object
console.log(nextPromo, typeof nextPromo);   //undefined undefined
console.log(categoriesCount, typeof categoriesCount);   //number


//  A function that converts a value to a number and return 0 if the result is NaN
function toNumber(value) {
    if(typeof value === "string") {
        value = value.split(",").join("")
    }

    var result = Number(value);

    if(Number.isNaN(result)) {
        return 0
    } else {
        return result;
    }
}

console.log(toNumber("15000"));     //15000
console.log(toNumber("15,000"));    //15000
console.log(toNumber(""));      // 0
console.log(toNumber(null));    // 0
console.log(toNumber("abc"));   // 0
console.log(toNumber(true));    // 1


// function that  that returns true for "", null, undefined, 0, NaN and an empty array, and false for everything else. 
function isEmpty(value) {
  var isNaNValue = typeof value === "number" && Number.isNaN(value);
  var isEmptyArray = Array.isArray(value) && value.length === 0;

  if (
    value === "" ||
    value === null ||
    value === undefined ||
    value === 0 ||
    isNaNValue ||
    isEmptyArray
  ) {
    return true;
  }

  return false;
}

console.log(isEmpty(NaN)); //true
console.log(isEmpty("")) //true
console.log(isEmpty(null)) //true
console.log(isEmpty(undefined)) //true
console.log(isEmpty(0)) //true
console.log(isEmpty([])) //true
console.log(isEmpty("shoptrack")) //false



// A function that logs at least 10 comparisons with a comment explaining each result.
function explainComparisons() {
  // true: == converts "" to number 0, so 0 == 0 is true
  console.log(0 == "");

  // false: === checks type too; number 0 is not the same type as string ""
  console.log(0 === "");

  // true: in loose equality (==), null and undefined are treated as equal to each other
  console.log(null == undefined);

  // false: strict equality (===) sees different types (null vs undefined)
  console.log(null === undefined);

  // 10: multiplication (*) converts numeric strings ("5" and "2") to numbers (5 * 2 = 10)
  console.log("5" * "2");

  // "52": + with a string does string concatenation instead of math, turning 2 into "2"
  console.log("5" + 2);

  // "object": classic JS quirk where typeof on null returns "object"
  console.log(typeof null);

  // false: NaN is never equal to anything—including another NaN—using == or ===
  console.log(NaN == NaN);

  // true: evaluated left to right -> (1 < 2) is true (1), then 1 < 3 is true
  console.log(1 < 2 < 3);

  // false: evaluated left to right -> (3 > 2) is true (converts to 1), then 1 > 1 is false
  console.log(3 > 2 > 1);

  // false: loose equality does not coerce false to 0 when comparing to ""
  console.log(false == "");

  // true: "0" converts to number 0 with ==, matching 0
  console.log(0 == "0");
}
explainComparisons()


// Function declarations are hoisted with their full body,
// so calling this before its definition works.
hoistingDemo();

  // Calling the var function expression before it is defined fails because
  // "var expressionDemo" is hoisted as "undefined", not as a function
  try {
    expressionDemo();
  } catch (error) {
    console.log("Function expression before definition threw:", error.name, "-", error.message);
  }

  // --- Definitions below ---
function hoistingDemo() {
  console.log("Function declaration ran.");
}

var expressionDemo = function () {
  console.log("Function expression ran.");
};