
// PART2 ---- conditionals & Loops 
// The getDiscountRate function  uses switch inside. 
function getDiscountRate(tier) {
  switch (tier) {
    case "gold":
      return 0.10
    case "silver":
      return 0.05
    case "bronze":
        return 0
    default:
      return 0
  }
}

/* Uses if / else if / else
-- you can test with file data.js in products array.
*/

function stockLabel(stock) {
  if (stock === 0) {
    return "Out of stock"
  } else if (stock >= 1 && stock <= 5) {
    return "Low stock"
  } else if (stock >= 6 && stock <= 20) {
    return "In stock"
  } else {
    return "Plenty"
  }
}

// Uses a plain for loop (no array methods)
function countInStock(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock > 0) {
      count++
    }
  }
  return count
}


/*  Uses a for loop and break
 Test with products array in data.js
*/

function findFirstOutOfStock(list) {
  let found = null;
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock === 0) {
      found = list[i];
    }
  }
  return found
}



/* Uses a for loop and continue
 Test with products array in data.js
 */

function printNamesExcept(list, category) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].category === category) {
     continue
    }
    console.log(list[i].name) 
  }
}


/* Loops through order.items and sums qty
 Test with orders array in data.js
*/

function sumQuantities(order) {
  let totalQty = 0
  for (let i = 0; i < order.items.length; i++) {
    totalQty += order.items[i].qty
  }
  return totalQty
}


/*Uses nested loops (no array methods)
Test data.js with orders and products arrays
*/
function orderTotal(order, list) {
  let total = 0
  for (let i = 0; i < order.items.length; i++) {
    const item = order.items[i]
    for (let j = 0; j < list.length; j++) {
      if (list[j].id === item.productId) {
        total += list[j].price * item.qty
        break
      }
    }
  }
  return total
}


// 8. Uses a while loop
function countdownStock(n) {
  while (n > 0) {
    console.log(n)
    n--
  }
  console.log("Sold out!")
}

// 9. Uses a do...while loop with prompt()
function askUntilValid() {
  let num
  do {
    const input = prompt("Enter a number between 1 and 10:");
    num = Number(input)
  } while (isNaN(num) || num < 1 || num > 10)
  
  return num
}

//  Nested for loops for an n x n table
function multiplicationTable(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      row += (i * j) + "\t";
    }
    console.log(row.trim());
  }
}


// PART3 ---- Functions and Scope ----

/* FormatPrice function that 
Build the thousands separator 
*/

function formatPrice(amount) {
  const numStr=String(amount)
  let result=""
  let count=0

  for(let i=numStr.length-1;i>=0;i--){
    result=numStr[i]+result
    count++
    if(count%3===0 && i!==0){
      result=","+result
    }
  }
  return "RWF" + result;
}


/* formatDate function that
transform "2026-11-02" becomes "02 Nov 2026"
*/

function formatDate(dateString) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${dateString.split("-")[2]} ${months[Number(dateString.split("-")[1]) - 1]} ${dateString.split("-")[0]}`;
}



/*
slugify function that 
transform "27 inch Monitor" becomes "27-inch-monitor"
*/ 
function slugify(text) {
  return text.trim().toLowerCase().split(" ").join("-")
}


/*sumAll function that
 takes any number of arguments and returns their sum. 
 Test with:
 sumAll(1, 2, 3) 
 output.
  6.
*/

function sumAll() {
  let total = 0

  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i]
  }

  return total
}






/* Higher-order functions and callbacks.
a higher-order function that calls fn the given number of times, passing the current index. 
Example: repeat(function (i) { console.log(i); }, 3) 
outputs
 0 1 2.
*/

function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
   return  fn(i)
  }
}



/*
Testing applyToEach function with data.js products array and formatPrice function:
applyToEach(products,function(p){ return p.name})
---- output --
(8) ['Wireless Mouse', 'Mechanical Keyboard', 
'27 inch Monitor', 'USB-C Hub', 'Laptop Stand',
 'Webcam 1080p', 'Gaming Chair', 'Noise Cancelling
  Headphones']

  A function that return new array with transformed items with fn 
  --as the high order function. without using map() or other array methods.
*/

function applyToEach(list, fn) {
  var result = []

  for (var i = 0; i < list.length; i++) {
    var transformedItem = fn(list[i])
    result.push(transformedItem)
  }

  return result
}


/*
createIdGenerator() funcgtion that 
a closure.The counter must not be accessible from outside.
// var nextOrderId = createIdGenerator("O");
// console.log(nextOrderId()); // "O006"
// console.log(nextOrderId()); // "O007"
*/

function createIdGenerator(prefix) {
  var count = 5

  return function() {
    count++; 
    var paddedNumber = String(count).padStart(3, "0");
    return prefix + paddedNumber
  }
}


/* 
  Why the counter is not lost between calls:
  The returned inner function forms a closure over the `count` and `prefix` 
  variables. Even though `createIdGenerator` has already finished running, 
  JavaScript keeps `count` alive in memory because the inner function still 
  references it. However, outside code cannot access or change `count` directly.
*/




/*
makeCounter function to handle
 returns an object with increment(), decrement() and
getValue() methods that share one private variable.

Test with:
makeCounter().increment()
makeCounter().decrement()
makeCounter().getValue()
*/

function makeCounter() {
  var count = 0

  return {
    increment: function() {
      count++
      return count
    },
    decrement: function() {
      count--
      return count
    },
    getValue: function() {
      return count
    }
  };
}


/*
 once function that
 returns a new function that only runs fn the first time it is called.
 Later calls return the first result.
*/

function once(fn) {
  var hasRun = false; // Tracks if fn has been called yet
  var savedResult;    // Stores the result from the first call

  return function() {
    if (!hasRun) {
      hasRun = true;
      // Call fn with whatever arguments were passed in
      savedResult = fn.apply(this, arguments);
    }
    return savedResult; // Always return the stored first result
  };
}



/*
Scope demo: write a function that shows a global var, 
a local var with the same name, and what happens when you forget var inside a 
function. Comment each line.
*/


// 1. global variable: Declared outside any function, so it is accessible everywhere.
var storeName = "Kigali Tech Shop"

//Test global variable
console.log("1. Start global:", storeName)

// Function to demonstrate a local variable with the same name.
function showLocalScope() {
  // 2. local varaible: Using 'var' inside a function creates a separate variable that exists ONLY inside this function.
  var storeName = "Musanze Local Branch"

  // Prints the local variable ("Musanze Local Branch") because local scope takes priority inside the function.
  console.log("Inside showLocalScope:", storeName)
}

// Function to demonstrate what happens when you FORGET 'var'
function forgetVarScope() {
  // 3. MISSING 'var': Without 'var', JavaScript does NOT create a local variable. Instead, it overwrites the global variable!
  storeName = "Hacked Global Store"

  // Prints "Hacked Global Store" (which is now the modified global variable).
  console.log("Inside forgetVarScope:", storeName)
}


// Prints "Kigali Tech Shop" again, proving the local 'var' did NOT change the global variable.
console.log("2. After local var:", storeName)

// Calls the function that forgot 'var'. Prints "Hacked Global Store".
forgetVarScope()

// Prints "Hacked Global Store", proving forgetting 'var' permanently overwrote the global variable!
console.log("3. After missing var:", storeName)


