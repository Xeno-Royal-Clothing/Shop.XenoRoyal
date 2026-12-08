# XENO ROYAL — Next.js + Supabase

Premium fashion storefront starter for XENO ROYAL. Currency: BDT. WhatsApp: +8801703498975.

## Important project status

This repository is a production-oriented foundation, **not a finished, audited commerce deployment**. It includes the storefront shell, Supabase integration, authentication screens, product listing/detail pages, admin read views, schema/RLS baseline and demo seed data. Checkout/order creation, gateway APIs, courier APIs, customer-facing tracking, reviews/wishlist UI, coupons, analytics, admin write forms, image uploads and automated notifications still require implementation and testing before accepting real orders or payments.

Do not enable live payment methods based only on their appearance in the UI. COD can be enabled after the order workflow is completed and tested. bKash/Nagad/Rocket require merchant onboarding and server-side integration with provider documentation and credentials.

## 1. Requirements

- Node.js 20.9+
- npm
- GitHub account
- Supabase project
- Domain registrar account for `xenoclothing.shop`

## 2. Run locally

```bash
npm install
cp .env.example .env.local
```

Fill `.env.local` with your Supabase project URL and anon key. Never expose `SUPABASE_SERVICE_ROLE_KEY` in a `NEXT_PUBLIC_` variable or client-side code.

In Supabase SQL Editor, run `supabase/schema.sql`. Then start:

```bash
npm run dev
```

Open http://localhost:3000.

## 3. Create the first admin safely

1. Sign up using the intended administrator email: `mustakimmianm367@gmail.com`.
2. Confirm the email.
3. In Supabase SQL Editor, verify the matching auth user:
   ```sql
   select id, email from auth.users where email = 'mustakimmianm367@gmail.com';
   ```
4. Promote only that verified user:
   ```sql
   update public.profiles p
   set role = 'admin'
   from auth.users u
   where p.id = u.id
     and lower(u.email) = lower('mustakimmianm367@gmail.com');
   ```
5. Sign out and sign in again. Admin pages check the role, and database RLS policies enforce access independently.

Do not create an admin account with a public signup link and do not share credentials.

## 4. Delivery configuration

The database starts with these configurable ranges:
- Faridpur: minimum ৳0, maximum ৳70
- Rest of Bangladesh: minimum ৳70, maximum ৳150
- Free delivery: disabled by default, optional minimum-order threshold

The current scaffold does not yet calculate or persist a delivery quote. Before launch, implement a server-side quote function and an admin settings form. Never trust delivery fee values submitted by a browser.

## 5. Payments

Current database payment methods: COD, bKash, Nagad, Rocket. Online methods are placeholders until the merchant account is approved and the provider's current API flow is implemented.

For every online payment:
- create the order/payment intent on the server;
- redirect or invoke the official gateway flow;
- verify callback/webhook signatures server-side;
- verify amount, currency and order reference;
- make webhook handling idempotent;
- only mark paid after verification.

Never store card data or gateway secrets in the browser.

## 6. Storage for product and review photos

Create private/public Supabase Storage buckets according to your privacy needs. Product images can be public; customer review images should be validated and moderated. Add upload policies before exposing upload UI.

## 7. GitHub upload

Create an empty GitHub repository named `xeno-royal`. From this folder:

```bash
git init
git add .
git commit -m "Initial XENO ROYAL storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/xeno-royal.git
git push -u origin main
```

Do not commit `.env.local`.

## 8. Deploy

Deploy the repository to Vercel or another Next.js-compatible host:
1. Import the GitHub repository.
2. Add the environment variables from `.env.example` in the hosting dashboard.
3. Deploy and test preview URLs.
4. Add `xenoclothing.shop` in the hosting project settings.
5. Apply the DNS records shown by the host at your domain registrar.
6. Configure Supabase Auth site URL and allowed redirect URLs to the final HTTPS domain.
7. Test account signup, login, admin access and RLS policies.

Domain availability and registration are not included.

## 9. Pre-launch checklist

- [ ] Replace demo catalogue and sample photos.
- [ ] Confirm size/colour variants and stock.
- [ ] Complete server-side cart and checkout.
- [ ] Implement atomic stock reservation/decrement and cancellation restock.
- [ ] Implement order number generation and customer notifications.
- [ ] Implement server-side delivery quote using admin settings.
- [ ] Complete COD workflow.
- [ ] Complete and test approved bKash/Nagad/Rocket gateway integrations.
- [ ] Implement coupon validation and usage limits server-side.
- [ ] Implement verified-purchase review workflow and moderation.
- [ ] Implement wishlist UI and ownership policies.
- [ ] Implement order tracking with private, unguessable lookup or authenticated account.
- [ ] Implement admin create/update forms and audit logging.
- [ ] Configure storage policies, backups, rate limiting and monitoring.
- [ ] Run security review, accessibility tests and end-to-end checkout tests.

## Business configuration

- Brand: XENO ROYAL
- Domain target: xenoclothing.shop
- Business email: contact.stellararc@gmail.com
- WhatsApp: +8801703498975
- Admin email: mustakimmianm367@gmail.com
- Currency: BDT
