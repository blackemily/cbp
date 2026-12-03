CUSTOM BUSINESS PUBLISHING WEBSITE PACKAGE
Version: website build with complete 12-lesson free course

CONTENTS
- index.html                 Main CBP homepage
- free-course.html           Course home with 12 direct lesson links
- course-lesson-01.html through course-lesson-12.html  Complete individual lessons
- Small-Business-Startup-Blueprint-12-Lessons.pdf  Complete printable companion edition
- business-packages.html     20 business selections
- publication-example.html  Reserved for the one representative publication sample (business not selected yet)
- order.html                 $99 order form with optional $25 installation ($124 total)
- about.html                 About CBP
- delivery-policy.html       Draft delivery/refund policy
- privacy.html               Draft privacy notice
- terms.html                 Draft terms
- styles.css                 Shared responsive styling
- stripe-config.js            Live Stripe Payment Link URLs
- order.js                   Legacy script; current order.html uses its own checkout script
- assets/cbp-logo.png        CBP logo

NAMECHEAP CPANEL INSTALLATION
1. Download and unzip this archive on your computer.
2. In Namecheap cPanel, open File Manager.
3. Open the document root for custombusinesspublishing.com (usually public_html).
4. Back up the existing site files before replacing anything.
5. Upload the CONTENTS of the CBP-Website folder into the document root. Do not upload the outer CBP-Website folder unless you want the site to live in a subfolder.
6. Confirm that index.html is in the document root.
7. Visit the domain and test every navigation link on desktop and mobile.

IMPORTANT CONFIGURATION BEFORE ACCEPTING ORDERS
Open stripe-config.js to review the two Stripe Payment Link URLs:
- packageOnlyUrl: $99 package
- packageWithInstallationUrl: $124 package plus installation
Do not replace working URLs without confirming the replacement links in Stripe.

The order page sends a client_reference_id containing the selected business to Stripe when the customer continues to checkout. This reference helps CBP match the payment to the selected business. Confirm in Stripe test mode that the reference appears on the Checkout Session/payment record and that both links charge the intended amounts. The $99 and $124 links are separate fixed-price Stripe Payment Links.

THE DEMONSTRATION BUSINESS IS NOT SELECTED
publication-example.html is a neutral holding page. It does not invent a business example. Replace its content with the selected representative publication link or embedded sample when that decision is made.

POLICIES
The delivery/refund policy now states that completed digital packages are non-refundable after delivery, while allowing review and correction of missing or materially nonconforming deliverables. Review the policy and the separate terms/privacy pages against CBP's actual practices and applicable law before launch.

DELIVERY PROMISE TO CUSTOMER
The site describes the package as a business-specific online publication and training package delivered after purchase as a ZIP of complete website files. If a companion PDF is to be included in every order, make sure it is included in the production checklist and customer-facing package description.

NOT INCLUDED / NOT CONFIGURED
- Stripe Payment Link URLs are present in stripe-config.js; verify both in Stripe before launch.
- No sample business has been selected.
- No customer order database or automatic order notification backend is included. Stripe will record payment; CBP must use the Stripe dashboard and the client_reference_id to match orders unless an email/automation integration is added.

FREE COURSE CONTENT
The 12-lesson Small Business Startup Blueprint is fully written and included as individual linked HTML lessons plus a printable PDF companion. The course links open the lesson itself.


UPDATED FREE COURSE CONTENT
The free-course.html page is the course directory. It links to 12 fully written lesson pages (course-lesson-01.html through course-lesson-12.html). The twelve lesson photographs are in assets/course-lesson-01.jpg through assets/course-lesson-12.jpg. The printable edition is Small-Business-Startup-Blueprint-12-Lessons.pdf. Upload the entire folder contents while preserving the assets directory.
