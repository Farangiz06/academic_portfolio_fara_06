
export default function LoginPage() {
  return (
    <section style={{maxWidth:420}}>
      <h2>Admin</h2>
      <form action="/api/login" method="post" style={{display:'grid', gap:10}}>
        <input type="email" name="email" placeholder="Email" required />
        <input type="password" name="password" placeholder="Parol" required />
        <button className="btn gold" type="submit">Kirish</button>
      </form>
    </section>
  );
}
