
'use client';
import React, {useState} from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

function CheckoutForm(){
  const stripe = useStripe();
  const elements = useElements();
  const [amount, setAmount] = useState('1000');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e){
    e.preventDefault();
    if(!stripe || !elements) return;
    setLoading(true);
    try{
      const res = await fetch('/api/payments/stripe/create-payment-intent', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ amount, donor_name: email, donor_email: email })
      });
      const data = await res.json();
      if(data.error) throw new Error(data.error);
      const { client_secret } = data;
      const card = elements.getElement(CardElement);
      const result = await stripe.confirmCardPayment(client_secret, {
        payment_method: { card, billing_details: { email } }
      });
      if(result.error) {
        setMessage(result.error.message);
      } else if(result.paymentIntent && result.paymentIntent.status === 'succeeded'){
        setMessage('Donation successful — thank you!');
      }
    }catch(err){
      setMessage(err.message || 'Payment error');
    }finally{ setLoading(false); }
  }

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:480, marginTop:12}}>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}} />
      <input placeholder="amount (e.g., 1000)" value={amount} onChange={e=>setAmount(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}} />
      <div style={{padding:12,border:'1px solid #ddd', borderRadius:6}}>
        <CardElement options={{hidePostalCode:true}} />
      </div>
      <button type="submit" disabled={!stripe || loading} style={{marginTop:12, padding:'10px 16px', background:'#f97316', color:'#fff', border:'none', borderRadius:6}}>
        {loading ? 'Processing…' : 'Donate'}
      </button>
      {message && <div style={{marginTop:12}}>{message}</div>}
    </form>
  );
}

export default function StripePaymentForm(){
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
