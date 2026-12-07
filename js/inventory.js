/* the difference between:
   changing methods (push, splice, sort, reverse) change the original array in place,
   so any variable pointing to that array sees the changes. 

   Non-changing methods (slice, concat, map, filter) leave the original array untouched
   and return a new array—which is safer when updating or sorting product lists without side effects
*/


// filter → products with stock > 0.
function getInStock(list) {
   const listCheck = Array.isArray(list) ? list : [];
   return listCheck.filter(function(product) {
    return product && product.stock > 0;
   })
}
// Example test 
//  console.log(getInStock(products));


// Products where 0 < stock <= threshold. If threshold is not given, use 5.
function getLowStock(list, threshold) {
   const listCheck = Array.isArray(list) ? list : [];
   let limit = threshold === undefined ? 5 : threshold
   return listCheck.filter(function(product) {
      return product && product.stock > 0 && product.stock <= limit
   })
}

// Returns the product or null. Use a loop or filter.
function findById(list, id) {
  const listCheck = Array.isArray(list) ? list : [];

  for (var i = 0; i < listCheck.length; i++) {
    let product = listCheck[i];
    if (product && product.id === id) {
      return product
    }
  }

  return null;
}

// map → array of names.
function getNames(list) {
   const listCheck = Array.isArray(list) ? list : [];
   return listCheck.map(function(product) {
      return product ? product.name : undefined;
   })
}

// reduce → sum of price * stock.
function totalInventoryValue(list) {
   const listCheck = Array.isArray(list) ? list : []
   return listCheck.reduce(function(sum, product) {
      if(!product) {
         return sum;
      }
      return sum + product.price * product.stock
   }, 0)
}

// forEach → build { accessories: [...], displays: [...], ... } by hand.
function groupByCategory(list) {
  const listCheck = Array.isArray(list) ? list : [];
  let grouped = {};

  listCheck.forEach(function (product) {
    if (!product) {
      return;
    }

    let category = product.category;

    if (!grouped[category]) {
      grouped[category] = []
    }

    grouped[category].push(product);
  });

  return grouped;
}

// Loops + indexOf → sorted array of unique tags across all products.
function allTags(list) {
  const listCheck = Array.isArray(list) ? list : [];
  let tags = [];

  for (var i = 0; i < listCheck.length; i++) {
    let product = listCheck[i];
    if (!product || !Array.isArray(product.tags)) {
      continue;
    }

    for (var j = 0; j < product.tags.length; j++) {
      let tag = product.tags[j];
      if (tags.indexOf(tag) === -1) {
        tags.push(tag);
      }
    }
  }

  return tags.sort();
}


// slice() + sort() → new sorted array without mutating the original.
function sortByPrice(list, direction) {
  const listCheck = Array.isArray(list) ? list : [];
  let order = direction === "desc" ? "desc" : "asc";

  return listCheck.slice().sort(function (a, b) {
    let priceA = a && typeof a.price === "number" ? a.price : 0;
    let priceB = b && typeof b.price === "number" ? b.price : 0;

    if (order === "desc") {
      return priceB - priceA
    }

    return priceA - priceB
  });
}


// Mix: ternary for simple value guards, if/else for multi-step matching
function search(list, query) {
  const listCheck = Array.isArray(list) ? list : [];
  let cleanQuery = typeof query === "string" ? query.trim().toLowerCase() : "";

  if (cleanQuery === "") {
    return [];
  }

  return listCheck.filter(function (product) {
    if (!product) {
      return false;
    }

    let nameText = typeof product.name === "string" ? product.name.toLowerCase() : "";
    let nameMatch = nameText.indexOf(cleanQuery) !== -1;

    let tagMatch = false;
    if (Array.isArray(product.tags)) {
      for (var i = 0; i < product.tags.length; i++) {
        let tag = product.tags[i];
        if (typeof tag === "string" && tag.toLowerCase().indexOf(cleanQuery) !== -1) {
          tagMatch = true;
          break
        }
      }
    }

    return nameMatch || tagMatch;
  });
}


