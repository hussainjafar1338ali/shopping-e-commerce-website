# Muskan & Raj Fashion Clothes Center — Full Stack Website

Premium fashion e-commerce site with a customer storefront + admin dashboard.

**Stack:** React + Vite + Tailwind (frontend) · Node.js + Express + MongoDB + JWT + Cloudinary (backend)

---

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — from MongoDB Atlas (create a free cluster at mongodb.com/atlas, get the connection string)
- `JWT_SECRET` — any long random string
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from cloudinary.com dashboard (free tier is fine)
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — the login you'll use for the admin dashboard

Create your admin account (run once):
```bash
node scripts/seedAdmin.js
```

Start the server:
```bash
npm run dev
```
Backend runs on http://localhost:5000

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Site runs on http://localhost:5173. Admin dashboard is at `/admin/login`.

## 3. Deployment

- **MongoDB Atlas**: create a free cluster, add a database user, whitelist `0.0.0.0/0` (or Render's IPs), copy the connection string into `MONGO_URI`.
- **Cloudinary**: sign up free, copy cloud name/API key/secret into backend `.env`.
- **Razorpay** (for online payments): sign up at dashboard.razorpay.com, complete KYC (needed before you can accept real payments — test mode works immediately), go to Settings → API Keys, copy `Key ID` and `Key Secret` into backend `.env` (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) and the `Key ID` into frontend `.env` (`VITE_RAZORPAY_KEY_ID`).
- **Backend → Render**: push `backend/` to GitHub, create a new Web Service on render.com pointing to that repo, set the same environment variables from `.env` in Render's dashboard, build command `npm install`, start command `npm start`.
- **Frontend → Vercel**: push `frontend/` to GitHub, import into vercel.com, set `VITE_API_URL` to your live Render backend URL (e.g. `https://your-app.onrender.com/api`), deploy.

## 4. Daily use (no coding needed)

- Go to `yourdomain.com/admin/login`, log in with the admin email/password you set.
- Add products: upload photos from phone/laptop/camera/drag-drop, set price, discount, sizes, colors, stock, badges (New Arrival/Trending/Best Seller/Sale).
- Track orders and update their status as you pack and ship them.
- Watch the Inventory tab for low-stock and out-of-stock alerts.
- Add homepage banners for sales/festivals from the Banners tab.

## Notes

- Product images are automatically compressed by Cloudinary (`quality:auto`, `format:auto`) — no manual resizing needed.
- Every product has a WhatsApp "Order" button that opens a chat to +91 77529 59496 with the product pre-filled.
- Checkout offers three options: WhatsApp order, online payment via Razorpay (cards/UPI/netbanking — opens Razorpay's secure popup), and Cash on Delivery. Paid orders are automatically marked `paid` and saved to the database, visible in the admin Orders tab.
- Razorpay starts in **test mode** by default — use test card `4111 1111 1111 1111`, any future expiry, any CVV to try a payment without real money. Switch to live keys only after Razorpay approves your KYC.
