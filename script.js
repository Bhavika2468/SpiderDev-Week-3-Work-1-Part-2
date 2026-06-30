let count = 0;
let products = [];

// CREATE INPUTS
function createInputs() {
  count = Number(document.getElementById("customerCount").value);

  let box = document.getElementById("productBox");
  box.innerHTML = "";

  for (let i = 0; i < count; i++) {
    box.innerHTML += `
      <div class="glass">
        <h3>Product ${i + 1}</h3>
        <input id="name${i}" placeholder="Product Name">
        <input id="qty${i}" type="number" placeholder="Quantity">
        <input id="price${i}" type="number" placeholder="Price">
      </div>
    `;
  }
}

// GENERATE BILL
function generateBill() {

  products = [];
  let subtotal = 0;
  let maxProduct = { name: "", price: 0 };

  for (let i = 0; i < count; i++) {

    let name = document.getElementById(`name${i}`).value;
    let qty = Number(document.getElementById(`qty${i}`).value);
    let price = Number(document.getElementById(`price${i}`).value);

    let total = qty * price;
    subtotal += total;

    products.push({ name, qty, price, total });

    if (price > maxProduct.price) {
      maxProduct = { name, price };
    }
  }

  // DISCOUNT
  let discount = 0;

  if (subtotal > 10000) discount = 0.20;
  else if (subtotal > 5000) discount = 0.15;
  else if (subtotal > 3000) discount = 0.10;
  else if (subtotal > 1000) discount = 0.05;

  let discountAmt = subtotal * discount;
  let afterDiscount = subtotal - discountAmt;

  // GST
  let gst = afterDiscount * 0.18;
  let finalBill = afterDiscount + gst;

  // SWITCH PAYMENT
  let payment = prompt("Enter Payment Method: Cash / UPI / Card");

  let msg = "";

  switch (payment) {
    case "Cash":
      msg = "Paid via Cash 💵";
      break;
    case "UPI":
      msg = "Paid via UPI 📱";
      break;
    case "Card":
      msg = "Paid via Card 💳";
      break;
    default:
      msg = "Invalid Payment Method";
  }

  // OUTPUT
  let output = document.getElementById("output");

  let list = `
    <div class="row" style="font-weight:bold; background: rgba(124,58,237,0.2);">
      <span>Product</span>
      <span>Qty</span>
      <span>Price</span>
      <span>Total</span>
    </div>
  `;

  for (let i = 0; i < products.length; i++) {
    list += `
      <div class="row">
        <span>${products[i].name}</span>
        <span>${products[i].qty}</span>
        <span>₹${products[i].price}</span>
        <span>₹${products[i].total}</span>
      </div>
    `;
  }

  output.innerHTML = `
    <div class="bill glass">

      <h2>🧾 FINAL BILL</h2>

      ${list}

      <hr>

      <p>Subtotal: ₹${subtotal}</p>
      <p>Discount: ₹${discountAmt}</p>
      <p>GST: ₹${gst}</p>

      <h3>Final Amount: ₹${finalBill}</h3>

      <p><b>⭐ Most Expensive:</b> ${maxProduct.name} (₹${maxProduct.price})</p>

      <h3>${msg}</h3>

    </div>
  `;
}