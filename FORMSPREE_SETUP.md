# Connecting Contact Enquiries to Email (Formspree Setup)

The Nirbhay Masti Events Contact Enquiry Form uses **Formspree** to deliver visitor enquiries directly to **works.nirbhay@gmail.com** without exposing private credentials in frontend code.

> **Important:** Email delivery is not active until you create your Formspree form, set `VITE_FORMSPREE_ENDPOINT`, and test a submission.

## Step 1: Create a Formspree Form

1. Go to [https://formspree.io](https://formspree.io) and sign up or log in.
2. Create a new form (for example: **Nirbhay Masti Events — Event Enquiries**).
3. Set the form's target delivery email address to **`works.nirbhay@gmail.com`**.
4. Verify **`works.nirbhay@gmail.com`** using the confirmation email Formspree sends to your inbox.

## Step 2: Copy Your Form Endpoint

1. Open your newly created form's **Integration** tab in Formspree.
2. Copy the generated endpoint URL. It looks like:

```text
https://formspree.io/f/your_form_id
```

## Step 3: Configure `VITE_FORMSPREE_ENDPOINT`

- **In local development:** Create or open `.env` in the project root (based on `.env.example`) and paste your endpoint:

```env
VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/your_form_id"
```

- **In AI Studio / hosting deployment (Vercel, Netlify, Cloud Run, etc.):** Add an environment variable named `VITE_FORMSPREE_ENDPOINT` with your Formspree endpoint URL, then rebuild/redeploy the app.

## Step 4: Test Email Delivery

1. Reload the website and scroll to **Contact & Event Enquiry**.
2. Fill in Name, Phone Number, Event Type, Event Date, Event Location, optional mascot/service selection, and Message.
3. Click **Send Enquiry**.
4. Confirm you see **"Enquiry sent successfully"** on the website and receive the enquiry email at **`works.nirbhay@gmail.com`**.
