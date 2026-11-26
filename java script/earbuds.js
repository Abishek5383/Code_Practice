const order = {
  item: "Wireless Earbuds",
  quantity: 3,
  pricePerUnit: 49.99,
  isShipped: false
};
let orderSummary = `You ordered ${order.quantity} ${order.item}
Total cost: $${order.pricePerUnit*order.quantity}
status: processing order`;
console.log(orderSummary);