// an array of products being sold

const products = [
  {name: 'Cherry', price: 10.00, quantity: 0, productId: 1, image: './images/cherry.jpg'},
  {name: 'Orange', price: 20.00, quantity: 0, productId: 2, image: './images/orange.jpg'},
  {name: 'Strawberry', price: 30.00, quantity: 0, productId: 3, image: './images/strawberry.jpg'}];

// initial amount in cart

let totalPaid = 0;

const cart = [];

// helper function to get productId

function getProductById(productList, productId) {
  return productList.find((element) => element.productId === productId);
}

// function to add products to cart

function addProductToCart(productId) {
  const product = getProductById(products, productId);
    if (product) {
      product.quantity++;
      const cartItems = cart.find((element) => element.productId === productId);
      if (!cartItems) {
        cart.push(product);
      }
    }
  };

// increase the quantity of the product in the cart

function increaseQuantity(productId) {
      const product = getProductById(products, productId);
      if (product) {
        product.quantity++;
      }
};

// decrease the quantity of the product in the cart

function decreaseQuantity(productId) {
  const product = getProductById(products, productId);
  if (product) {
    product.quantity--;
    if (product.quantity === 0) {
      product.quantity = 0;
      removeProductFromCart(productId);
    }
  }
  
};

// completely remove the product from the cart if no longer needed

function removeProductFromCart(productId) {
  const product = products.findIndex((element) => element.productId === productId);
  if (product === -1) return;

  products[product].quantity = 0;

  const cartItems = cart.findIndex((element) => element.productId === productId);
  if (cartItems !== -1) {
    cart.splice(cartItems, 1);
  }
};

// displays the total amount owed

function cartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }
  return total;
};

// empties the cart

function emptyCart() {
  for (let i = 0; i < cart.length; i++) {
    cart[i].quantity = 0;
  }
  cart.length = 0;
};

// function to enter payment with returns of balance remaining or money owed

function pay(amount) {
  totalPaid += amount;
  const remainingBalance = totalPaid - cartTotal();

  if (remainingBalance >= 0) {
    totalPaid = 0;
    emptyCart();
  }

  return remainingBalance;
};




module.exports = {
   products,
   cart,
   addProductToCart,
   increaseQuantity,
   decreaseQuantity,
   removeProductFromCart,
   cartTotal,
   pay, 
   emptyCart,
}
