# 12 — Client requests log

Requests that arrive over WhatsApp, transcribed with their date so they are not lost in a
chat history. Newest first. Earlier decisions are in [11 — Scope changes](11-scope-changes.md).

---

## 01/12/2026

Forwarded without a message: four photos, a PDF ("Cold Plunge Therapy") and three videos,
answering items 1 and 2 of 26/11.

- **The five service photos.** The cards now use them in place of the cuts from the design:
  Scientific Massage, the G5 machine, Cupping, the cold plunge (Ice Bath, from the PDF) and
  Steam. They carry the image generator's ✦ mark in one corner, which the card crops leave
  out.
- **Three customers' videos**, portrait and with sound, 19 to 27 seconds each. *Customer
  Feedback* now plays these in place. The design's two placeholder quotes and names
  ("Rahul S.", "Sneha M.") are gone, because they were not these people's words. A name and a
  line for each video can be added in `home-content.ts` once the client sends them.

Still open from 26/11: the logo as a file, the social links, and whether Cupping, Ice Bath
and Steam are bookable (they are photographed and advertised now, but not in the booking
catalogue).

---

## 26/11/2026

A new homepage for resetmen.in, as one designed picture
([design/homepage-2026-11-26.jpg](design/homepage-2026-11-26.jpg)), to be built "exact same,
every piece".

**Built:** the homepage at `/` matches the design section by section: header, hero, *Why
Massage is Important?*, *Our Services*, *Why Choose RESET?*, *Customer Feedback*, the booking
band and the footer. On desktop every size is the design's own pixel measurement, so the page
keeps its proportions from 1024 to 1440 pixels wide. On a phone the same sections stack. The
booking screen that used to be the homepage moved to **`/book`**, and every *Book Appointment*
leads there. All other URLs are unchanged. *Find Centre* opens the shop in Google Maps by the
address in Admin → Shop details.

**Needed from the client before or soon after launch:**

| # | Item | Until then |
|---|---|---|
| 1 | The original logo (vector) and photos | Cut from the design picture, so softer than originals |
| 2 | Confirmation that the two testimonials (Rahul S., Sneha M.) are real customers' words, and their videos | Shown as in the design; the play buttons do not play |
| 3 | Instagram, YouTube and Facebook addresses | Icons shown without links; *Watch More Videos* hidden |
| 4 | Whether Cupping Therapy, Ice Bath and Steam are offered | The homepage advertises them; the booking catalogue has none of them |

The design uses "massage" and "therapy" throughout. That supersedes the wording rule of
01/08/2026 (never spa, therapy or massage) for this page, by the client's own design.

---

## 06/11/2026

> **9:55 am** — Vishal bhai aaj app final kar dena, aur video call pe coupon code, cashback
> bataa dena.
>
> *Finalise the app today, and walk me through coupon code and cashback on a video call.*

> **9:57 am** — Aur booking hone ke baad mujhe notifications nhi aa raha.
>
> *And I am not getting notifications after a booking is made.*

| # | Request | Status |
|---|---|---|
| 1 | Finalise the app | Open: release 1.1.0 not yet built |
| 2 | Explain coupon code and cashback | There was no coupon code to explain: built and deployed 06/11/2026; captioned walkthrough recorded on the live site 09/11/2026 (`RESET-coupons-and-cashback-2026-11-09.mp4`, demo data removed afterwards) |
| 3 | No notification after a booking | Three separate gaps, below |

**Coupon codes.** RESET had rewards (streaks, scratch cards, staff grants) picked from a wallet
at checkout, but nothing a customer could type. Added: Admin → Rewards → *Coupon codes*, where
the shop creates a code (percent or ₹ off, cashback, free session or add-on), an optional
minimum booking, dates, a total limit and a per-customer limit (one by default). Customers type it
under *Have a coupon code?* at checkout, on the website and in the app. One discount per booking:
a code or a reward. A cashback code pays back at check-in as a ₹-off voucher for the next visit,
valid 90 days, exactly like a cashback reward. A cancelled or expired booking gives its use back.

**Notifications.** What the shop owner saw had three causes:

1. A booking paid at the counter sent the customer no "Booking confirmed" at all. Only an
   online payment did. Fixed: every way a booking is confirmed now sends it.
2. Nothing ever told the *shop* about a booking. Added: the admin panel chimes and pops up for
   each new customer booking while it is open (*Booking alerts: On* in the sidebar), and an
   email to `STORE_ALERT_EMAIL` for every booking.
3. Delivery was never configured on the server. Push to the Android app needs
   `FCM_SERVICE_ACCOUNT_JSON` from Firebase project `reset-booking-52ee0`. Email (the shop's
   alert, and confirmations for customers who book on the website, which has no push) needs a
   Resend account with `resetmen.in` verified (`EMAIL_API_KEY`, `EMAIL_FROM`). SMS stays off by the
   decision of 17/08/2026.

Found on the way and fixed: the *Checked in* button on a booking in the admin panel awarded no
streak visit, scratch card or cashback (only the Check in page did); the scratch-campaign
*Figures* dialog showed blanks and ₹NaN; the customer wallet never offered *Revoke*; *Manual
grant* asked for a customer id shown nowhere (now a search by name or phone); and "On their nth
booking" scratch cards never fired for counter bookings.
