"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    document.cookie = "auth=; Max-Age=0; path=/";
    router.push("/login");
  };

  return (
    <nav>
      <Link href="/">Home</Link> |<Link href="/items">Items</Link> |
      <Link href="/add-item">Add Item</Link> |<Link href="/login">Login</Link> |
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
