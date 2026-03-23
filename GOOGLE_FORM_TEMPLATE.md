# Google Form Template for Booking Slots

## Form Title
**Therapy Session Booking - Venkatesh Sappagaddi**

## Form Description
Thank you for taking the first step toward better mental health. Please fill out this form to book your confidential therapy session. All information will be kept strictly confidential.

---

## Form Questions

### 1. Full Name *
- Type: **Short answer**
- Required: **Yes**
- Validation: None

### 2. Email Address *
- Type: **Short answer**
- Required: **Yes**
- Validation: Email

### 3. Phone Number *
- Type: **Short answer**
- Required: **Yes**
- Validation: None
- Description: We'll use this to confirm your appointment

### 4. User Type *
- Type: **Multiple choice**
- Required: **Yes**
- Options:
  - Student
  - Working Professional
  - Other

### 5. Preferred Date *
- Type: **Date**
- Required: **Yes**
- Description: Select your preferred date for the session

### 6. Preferred Time Slot *
- Type: **Multiple choice**
- Required: **Yes**
- Options:
  - 9:00 AM - 10:00 AM
  - 10:00 AM - 11:00 AM
  - 11:00 AM - 12:00 PM
  - 2:00 PM - 3:00 PM
  - 3:00 PM - 4:00 PM
  - 4:00 PM - 5:00 PM
  - 6:00 PM - 7:00 PM

### 7. Primary Concern *
- Type: **Multiple choice**
- Required: **Yes**
- Options:
  - Individual Counselling
  - Student Counselling
  - Career Guidance
  - Stress, Anxiety & Depression
  - Relationship & Family Issues
  - Psychological Assessment
  - Other

### 8. Additional Details
- Type: **Paragraph**
- Required: **No**
- Description: Please share any additional information that will help us prepare for your session (optional)

---

## Confirmation Message

**Response Message:**
```
Thank you for booking your session!

We have received your booking request. You will receive a confirmation email at [email] within 24 hours with:
- Session confirmation details
- Meeting link (for online sessions) or location details
- Preparation guidelines
- Contact information

If you have any urgent questions, please contact us at: contact@psychologist.com or +91 98765 43210

Remember: Your information is completely confidential.

- Venkatesh Sappagaddi
Certified Psychologist
```

---

## Setup Instructions

1. Go to [Google Forms](https://forms.google.com)
2. Click "Blank" to create a new form
3. Add the title and description above
4. Create each question exactly as listed above
5. Click "Responses" → "Create Spreadsheet"
6. Click "Send" → Get the short URL (forms.gle/...)
7. Add the URL to your `.env` file as `VITE_GOOGLE_FORM_URL`

## Tips

- Enable "Collect email addresses" in Settings
- Turn on "Limit to 1 response" to prevent duplicate bookings
- Set up email notifications for new responses
- Consider adding a CAPTCHA for spam protection
