(function () {
  const config = {
    APP_NAME: "PassagePath",
    SUPPORT_EMAIL: "",
    LEGAL_BUSINESS_NAME: "",
    BUSINESS_COUNTRY: "Saudi Arabia",
    PAYMENT_PROVIDER: "",
    APP_VERSION: "Commercial review build",
    LAST_UPDATED: "August 14, 2026",
  };

  const supportEmail = config.SUPPORT_EMAIL.trim();
  const paymentProvider = config.PAYMENT_PROVIDER.trim();
  const supportEmailHtml = supportEmail
    ? `<a class="info-link" href="mailto:${supportEmail}">${supportEmail}</a>`
    : `<span class="pending-value">Support email has not been configured yet.</span>`;
  const paymentProviderHtml = paymentProvider
    ? paymentProvider
    : `<span class="pending-value">Payment provider is not connected yet.</span>`;
  const priceNotice = "Premium pricing will be displayed before purchase.";

  window.PASSAGEPATH_COMMERCIAL_CONFIG = config;
  window.PASSAGEPATH_INFO_PAGES = {
    about: {
      title: "About PassagePath",
      kicker: "PassagePath",
      summary: "Interactive reading practice and assessment for progressive comprehension growth.",
      body: `
        <p class="info-lead"><strong>PassagePath is an interactive reading practice and assessment platform designed to help learners strengthen reading comprehension through structured, progressive practice.</strong></p>
        <p>PassagePath organizes reading activities into levels so learners can develop their skills gradually rather than simply completing isolated questions.</p>
        <p>Depending on the activity, learners may practice skills such as understanding key ideas, using text evidence, making inferences, analyzing vocabulary in context, understanding author's purpose, and responding to increasingly challenging comprehension questions.</p>

        <h3>How PassagePath Works</h3>
        <p>Each available reading selection or skill contains progressive practice levels.</p>
        <p><strong>Levels 1-3 are available free of charge</strong> where indicated, allowing users to explore PassagePath and experience its learning approach before purchasing premium access.</p>
        <p><strong>Levels 4-10 are premium content</strong> where indicated and may be unlocked through a one-time purchase.</p>
        <p>PassagePath may also offer bundles containing multiple selections, units, grades, or other collections of educational content.</p>

        <h3>Our Approach</h3>
        <div class="info-principles">
          <p><strong>Practice progressively.</strong> Learners move from accessible practice toward more challenging reading tasks.</p>
          <p><strong>Learn from feedback.</strong> Practice activities may provide explanations, rationales, and text-evidence guidance to help learners understand their answers.</p>
          <p><strong>Build independence.</strong> The goal is to encourage learners to read carefully, use evidence, and make increasingly independent decisions.</p>
        </div>

        <h3>Who Is PassagePath For?</h3>
        <p>PassagePath is designed as an educational resource for teachers, educators, parents, and learners.</p>
        <p>Account holders who purchase premium content are responsible for using PassagePath in accordance with the applicable license and the Terms & Conditions.</p>

        <h3>Educational Purpose</h3>
        <p>PassagePath is a supplemental educational resource. It is not intended to replace a school's curriculum, professional educational judgment, or formal educational assessment where such assessment is required.</p>
      `,
    },

    premium: {
      title: "Premium Access",
      kicker: "Commercial Information",
      summary: "Clear free and premium access information before payment-provider onboarding.",
      body: `
        <p class="info-lead">PassagePath uses a simple free-and-premium model.</p>

        <h3>Try PassagePath Free</h3>
        <p>Where available, <strong>Levels 1-3 are free.</strong></p>
        <p>No purchase is required to explore eligible free content.</p>
        <p>An account should not be required merely to try eligible Levels 1-3 unless technically necessary for a particular future feature.</p>

        <h3>Premium Levels</h3>
        <p>Where a selection or skill is designated as premium, <strong>Levels 4-10 require premium access.</strong></p>
        <p>Premium access is offered as a <strong>one-time purchase</strong>, unless a product is clearly identified otherwise before checkout.</p>
        <p>There is currently no automatic subscription for standard selection unlocks.</p>

        <div class="info-price-card">
          <div><span>Levels 1-3</span><strong>Free</strong></div>
          <div><span>Levels 4-10</span><strong>One-time purchase</strong></div>
          <div><span>Price</span><strong>${priceNotice}</strong></div>
          <div><span>Payment provider</span><strong>${paymentProviderHtml}</strong></div>
        </div>

        <h3>What a Premium Unlock Includes</h3>
        <ul>
          <li>Access to the specified premium levels.</li>
          <li>Continued access through the purchaser's PassagePath account, subject to the Terms.</li>
          <li>Progress synchronization where account synchronization is available.</li>
          <li>Access from supported PassagePath devices and platforms.</li>
        </ul>

        <h3>Bundles</h3>
        <p>PassagePath may later offer individual selection access, unit bundles, grade bundles, multi-grade bundles, or complete-access bundles.</p>
        <p>The exact content and price of every purchase must be displayed before payment.</p>

        <h3>No Hidden Subscription</h3>
        <p>Where a product is sold as a one-time purchase, PassagePath will not automatically charge the customer again for that same purchase.</p>

        <h3>Already Purchased?</h3>
        <p>Users who have previously purchased PassagePath content should sign in using the account associated with their purchase. Purchased access should be restored from the user's verified PassagePath account when supported.</p>
      `,
    },

    privacy: {
      title: "Privacy Policy",
      kicker: "Legal",
      summary: "Last updated: August 14, 2026",
      body: `
        <p class="info-lead"><strong>PassagePath respects the privacy of its users.</strong> This Privacy Policy explains the types of information that may be collected when you use PassagePath, why that information is used, and the choices available to you.</p>

        <h3>1. Information We May Collect</h3>
        <p><strong>Account Information.</strong> If you create an account, PassagePath may collect information such as name or display name, email address, account identifier, and authentication information necessary to maintain your account.</p>
        <p>Passwords should be handled through the authentication provider and must not be stored by PassagePath in readable plain-text form.</p>
        <p><strong>Learning and Progress Information.</strong> PassagePath may store information necessary to maintain progress, including grade or content area selected, reading selections or skills accessed, levels attempted or completed, assessment progress, scores, and answer-related progress where necessary to provide the service.</p>
        <p><strong>Purchase Information.</strong> When premium content is purchased, PassagePath may maintain records such as product purchased, purchase date, purchase status, amount and currency, payment-provider transaction or reference identifier, and entitlements associated with the purchase.</p>
        <p>PassagePath should not directly store complete payment-card numbers. Payment-card information is processed by the applicable authorized payment provider.</p>
        <p><strong>Technical Information.</strong> PassagePath may use necessary technical information, browser storage, cookies, or similar technologies to maintain sessions, save progress, remember settings, support offline/PWA functionality, and improve reliability and security.</p>

        <h3>2. Why We Use Information</h3>
        <ul>
          <li>Create and maintain PassagePath accounts.</li>
          <li>Authenticate users.</li>
          <li>Save and synchronize learning progress.</li>
          <li>Provide purchased content.</li>
          <li>Verify purchases and restore premium access.</li>
          <li>Provide customer support.</li>
          <li>Protect PassagePath against misuse or fraud.</li>
          <li>Maintain and improve application reliability.</li>
        </ul>

        <h3>3. Payment Processing</h3>
        <p>PassagePath does not intend to directly process or store full payment-card credentials.</p>
        <p>Payments for premium content may be processed by an independent payment service provider. The payment provider may collect information necessary to process the transaction according to its own terms and privacy practices.</p>
        <p>The name of the active payment provider should be identified in the checkout experience when payments become available.</p>

        <h3>4. Local Device Storage</h3>
        <p>PassagePath may use browser local storage or similar technologies to maintain guest progress, application preferences, offline information, and temporary session or synchronization information.</p>
        <p>Removing browser/application data may remove locally stored guest progress that has not been synchronized to an account.</p>

        <h3>5. Account Synchronization</h3>
        <p>When cloud account functionality is available, authenticated users may have eligible progress and purchase entitlements synchronized so they can access PassagePath from supported devices.</p>

        <h3>6. Children and Student Information</h3>
        <p>PassagePath is an educational product that may be used by learners. The commercial account system is initially intended primarily for adult purchasers such as teachers, educators, and parents.</p>
        <p>PassagePath should not intentionally request unnecessary personal information from children. Users responsible for providing PassagePath to students should use the service consistently with applicable school policies, parental requirements, and privacy laws.</p>
        <p>Future student-account or classroom-management features may require additional privacy terms and safeguards before being introduced.</p>

        <h3>7. Information Sharing</h3>
        <p>PassagePath does not sell users' personal information.</p>
        <p>Information may be shared with service providers only where reasonably necessary to operate PassagePath, such as providers supporting authentication, database hosting, payment processing, application infrastructure, security, and technical operations.</p>
        <p>Information may also be disclosed where required by applicable law or necessary to protect legal rights and service security.</p>

        <h3>8. Data Security</h3>
        <p>Reasonable technical and organizational measures should be used to protect account and application information. However, no internet-based system can guarantee absolute security.</p>
        <p>Users are responsible for protecting their account credentials and should not share their passwords.</p>

        <h3>9. Data Retention</h3>
        <p>Information may be retained for as long as reasonably necessary to provide the PassagePath service, maintain accounts and purchased-content access, meet legitimate accounting, security, and legal obligations, and resolve disputes.</p>
        <p>Some financial transaction records may need to be retained even after an account is closed where legally or operationally required.</p>

        <h3>10. Account and Data Requests</h3>
        <p>Users may contact PassagePath to request assistance regarding account information, correction of inaccurate information, account deletion, and privacy questions.</p>
        <p>Requests may require identity verification before account-related information is changed or deleted.</p>

        <h3>11. Changes to This Policy</h3>
        <p>This Privacy Policy may be updated as PassagePath develops or as legal, technical, or business requirements change. The current version and its effective/updated date should remain available inside PassagePath.</p>

        <h3>12. Contact</h3>
        <p>For privacy questions, use the contact information shown on the Contact & Support page.</p>
      `,
    },

    terms: {
      title: "Terms & Conditions",
      kicker: "Legal",
      summary: "Last updated: August 14, 2026",
      body: `
        <p class="info-lead">These Terms & Conditions govern access to and use of PassagePath.</p>
        <p>By creating an account, purchasing premium content, or continuing to use PassagePath where acceptance is required, you agree to these Terms.</p>

        <h3>1. PassagePath Service</h3>
        <p>PassagePath provides digital educational reading practice, assessment activities, feedback, and related educational resources. Features and available content may evolve over time.</p>

        <h3>2. Free Content</h3>
        <p>Certain PassagePath content may be provided free of charge. Currently, eligible Levels 1-3 may be made available as free content.</p>
        <p>PassagePath may change which future content is offered free, provided that such changes do not improperly remove access already purchased by a user.</p>

        <h3>3. Premium Content</h3>
        <p>Certain content, including eligible Levels 4-10, may require purchase. The exact product, included content, and price will be shown before checkout.</p>
        <p>Unless explicitly stated otherwise, standard premium selection unlocks are sold as one-time purchases rather than automatically renewing subscriptions.</p>

        <h3>4. Accounts</h3>
        <p>Some features require a PassagePath account. Users are responsible for providing accurate account information, maintaining the confidentiality of credentials, protecting passwords, and informing PassagePath if they reasonably believe an account has been compromised.</p>

        <h3>5. Purchased Access</h3>
        <p>A successful purchase grants a limited, non-exclusive, non-transferable license to access the digital PassagePath content included in that purchase, subject to these Terms.</p>
        <p>A purchase does not transfer ownership of PassagePath content, software, or intellectual property to the purchaser.</p>
        <p>Purchased access is associated with the applicable PassagePath account where account-based access is provided.</p>

        <h3>6. Permitted Educational Use</h3>
        <p>PassagePath may be used for legitimate personal and educational purposes within the scope of the product/license purchased.</p>
        <p>Unless expressly permitted by the applicable product license, users may not resell PassagePath content, redistribute substantial PassagePath content, publish assessment banks or answer keys publicly, copy the application for commercial redistribution, circumvent premium-access controls, modify the application to obtain unauthorized premium access, or share paid access in a manner that exceeds the applicable license.</p>

        <h3>7. Intellectual Property</h3>
        <p>PassagePath software, interface, original educational content, branding, assessment materials, and other protected materials remain the property of their respective rights holders. Nothing in a purchase transfers intellectual-property ownership to the purchaser.</p>
        <p>Third-party content, where used, remains subject to the rights and licenses applicable to that material.</p>

        <h3>8. Payments</h3>
        <p>Prices are displayed before checkout. Payments may be processed by third-party payment providers.</p>
        <p>PassagePath does not intend to store complete payment-card numbers directly. Users are responsible for providing valid payment information to the payment provider.</p>

        <h3>9. Refunds</h3>
        <p>Refund requests are governed by the PassagePath Refund Policy and any mandatory consumer rights applicable to the transaction. The Refund Policy forms part of these Terms.</p>

        <h3>10. Availability</h3>
        <p>PassagePath aims to provide reliable access but does not guarantee uninterrupted or error-free operation. Temporary interruptions may occur because of maintenance, hosting issues, internet connectivity, payment-provider availability, security updates, or technical failures outside PassagePath's reasonable control.</p>

        <h3>11. Educational Disclaimer</h3>
        <p>PassagePath is a supplemental educational resource. Results, scores, and feedback should not automatically be treated as formal diagnoses, official school grades, admissions decisions, or professional educational evaluations unless explicitly designed and validated for such purpose.</p>
        <p>Educators and parents remain responsible for appropriate educational judgment.</p>

        <h3>12. Prohibited Conduct</h3>
        <p>Users must not knowingly attempt unauthorized access to PassagePath systems, circumvent payment or entitlement systems, introduce malicious software, interfere with normal application operation, use PassagePath for unlawful purposes, or exploit security vulnerabilities.</p>

        <h3>13. Suspension</h3>
        <p>Access may be restricted or suspended where reasonably necessary because of fraud, security threats, unlawful activity, serious violation of these Terms, or unauthorized redistribution.</p>
        <p>Where practical, legitimate purchased-content issues should be addressed through support before permanent restrictions are applied.</p>

        <h3>14. Changes to PassagePath</h3>
        <p>PassagePath may improve, modify, or discontinue features. Reasonable efforts should be made not to deprive users of the essential digital content they have legitimately purchased without an appropriate remedy.</p>

        <h3>15. Limitation</h3>
        <p>To the extent permitted by applicable law, PassagePath is provided without guarantees that every feature will always be uninterrupted or suitable for every individual educational need.</p>
        <p>Nothing in these Terms is intended to exclude consumer rights that cannot lawfully be excluded.</p>

        <h3>16. Changes to These Terms</h3>
        <p>These Terms may be updated when PassagePath's services, payment systems, legal requirements, or features change. The current version and updated date should remain available inside the application.</p>

        <h3>17. Contact</h3>
        <p>Questions concerning these Terms can be submitted through the Contact & Support information provided in PassagePath.</p>
      `,
    },

    refunds: {
      title: "Refund Policy",
      kicker: "Legal",
      summary: "Last updated: August 14, 2026",
      body: `
        <p class="info-lead">PassagePath sells access to digital educational content.</p>
        <p>We want customers to receive the content they intended to purchase and to have reasonable assistance when a purchase or technical problem occurs.</p>

        <h3>Before Purchasing</h3>
        <p>PassagePath provides eligible free content, including Levels 1-3 where indicated, so users can explore the product before purchasing premium access.</p>
        <p>Customers should review the product description and included content before completing payment.</p>

        <h3>Refund Requests</h3>
        <p>Because premium PassagePath products provide digital access, refund eligibility may depend on the circumstances of the purchase and applicable consumer law.</p>
        <p>PassagePath will consider reasonable refund requests, particularly in situations such as duplicate purchase, technical access failure, incorrect charge, or unauthorized transaction.</p>

        <h3>Duplicate Purchase</h3>
        <p>You were unintentionally charged more than once for substantially the same PassagePath access.</p>

        <h3>Technical Access Failure</h3>
        <p>Payment was successfully completed but the purchased content could not be accessed, and PassagePath support is unable to restore the purchased access within a reasonable period.</p>

        <h3>Incorrect Charge</h3>
        <p>You were charged an amount different from the price displayed and agreed to at checkout.</p>

        <h3>Unauthorized Transaction</h3>
        <p>If you believe a transaction was unauthorized, contact PassagePath support and your payment provider promptly.</p>

        <h3>Change of Mind</h3>
        <p>Because PassagePath premium products are digital content that may become accessible immediately after purchase, change-of-mind refund eligibility may be limited once premium content has been accessed, subject always to any mandatory rights provided by applicable law.</p>

        <h3>How to Request a Refund</h3>
        <p>Contact PassagePath through the Contact & Support page. Provide the email address associated with your PassagePath account, product purchased, approximate purchase date, transaction/reference information if available, and a brief explanation of the issue.</p>
        <p>Do not request full card numbers, passwords, or other sensitive authentication information.</p>

        <h3>Processing</h3>
        <p>Refund requests should be reviewed individually. If approved, the refund should normally be returned through the original payment method/payment provider where possible.</p>
        <p>Processing time after approval may depend on the payment provider and customer's financial institution.</p>

        <h3>Purchased Access After Refund</h3>
        <p>Where a full refund is issued for a premium product, access associated solely with that purchase may be removed.</p>
        <p>If the user has another valid entitlement covering the same content, such as a full-grade bundle, the content should remain accessible through that other entitlement.</p>

        <h3>Consumer Rights</h3>
        <p>Nothing in this Refund Policy is intended to remove rights that customers may have under mandatory applicable consumer-protection laws.</p>
      `,
    },

    contact: {
      title: "Contact & Support",
      kicker: "Support",
      summary: "Help with accounts, access, purchases, privacy, and technical issues.",
      body: `
        <p class="info-lead">Need help with PassagePath?</p>
        <p>Support can assist with account access, purchased content, missing premium access, payment questions, duplicate purchases, technical problems, progress synchronization, refund requests, privacy or account-data requests, and general PassagePath questions.</p>

        <h3>Before Contacting Support</h3>
        <p>For missing purchased content:</p>
        <ol>
          <li>Confirm you are signed in using the account associated with the purchase.</li>
          <li>Open My PassagePath.</li>
          <li>Select Sync Account.</li>
          <li>Check My Library.</li>
        </ol>
        <p>If the content still does not appear, contact support.</p>

        <h3>Support Email</h3>
        <p><strong>Support email:</strong> ${supportEmailHtml}</p>

        <h3>When Contacting Us</h3>
        <p>Please include the email associated with your PassagePath account, the selection or skill involved, a brief description of the problem, and a purchase reference if the question concerns a payment.</p>
        <p>Never send passwords, full credit/debit card numbers, or card security codes.</p>

        <h3>Response</h3>
        <p>Support requests will be reviewed as reasonably practicable. PassagePath does not promise a specific response time unless the PassagePath owner has approved a support service-level agreement.</p>
      `,
    },
  };
})();
