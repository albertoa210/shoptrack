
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


/*  Uses nested loops (no array methods)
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


// PART3 ---- Functions and Scope
// Format Price Function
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


// formatDate(dateString)
function formatDate(dateString) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${dateString.split("-")[2]} ${months[Number(dateString.split("-")[1]) - 1]} ${dateString.split("-")[0]}`;
}



// slugify(text)
function slugify(text) {
  return text.trim().toLowerCase().split(" ").join("-")
}


// sumAll()
function sumAll() {
  let total = 0

  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i]
  }

  return total
}

// Higher-order functions and callbacks.
function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn(i);
  }
}
