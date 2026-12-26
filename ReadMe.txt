BELLEVILLE DENTAL - PROJECT README

Project Title
Belleville Dental

Project Type
Responsive, single-page-application dental information, education and appointment website.

Technologies
- HTML5
- CSS
- Vanilla JavaScript
- JSON data files

Main Features
- Responsive SPA navigation
- 28 illustrative international doctor profiles, including 4 in Pakistan, with specialties, locations, experience, clinic days and hours
- Gender filtering for doctor cards, availability results and appointment selections; profile portraits are representative stock photos, not verified headshots
- Doctor ratings and sample review counts; each visitor may add one rating per profile in their browser
- Appointment matching by date and clinic time, local request storage and a live countdown
- Patient oral-health guides from prevention through common conditions and treatment options
- Professional, patient and student education resources
- Research summaries with in-page detail dialogs and separate research image and video galleries
- Product categories, stock states, usage instructions and ratings
- Gallery, about, contact, query, sitemap and privacy sections
- Visitor count stored in the browser
- Live date, time and optional browser-geolocation status ticker
- Hover and active navigation states
- Animated page transitions and scroll reveals with reduced-motion support

How to Run
1. Open a terminal in this folder.
2. Run: node local-server.js
3. Visit: http://127.0.0.1:5500/

Image and video customization
- Distinct Unsplash images are assigned across page heroes, service cards, education and research cards, the galleries, doctors and products.
- Doctor and product image URLs are stored in data/doctors.json and data/products.json. Other image IDs are listed in the photoAssets object in script.js.
- When replacing an image, update its descriptive alt text as well and keep the source unique across the site.
- The research video gallery contains four HTML5 video slots. Add an MP4 URL to each empty source in researchView(); videos stay embedded on the same SPA page.
- Use images and video clips that you own or are licensed to use. Add accurate alt text for accessibility.

Project Structure
index.html - Main document and application shell
styles.css - Complete responsive design and animations
script.js - SPA routing, filtering, appointment, product and form interactions
data/doctors.json - Doctor dataset
data/products.json - Product dataset

Assumptions
- Doctor and product information is demonstration data created for this project.
- The appointment form is an interactive front-end demonstration and does not send information to a medical database.
- Browser geolocation requires permission and may return a general location rather than an exact address.
- Product availability and ratings are demonstration values.

Test Notes
- Homepage and navigation routes load successfully through a local HTTP server.
- Doctor and product JSON data are retrieved successfully.
- JavaScript syntax was validated with Node.js.
- Forms, filters, FAQ controls, ratings and appointment selections use browser-side interactions.
