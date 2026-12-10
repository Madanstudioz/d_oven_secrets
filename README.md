# D Oven Secret website

A responsive bakery portfolio + product catalogue + cart + printable order bill + WhatsApp checkout.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`
3. Run `npm run dev`
4. Open the local URL shown in the terminal.

## Before publishing
- Open `src/data/products.js` and replace each `price: 0` with the client's confirmed INR price.
- Confirm WhatsApp number in `src/main.jsx` (`919123590806` is currently configured).
- Check product names, pack sizes, delivery fees and custom-order rules with the bakery owner.

## Deploy
Push this folder to a GitHub repository, then import that repository in Vercel.
Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Billing note
The generated bill is a customer order summary / pro-forma estimate, not a GST tax invoice or proof of payment. This version sends the order details to WhatsApp; it does not collect online payments or store orders in a server database.
