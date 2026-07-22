const items = [
  { itemName: "Laptop", price: 65000 },
  { itemName: "Keyboard", price: 2500 },
  { itemName: "Monitor", price: 14500 },
  { itemName: "Mouse", price: 1800 },
  { itemName: "Headset", price: 3200 }
];

function Cart({ itemName, price }) {
  return (
    <div>
      <h3>{itemName}</h3>
      <p>Price: Rs. {price}</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      {items.map((item) => (
        <Cart key={item.itemName} itemName={item.itemName} price={item.price} />
      ))}
    </div>
  );
}
