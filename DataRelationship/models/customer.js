const mongoose = require('mongoose');
const {Schema} = mongoose;

main()
    .then(() => console.log("Connection successful!"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const OrderSchema = new mongoose.Schema({
    item: String,
    price: Number,
});

const CustomerSchema = new Schema({
    name: String,
    orders: [{
        type: Schema.Types.ObjectId, // This is the reference to the Order model
        ref: 'Order'
    }]
})

const Order = mongoose.model('Order', OrderSchema);
const Customer = mongoose.model('Customer', CustomerSchema);

const addCustomer = async () => {
    let customer = new Customer({
        name: 'John Doe',
    });

    let order1 = await Order.findOne({ item: 'Chips' });
    let order2 = await Order.findOne({ item: 'Chocolates' });

    customer.orders.push(order1);
    customer.orders.push(order2);

    let res = await customer.save();
    console.log(res);
};
addCustomer();

// using populate to fetch the orders for a customer
const findCustomer = async () => {
    let res = await Customer.findOne({}).populate('orders');
    console.log(res);
};
findCustomer();

// const addOrders = async () => {
//     let res = await Order.insertMany([
//         { item: 'Samosa', price: 1200 },
//         { item: 'Chips', price: 800 },
//         { item: 'Chocolates', price: 400 },
//     ]);
//     console.log(res);
// }   

// addOrders();