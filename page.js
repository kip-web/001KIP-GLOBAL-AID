
import Link from 'next/link';
export default function Home() {
  return (
    <main style={padding:24, maxWidth:1000, margin:'0 auto'}>
      <header style={display:'flex', justifyContent:'space-between', alignItems:'center'}>
        <div>
          <h1>001KIP Global Aid</h1>
          <div style={color:'#666'}>Rooted in faith — serving the world.</div>
        </div>
        <nav>
          <Link href="/donate"><a style={marginRight:12}>Donate</a></Link>
          <Link href="/admin"><a>Admin</a></Link>
        </nav>
      </header>

      <section style={marginTop:24}>
        <h2>Mission</h2>
        <p>We deliver urgent relief and sustainable projects worldwide. God first — impact always.</p>
      </section>

      <section style={marginTop:24}>
        <h2>Quick Donate Options (visible for donors)</h2>
        <ul>
          <li>Binance ID: <strong>1089337632</strong></li>
          <li>M-Pesa: <strong>0117 381687</strong></li>
          <li>Pochi la Biashara (M-Pesa Business): <strong>074 507 3210</strong></li>
          <li>Airtel Money: <strong>0789305546</strong></li>
          <li>PayPal: <strong>brickykiprono@gmail.com</strong></li>
        </ul>
        <p>Use the Donate page to give by card (Stripe) or M-Pesa STK push.</p>
      </section>

      <section style={marginTop:24}>
        <h3>Next steps</h3>
        <ol>
          <li>Run <code>npm install</code></li>
          <li>Set environment variables in Vercel and Supabase</li>
          <li>Run SQL migrations in Supabase</li>
        </ol>
      </section>
    </main>
  );
}
