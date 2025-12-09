
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase.server';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-15' });
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(req){
  const payload = await req.text();
  const sig = req.headers.get('stripe-signature') || '';
  try{
    const event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
    if(event.type === 'payment_intent.succeeded'){
      const pi = event.data.object;
      const donationId = pi.metadata?.donation_id;
      if(donationId){
        await supabaseAdmin.from('donations').update({ status:'succeeded', provider_charge_id: pi.id, meta: pi }).eq('id', donationId);
        await supabaseAdmin.from('transactions').insert([{ donation_id: donationId, type:'donation', amount:(pi.amount||0)/100, currency:(pi.currency||'kes').toUpperCase() }]);
      }
    }
    return new Response(JSON.stringify({ received:true }), { status:200 });
  }catch(err){
    console.error('webhook error', err);
    return new Response(JSON.stringify({ error: err.message }), { status:400 });
  }
}
