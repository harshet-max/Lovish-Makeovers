# Private customer review inbox — setup

This branch adds a private owner dashboard at `/admin.html`, public pending-review submissions, and automatic display of approved reviews. It uses Supabase (free tier may be sufficient for a small salon; check current limits before choosing a plan).

## 1. Create the private database project
1. The salon owner should create a Supabase account and a new project at https://supabase.com/dashboard.
2. Keep the project password private. Do not put it in this GitHub repository.
3. In Project Settings → API, copy the Project URL and the publishable/anon key. These are intended for browser use; never use a service-role/secret key in website files.

## 2. Create the owner login
1. In Supabase → Authentication → Users, add the owner's email as a user and set a strong password.
2. Confirm the account if email confirmation is enabled.
3. Copy the user's UUID from the Users page.

## 3. Create the review table and security rules
1. Open SQL Editor in Supabase.
2. Open `supabase/schema.sql` in this repository.
3. Replace `OWNER_AUTH_USER_UUID` with the owner's actual Auth user UUID (keep the single quotes).
4. Run the SQL. This enables row-level security: the public can submit pending reviews and read approved reviews; only the owner UUID can read all submissions and moderate them.

## 4. Configure the website
Replace the two placeholder values near the top of both `reviews.js` and `admin.js`:
- `YOUR_SUPABASE_PROJECT_URL`
- `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY`

Use the same Project URL and publishable/anon key in both files. These values are public client configuration. Never paste a service-role key, database password, or owner's password into GitHub.

## 5. Owner workflow
- Open `https://harshet-max.github.io/Lovish-Makeovers/admin.html`.
- Sign in using the owner's Supabase email and password.
- Approve or reject each submission. Approved reviews appear on the public Reviews section automatically.
- Mark a visit verified only after the salon confirms that the customer received the service.

## Before launch
- Test a sample submission and approval using the actual owner account.
- Turn on email confirmation / password recovery settings suitable for the owner's account.
- Keep the admin URL private, but remember that the URL itself is not security: authentication and database policies enforce access.
- GitHub Pages is static hosting; the private dashboard and database are provided by Supabase.
- The owner must control the Supabase project and credentials. Do not use a developer's personal account for the salon's permanent production data.
