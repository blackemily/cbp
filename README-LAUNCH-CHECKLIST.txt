CBP LAUNCH WEBSITE PACKAGE

CBP's public website is hosted through GitHub Pages. Do not use these instructions to deploy the CBP site to Namecheap cPanel. For a customer's purchased website installation, use the customer's compatible hosting account and follow the installation scope in delivery-policy.html.

Includes: main CBP website, free 12-lesson course, 20 individual business opportunity sales pages, a 20-business catalog with curriculum previews, order page, Stripe payment URLs, and the apartment-turnover cleaning demo (customer-facing business website plus complete training site and PDF).

IMPORTANT CHECKS BEFORE TAKING LIVE ORDERS:
1. Confirm in the Stripe Dashboard that packageOnlyUrl is the $99 package and packageWithInstallationUrl is the $124 package with installation. The URLs are stored in stripe-config.js.
2. The order page collects customer name, email, selected business, and package choice, then emails those details to info@custombusinesspublishing.com through FormSubmit before redirecting paid package selections to Stripe. The first real form submission must trigger an activation email to that mailbox; click FormSubmit's activation link before accepting customer orders. Check spam if the activation email does not appear.
3. Test the form on the deployed HTTPS website (not by opening the HTML file locally). Confirm that a test submission arrives with the correct customer name, email, business, and package. Confirm that an unlisted-business request sends an email but does not open Stripe checkout.
4. The order page passes a client_reference_id containing the selected business to the Stripe Payment Link. Verify in Stripe test mode that the reference is recorded on the Checkout Session/payment record and is usable to identify the selected business. Do not accept orders until this is tested end-to-end.
5. Test both payment links in Stripe test mode or an approved test process. Verify the amounts, receipts, Stripe payment notifications, selected-business reference, and return flow. The FormSubmit email is an order-details/checkout-start notification, not proof of payment; verify successful payment in Stripe.
4. Review the delivery/refund policy, customer-facing order wording, contact information, and installation scope. Confirm that the $124 option includes the $99 package plus $25 installation.
5. The 20 curricula are prospect-facing planned lesson outlines. Each paid business-specific course is created after purchase; do not imply all 20 complete courses are already built.
6. For installation orders, confirm that the customer already has a registered domain and compatible hosting, and obtain only the hosting access needed to upload the site. If credentials are emailed, ask the customer to use a temporary password and change it after installation.

DEMO: demos/apartment-cleaning/index.html