// Uses .some() → returns true if at least one product matches category
function hasCategory(list, category) {
  const listCheck = Array.isArray(list) ? list : [];

  if (typeof category !== "string" || category === "") {
    return false
  }

  return listCheck.some(function (product) {
    return product && product.category === category;
  })
}


// Uses .every() → returns true only if every product has price <= maxPrice
function allAffordable(list, maxPrice) {
  const listCheck = Array.isArray(list) ? list : [];

  if (typeof maxPrice !== "number" || Number.isNaN(maxPrice)) {
    return false;
  }

  return listCheck.every(function (product) {
    return product 
            && typeof product.price === "number" 
            && product.price <= maxPrice;
  });
}

// cheapest(list) Using a loop.
function cheapest(list) {
   const listCheck = Array.isArray(list) ? list : [];
   let best = null

   for(let i = 0; i < listCheck.length; i++) {
      let product = listCheck[i]

      if(!product || typeof product.price !== "number"){
         continue
      }

      if(best === null || product.price < best.price){
         best = product
      }
   }
   return best;
}

// mostExpensive(list) Using a loop.
function mostExpensive(list) {
   const listCheck = Array.isArray(list) ? list : [];
   let best = null

   for(let i = 0; i < listCheck.length; i++) {
      let product = listCheck[i]

      if(!product || typeof product.price !== "number") {
         continue
      }

      if(best === null || product.price > best.price) {
         best = product
      }
   }
   return best
}


// Returns a new array with matching product's stock increased; original untouched
function restock(list, id, qty) {
  const listCheck = Array.isArray(list) ? list : [];
  let addAmount = typeof qty === "number" && !Number.isNaN(qty) ? qty : 0;

  return listCheck.map(function (product) {
    if (!product || product.id !== id) {
      return product;
    }

    let currentStock = typeof product.stock === "number" ? product.stock : 0;
    let updated = {};

    for (var key in product) {
      if (Object.prototype.hasOwnProperty.call(product, key)) {
        updated[key] = product[key];
      }
    }

    updated.stock = currentStock + addAmount
    return updated;
  });
}


// Finds index via loop, makes a copy first, then removes with splice
function removeProduct(list, id) {
  const listCheck = Array.isArray(list) ? list : [];
  let copy = listCheck.slice()
  let foundIndex = -1;

  for (var i = 0; i < copy.length; i++) {
    if (copy[i] && copy[i].id === id) {
      foundIndex = i;
      break
    }
  }

  if (foundIndex !== -1) {
    copy.splice(foundIndex, 1)
  }

  return copy;
}

// Returns a new array with product appended using concat (does not mutate list)
function addProduct(list, product) {
  const listCheck = Array.isArray(list) ? list : [];
  if (!product) {
    return listCheck.slice()
  }
  return listCheck.concat([product])
}


// Bubble sort on a copy using nested loops (no .sort())
function bubbleSortByStock(list) {
  const listCheck = Array.isArray(list) ? list : [];
  let arr = listCheck.slice()

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      let stockA = arr[j] && typeof arr[j].stock === "number" ? arr[j].stock : 0;
      let stockB = arr[j + 1] && typeof arr[j + 1].stock === "number" ? arr[j + 1].stock : 0;

      if (stockA > stockB) {
        let temp = arr[j]
        arr[j] = arr[j + 1];
        arr[j + 1] = temp
      }
    }
  }

  return arr;
}

// testing samples
// console.log("In stock:", getInStock(products));
// console.log("Low stock (<=5):", getLowStock(products));
// console.log("Find P003:", findById(products, "P003"));
// console.log("Names:", getNames(products));
// console.log("Total value:", totalInventoryValue(products));
// console.log("By category:", groupByCategory(products));
// console.log("All tags:", allTags(products));
// console.log("Search 'usb':", search(products, "usb"));
// console.log("Cheapest:", cheapest(products));
// console.log("Most expensive:", mostExpensive(products));