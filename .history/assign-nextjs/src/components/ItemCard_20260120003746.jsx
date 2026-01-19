import Link from "next/link";

export default function ItemCard({ item }) {
  return (
    <div>
      <img src={item.image} width="150" />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>${item.price}</p>
      <Link href={`/items/${item.id}`}>View</Link>
    </div>
  );
}
