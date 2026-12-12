// Quick Bites Express - order.js
// Chapter 10: external JavaScript file, variables, arrays, functions, events,
// if statements, switch, loops, conditional operator and form validation.

// Array that holds the size names (Chapter 10: arrays)
var sizeNames = ["Small", "Medium", "Large"];

// Figure out the total price of the order and show it in the Total box
function calcTotal() {
  var f = document.orderForm;
  var itemPrice = parseFloat(f.mainItem.value);
  var qty = parseInt(f.qty.value);
  var sizeUp = 0;
  var extras = 0;
  var i;

  // Check for a bad quantity
  if (isNaN(qty) || qty < 1) {
    qty = 0;
  }

  // Find the chosen size with a loop (Chapter 10: loops)
  for (i = 0; i < f.size.length; i++) {
    if (f.size[i].checked) {
      // Chapter 10: switch statement
      switch (i) {
        case 1:
          sizeUp = 1.00;
          break;
        case 2:
          sizeUp = 2.00;
          break;
        default:
          sizeUp = 0;
      }
    }
  }

  // Add up the checked extras
  for (i = 0; i < f.extra.length; i++) {
    if (f.extra[i].checked) {
      extras = extras + parseFloat(f.extra[i].value);
    }
  }

  var subtotal = (itemPrice + sizeUp) * qty + extras;

  // Chapter 10: conditional operator (free delivery over $15)
  var delivery = (subtotal > 15 || subtotal == 0) ? 0 : 2.99;

  var total = subtotal + delivery;
  f.total.value = "$" + total.toFixed(2);
}

// Make sure the form is filled out before "sending" the order
function checkOrder() {
  var f = document.orderForm;
  var qty = parseInt(f.qty.value);
  var sizeText = "Small";
  var i;

  if (f.customerName.value == "") {
    alert("Please enter your name.");
    f.customerName.focus();
    return false;
  }
  if (f.phone.value == "") {
    alert("Please enter your phone number.");
    f.phone.focus();
    return false;
  }
  if (f.address.value == "") {
    alert("Please enter your delivery address.");
    f.address.focus();
    return false;
  }
  if (f.mainItem.selectedIndex == 0) {
    alert("Please choose a main item.");
    f.mainItem.focus();
    return false;
  }
  if (isNaN(qty) || qty < 1 || qty > 20) {
    alert("Quantity must be a number from 1 to 20.");
    f.qty.focus();
    return false;
  }

  for (i = 0; i < f.size.length; i++) {
    if (f.size[i].checked) {
      sizeText = sizeNames[i];
    }
  }

  calcTotal();
  alert("Thank you, " + f.customerName.value + "!\n" +
        "Order: " + qty + " x " + sizeText + " " +
        f.mainItem.options[f.mainItem.selectedIndex].text + "\n" +
        "Total: " + f.total.value + "\n" +
        "This is a class project, so no real order was sent.");

  // Return false so the page stays here (there is no web server to receive it)
  return false;
}
