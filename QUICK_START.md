# Quick Start Guide

Get your psychologist consultancy website up and running in 5 steps!

## Step 1: Configure Environment Variables

Edit the `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_GOOGLE_FORM_URL=https://forms.gle/your-form-id
```

**Where to find these:**
- **Supabase URL & Key**: Supabase Dashboard → Project Settings → API
- **Google Form URL**: After creating your form, click "Send" → Get shareable link

## Step 2: Create Admin User in Supabase

1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add user" → "Create new user"
3. Enter email and password
4. Check "Auto Confirm User"
5. Click "Save"

## Step 3: Create Google Form

Use the template in `GOOGLE_FORM_TEMPLATE.md` to create your booking form:

1. Go to [forms.google.com](https://forms.google.com)
2. Create a new form with the fields from the template
3. Link it to a Google Sheet
4. Copy the form URL
5. Update `.env` with the form URL

## Step 4: Install & Run

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see your website!

## Step 5: Test Everything

### Test User Flow:
1. Click "Book a Session" button
2. Verify Google Form opens in new tab
3. Fill and submit the form
4. Check responses appear in Google Sheet

### Test Admin Flow:
1. Click "Admin" in header
2. Login with your Supabase admin credentials
3. View the dashboard
4. Verify you can see bookings

## What's Next?

### Customize Content
- Update psychologist details in `src/components/About.tsx`
- Modify services in `src/components/Services.tsx`
- Change testimonials in `src/components/Testimonials.tsx`

### Update Images
- Replace Pexels image URLs with your own
- Or use different Pexels images for your brand

### Deploy
- Build: `npm run build`
- Deploy the `dist` folder to:
  - Vercel
  - Netlify
  - GitHub Pages
  - Or any static hosting service

### Configure Google Sheet for Admin
1. Open your form's response sheet
2. File → Share → Publish to web
3. Choose "Embed"
4. Copy the URL
5. Update `googleSheetUrl` in `src/components/AdminDashboard.tsx`

## Need Help?

Check these files:
- **SETUP_INSTRUCTIONS.md** - Detailed setup guide
- **GOOGLE_FORM_TEMPLATE.md** - Complete form template

## Common Issues

### Admin login not working?
- Verify Supabase URL and key in `.env`
- Make sure admin user is created and confirmed in Supabase
- Check browser console for errors

### Google Form not opening?
- Verify the form URL in `.env` starts with `https://`
- Make sure the form is set to "Anyone can respond"

### Images not loading?
- Pexels images require internet connection
- Replace with local images if needed

## Support

For technical issues:
- Supabase docs: https://supabase.com/docs
- Google Forms help: https://support.google.com/docs/topic/9055404

---

**Your website is ready to help people!**

Remember: This platform handles real people seeking help. Treat every booking with care and confidentiality.
