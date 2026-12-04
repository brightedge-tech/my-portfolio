# my-portfolio
my portfolio

## Contact form

The contact form sends enquiries through the same-origin `/api/contact` endpoint. Run the Node server from this directory; the static-only preview server does not process form submissions.

1. Copy `.env.example` to `.env`.
2. Set `RESEND_API_KEY` to a new Resend API key, and set `RESEND_FROM_EMAIL` to an address on a domain verified with Resend. The form sends to `RESEND_TO_EMAIL` (defaults to `ayeahderick@gmail.com`).
3. Start the site with Node.js 20.6 or later:

   ```sh
   node --env-file=.env server.js
   ```

4. Open <http://127.0.0.1:4174/mockup/>.

Keep `.env` private and configure these values as environment secrets when deploying. Do not put the Resend key in frontend code. The Node server must be hosted with the site for `/api/contact` to work.
