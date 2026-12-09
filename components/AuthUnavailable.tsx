import Link from "next/link";

export default function AuthUnavailable() {
  return (
    <div className="notice" role="status">
      <p>Customer accounts are opening soon. You can still shop and check out as a guest right now.</p>
      <Link className="btn secondary" href="/shop">Continue shopping</Link>
    </div>
  );
}
