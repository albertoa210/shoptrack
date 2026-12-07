// Part 5: Objects & Strings
/*

describeCustomer function that 
describe customer value when he is missing location return to unknown.
*/

function describeCustomer(customer) {

  let location = "Unknown";

    if (customer.address.city && customer.address.city) {
      location = `${customer.address.city}, ${customer.address.district}`;
    } else if (customer.address.city) {
      location = customer.address.city;
    } else if (customer.address.district) {
      location = customer.address.district;
    }

  return `${customer.name} (${customer.tier}) - ${location}`;
}