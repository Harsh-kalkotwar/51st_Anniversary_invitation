# Royal Golden 51st Wedding Anniversary — Digital Invitation

A handcrafted, mobile-first interactive digital anniversary invitation featuring a 3D wax-sealed royal envelope, formal parchment invitation letter, interactive vintage memory notebook, background music controller, and celebration RSVP details.

---

## Project Structure

```text
.
├── index.html                 # Semantic 4-section invitation structure
├── style.css                  # Royal ivory & champagne gold stationery styling
├── script.js                  # Envelope animation, notebook, lightbox, audio & ICS
├── config/
│   └── invitation.js          # Centralized file for ALL names, dates, messages & links
├── assets/
│   ├── images/
│   │   ├── photo-1.jpg        # Memory Page 1 photograph
│   │   ├── photo-2.jpg        # Memory Page 2 photograph
│   │   ├── photo-3.jpg        # Memory Page 3 photograph
│   │   ├── photo-4.jpg        # Memory Page 4 photograph
│   │   └── couple-placeholder.jpg
│   ├── music/
│   │   └── background-music.mp3  # (Optional) Royalty-free instrumental music
│   └── textures/
└── README.md
```

---

## 1. How to Run Locally

Because this is a pure static HTML/CSS/JS site with no build step, you can preview it with any local static server:

```bash
# Using Python 3 (built into macOS/Linux)
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

---

## 2. How to Replace the Four Photographs

1. Prepare your four family photographs (`.jpg` or `.webp`, ~1200px wide, under 500 KB each for fast WhatsApp/mobile loading).
2. Replace these files inside `assets/images/`:
   - `assets/images/photo-1.jpg`
   - `assets/images/photo-2.jpg`
   - `assets/images/photo-3.jpg`
   - `assets/images/photo-4.jpg`
3. Alternatively, place differently named files in `assets/images/` and update the `image` paths in `config/invitation.js`.

---

## 3. How to Add Background Music

1. Choose a gentle, royalty-free instrumental `.mp3` track.
2. Save it as:
   ```text
   assets/music/background-music.mp3
   ```
3. Music starts automatically with a smooth volume fade-in when a visitor taps to open the envelope (compliant with mobile browser autoplay policies), and can be paused/resumed anytime via the floating music button.
4. If no music file is present, the website still works cleanly without errors.

---

## 4. How to Update Names, Memories & Messages

Open **`config/invitation.js`** in any text editor and update:
- `grandfatherName` and `grandmotherName`
- `envelope` (`eyebrow`, `subtitle`, `instruction`, `sealMonogram`)
- `letter` (`heading`, `intro`, `milestoneHeadline`, `milestoneSubtext`, `closingBody`, `signOff`)
- `memories` (the 4 `heading`, `caption`, `yearLabel`, and `image` entries)
- `celebration.footerLine1`, `footerLine2`, `footerSignature`

---

## 5. How to Update Date, Time & Venue

In **`config/invitation.js`**, edit the `celebration` object:
- `eventDate`: Display date (e.g., `"Saturday, 26th December 2026"`)
- `eventTime`: Display time (e.g., `"6:00 PM Onwards"`)
- `venueName`: Venue title
- `venueAddress`: Full street address
- `calendarStartISO`: ISO date-time used for the **Save the Date** `.ics` calendar download (e.g., `"2026-12-26T18:00:00"`)
- `calendarDurationHours`: Event duration in hours

---

## 6. How to Configure Google Maps & WhatsApp RSVP

In **`config/invitation.js`**, inside `celebration`:
- **Google Maps**: Set `googleMapsUrl` to the share link from Google Maps (e.g., `"https://maps.app.goo.gl/..."`).
- **WhatsApp RSVP**: Set `whatsappNumber` with country code and no `+` or spaces (e.g., `"919876543210"` for India, `"15551234567"` for US), and customize `whatsappMessage`.

---

## 7. How to Deploy (Netlify or GitHub Pages)

### Option A: Netlify Drop (Fastest)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the entire project folder into the browser window.
3. Netlify will publish it immediately and give you a shareable HTTPS link for WhatsApp.

### Option B: GitHub Pages
1. Push this folder to a GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your invitation will be live at `https://<your-username>.github.io/<repo-name>/`.
