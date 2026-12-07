// Returns true only when customerId, non-empty items, and valid item productId + positive integer qty are present

function isValidOrderInput(input) {
  if (!input || typeof input !== "object") {
    return false;
  }

  if (typeof input.customerId !== "string" || input.customerId.trim() === "") {
    return false;
  }

  if (!Array.isArray(input.items) || input.items.length === 0) {
    return false;
  }

  for (let i = 0; i < input.items.length; i++) {
    const item = input.items[i];

    if (!item.productId || typeof item.productId !== "string") {
      return false;
    }

    if (typeof item.qty !== "number" || !Number.isInteger(item.qty) || item.qty <= 0) {
      return false;
    }
  }

  return true;
}


// Returns { subtotal: ..., discount: ..., total: ... } using getDiscountRate. Round with Math.round.
function calculateOrderTotal(order, products) {
  let total = 0;

  if (!order || !Array.isArray(order.items)) {
    return total;
  }

  if (!Array.isArray(products)) {
    return total;
  }

  for (let i = 0; i < order.items.length; i++) {
    const item = order.items[i];

    for (let j = 0; j < products.length; j++) {
      if (products[j] && products[j].id === item.productId) {
        total += products[j].price * item.qty;
        break;
      }
    }
  }

  return total;
}

// counting { pending: 1, shipped: 1, delivered: 2, cancelled: 1 }.
function countByStatus(ordersList) {
  const counts = {}

  if (!Array.isArray(ordersList)) {
    return counts
  }

  for (let i = 0; i < ordersList.length; i++) {
    const order = ordersList[i];

    if (!order || typeof order.status !== "string" || order.status === "") {
      continue;
    }

    const status = order.status;

    if (counts[status]) {
      counts[status] += 1;
    } else {
      counts[status] = 1;
    }
  }

  return counts
}

// ordersForCustomer checks that the list is an array and customerId isn't blank, then uses .filter() to return a new array of only the orders that match that customerId."
function ordersForCustomer(orderList, customerId){
    if(!Array.isArray(orderList)) {
        return []
    }

    if(typeof customerId !== "string" || customerId.trim() === "") {
        return []
    }

    return orderList.filter(function(order) {
        return order && order.customerId === customerId;
    })
}

// Adds up a customer's total spending across "delivered" orders only,
// using .filter() + .reduce() without changing the original orders list.
function totalSpentByCustomer(orderList, list, customerList, customerId) {
  if (!Array.isArray(orderList) || typeof customerId !== "string") {
    return 0;
  }

  return orderList
    .filter(function (order) {
      return order && order.customerId === customerId && order.status === "delivered";
    })
    .reduce(function (sum, order) {
      var result = calculateOrderTotal(order, list, customerList);
      var amount = typeof result === "number" ? result : (result && result.total) || 0;
      return sum + amount;
    }, 0);
}

// Returns the customer object who spent the most on "delivered" orders,
// or null if there are no valid orders.
function bestCustomer(orderList, list, customerList) {
  if(!Array.isArray(orderList) || orderList.length === 0) {
    return null
  }

  let bestCustomerId = null
  let highestTotal = -1;

  for(let i = 0; i < orderList.length; i++) {
    const order = orderList[i]
    
    if(!order || typeof order.customerId !== "string") {
      continue;
    }

    const spent = totalSpentByCustomer(orderList, list, customerList, order.customerId);

    if(spent > highestTotal) {
      highestTotal = spent
      bestCustomerId = order.customerId
    }
  }

  if(!bestCustomerId || !Array.isArray(customerList)){
   return null 
  }

  for (let j = 0; j < customerList.length; j++) {
    if (customerList[j] && customerList[j].id === bestCustomerId) {
      return customerList[j];
    }
  }

  return null;
}



/*    testing samples   */
// console.log(isValidOrderInput(orders[0])); true
// console.log(calculateOrderTotal(orders[0], products, customers));
// console.log(countByStatus(orders));
// console.log(ordersForCustomer(orders, "C001"));
// console.log("C001 (Aline Uwase) delivered spent:", totalSpentByCustomer(orders, products, customers, "C001"));
// console.log("Best customer:", bestCustomer(orders, products, customers));