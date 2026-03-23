# Psychologist Consultancy Website - Setup Instructions

## Overview
A modern, premium psychologist consultancy website with booking functionality and admin dashboard.

## Features
- Beautiful, emotionally warm landing page
- 6 service cards with professional images
- Google Forms integration for booking
- Secure admin authentication
- Admin dashboard with Google Sheets integration
- Fully responsive design
- Smooth scroll animations

## Setup Instructions

### 1. Configure Supabase

1. Go to your Supabase project dashboard
2. Copy your project URL and anon key
3. Update the `.env` file with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 2. Set Up Admin Authentication

The database migration has already been created. Now you need to create an admin user:

1. Go to your Supabase Dashboard → Authentication → Users
2. Click "Add user" → "Create new user"
3. Enter:
   - Email: your_admin_email@example.com
   - Password: your_secure_password
   - Auto Confirm User: Yes
4. Save the user

This admin account will be used to access the admin dashboard.

### 3. Create Google Form for Bookings

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form with these fields:
   - Name (Short answer)
   - Email (Short answer)
   - Phone Number (Short answer)
   - User Type (Multiple choice: Student / Working Professional / Other)
   - Preferred Date (Date)
   - Preferred Time Slot (Short answer or Multiple choice)
   - Issue Type (Short answer or Paragraph)
   - Additional Details (Paragraph - optional)

3. Click "Responses" tab → Create Spreadsheet → Create a new spreadsheet
4. Click "Send" → Get the shareable link
5. Update the `.env` file:
   ```
   VITE_GOOGLE_FORM_URL=https://forms.gle/your-form-id
   ```

### 4. Set Up Google Sheet for Admin Dashboard

1. Open the Google Sheet linked to your form
2. Click File → Share → Publish to web
3. Choose "Embed" and select your sheet
4. Copy the embed URL
5. Update the `googleSheetUrl` in `src/components/AdminDashboard.tsx` (line 8):
   ```typescript
   const [googleSheetUrl] = useState('YOUR_EMBED_URL_HERE');
   ```

### 5. Install Dependencies & Run

```bash
npm install
npm run dev
```

The website will open at `http://localhost:5173`

## Usage

### For Visitors
1. Browse the services
2. Click "Book Slot" or "Book a Session"
3. Fill out the Google Form
4. Receive confirmation

### For Admin
1. Click "Admin" in the header
2. Login with your Supabase admin credentials
3. View all bookings in the dashboard
4. Filter and export data as needed

## Customization

### Update Colors
Edit `tailwind.config.js` to change the color scheme.

### Update Content
- Profile details: `src/components/About.tsx`
- Services: `src/components/Services.tsx`
- Testimonials: `src/components/Testimonials.tsx`

### Update Images
Replace Pexels URLs in components with your preferred images.

## Security Notes

- Admin authentication is handled by Supabase
- All booking data is stored in Google Sheets
- Never expose your Supabase service role key in frontend code
- Keep your `.env` file secure and never commit it to version control

## Support

For issues or questions:
- Check the Supabase documentation: https://supabase.com/docs
- Check the Google Forms API documentation: https://developers.google.com/forms

## Credits

Website Designed by: Akana Sri Venkata Narasimha & Jarugu Leela Sri Ram
