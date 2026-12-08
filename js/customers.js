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

// Test data.
// console.log(describeCustomer( { id: "C001", name: "Aline Uwase", email: "aline@example.com", tier: "gold", address: { city: "Kigali", district: "Gasabo" } }))


/*
NormalizeEmail() function that 
that transpoform "  PATRICK@EXAMPLE.COM " → "patrick@example.com".

*/

function normalizeEmail(email){
    return email.trim().toLowerCase()
  }
  
// Test data.
// console.log(normalizeEmail("  PATRICK@EXAMPLE.COM " ))

/* maskEmail function that 
mask the real email with * after it will return maskEmail
*/

function maskEmail(email){

  const atIndex= email.indexOf("@")
  const domain=email.slice(atIndex);
  const firstLetter=email.slice(0,1)
  const username=email.slice(1,atIndex)
  const masked="*".repeat(username.length - 0);

  return  firstLetter + masked + domain;
}

console.log(maskEmail("aline@example.com"))