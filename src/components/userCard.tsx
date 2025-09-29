type User = { id: number; name: string; email: string };

export default async function UserCard() {
  const res = await fetch("https://example.com/api/user", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to load user");
  const user = (await res.json()) as User;

  return (
    <div aria-label="user-card" className="border p-4 rounded">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
