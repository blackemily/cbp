CUSTOM BUSINESS PUBLISHING WEBSITE PACKAGE
Version: website build with complete 12-lesson free course

CONTENTS
- index.html                 Main CBP homepage
- free-course.html           Course home with 12 direct lesson links
- course-lesson-01.html through course-lesson-12.html  Complete individual lessons
- Small-Business-Startup-Blueprint-12-Lessons.pdf  Complete printable companion edition
- business-packages.html     20 business selections
- publication-example.html  Reserved for the one representative publication sample (business not selected yet)
- order.html                 $99 order form with optional $25 installation
- about.html                 About CBP
- delivery-policy.html       Draft delivery/refund policy
- privacy.html               Draft privacy notice
- terms.html                 Draft terms
- styles.css                 Shared responsive styling
- config.js                  Stripe, AWeber, and contact settings
- order.js                   Order form behavior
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
Open config.js and replace:
- REPLACE_WITH_STRIPE_99_PAYMENT_LINK
- REPLACE_WITH_STRIPE_124_PAYMENT_LINK
- REPLACE_WITH_CBP_CONTACT_EMAIL
- REPLACE_WITH_AWEBER_SIGNUP_OR_FORM_URL

The order form currently prevents checkout while the Stripe links are placeholders. It sends the selected business as a Stripe client_reference_id after the customer continues to checkout. The $99 and $124 links are separate fixed-price Stripe links so the $25 installation option is charged at the same time. If CBP configures a single Stripe checkout that supports the optional installation add-on, the form can be adjusted to use that one checkout URL.

AWeber integration is not yet wired to a live signup form. Add the real AWeber form or signup URL after the list and form are finalized.

THE DEMONSTRATION BUSINESS IS NOT SELECTED
publication-example.html is a neutral holding page. It does not invent a business example. Replace its content with the selected representative publication link or embedded sample when that decision is made.

POLICIES
The privacy notice, terms, and delivery/refund policy are drafts. Review and finalize them to match CBP's actual practices, applicable law, delivery timeframe, cancellation policy, customer file rights, and contact information before taking payment.

DELIVERY PROMISE TO CUSTOMER
The site describes the package as a business-specific online publication and training package delivered after purchase as a ZIP of complete website files. If a companion PDF is to be included in every order, make sure it is included in the production checklist and customer-facing package description.

NOT INCLUDED / NOT CONFIGURED
- No live Stripe payment URLs have been supplied.
- No live AWeber signup URL has been supplied.
- No contact email has been supplied.
- No sample business has been selected.
- No customer order database or automatic order notification backend is included. Stripe will record payment; CBP must use the Stripe dashboard and the client_reference_id to match orders unless an email/automation integration is added.

FREE COURSE CONTENT
The 12-lesson Small Business Startup Blueprint is fully written and included as individual linked HTML lessons plus a printable PDF companion. The course links open the lesson itself.


UPDATED FREE COURSE CONTENT
The free-course.html page is the course directory. It links to 12 fully written lesson pages (course-lesson-01.html through course-lesson-12.html). The twelve lesson photographs are in assets/course-lesson-01.jpg through assets/course-lesson-12.jpg. The printable edition is Small-Business-Startup-Blueprint-12-Lessons.pdf. Upload the entire folder contents while preserving the assets directory.
