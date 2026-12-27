const order = {
    orderId: 101,
    customer: {
        name: 'Aditi',
        city: 'Mumbai'
    },
    items: [
        {
            product: 'Laptop',
            price: 50000
        }
    ]
};
const shallowOrder = { ...order };
    shallowOrder.customer.city = 'Pune';
    shallowOrder.items[0].price = 60000;
    console.log('Original Order:', order);
    console.log('Shallow Copied Order:', shallowOrder);
    const deep = structuredClone(order);

deep.customer.city = 'Delhi';

console.log(order.customer.city);
console.log(deep.customer.city);