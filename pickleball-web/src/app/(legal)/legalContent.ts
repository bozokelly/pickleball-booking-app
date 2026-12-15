export type LegalSection = {
  title: string;
  body: string[];
};

export const lastUpdated = '16 December 2026';
export const contactEmail = 'support@bookadink.com';
export const accountDeletionPath = '/account-deletion';

export const termsSections: LegalSection[] = [
  {
    "title": "1. Accepting these terms",
    "body": [
      "Your agreement is with Brayden Kelly, an Australian sole trader trading as Book a Dink. In these terms, “we” means the operator of Book a Dink.",
      "By creating an account, signing in, booking a game, joining a club, managing a club, or otherwise using Book a Dink, you agree to these Terms of Service.",
      "If you use Book a Dink on behalf of a club, venue, business, or organisation, you confirm that you are authorised to manage that club presence and bind that organisation to these terms."
    ]
  },
  {
    "title": "2. Accounts and eligibility",
    "body": [
      "You must be at least 16 years old to use Book a Dink. If local law requires a higher age for online services, that higher age applies. Book a Dink is not directed to children under 16.",
      "You are responsible for keeping your account details accurate, keeping your sign-in credentials secure, and telling us if you believe your account has been misused.",
      "Profile information, including your name, contact details, avatar, skill level, and DUPR information where supplied, may be shown to clubs, organisers, and other players where needed for bookings, memberships, chat, attendance, ratings, reviews, or game administration."
    ]
  },
  {
    "title": "3. What Book a Dink provides",
    "body": [
      "Book a Dink provides software for discovering clubs and games, managing bookings, waitlists, memberships, payments, credits, notifications, club chat, posts, images, results, and related community features.",
      "We supply the software. Independent clubs and organisers run their sessions, select venues and coaches, set participation rules and manage venue access, equipment and weather decisions. Each supplier remains responsible for its own services."
    ]
  },
  {
    "title": "4. Club-created games, events, and memberships",
    "body": [
      "Clubs and authorised club admins may create games, sessions, events, membership tiers, waitlists, posts, images, rules, and pricing for their communities.",
      "Club admins are responsible for keeping their game details, venue details, conduct rules, membership settings, pricing, Stripe Connect and payout information, and cancellation policy information accurate.",
      "Clubs may offer member pricing, priority booking, early access, membership tiers, or other benefits. Priority booking or membership does not guarantee a game spot unless the club clearly states otherwise.",
      "Owners must control administrator access, arrange a handover before leaving and oversee billing. Use member details only for authorised club purposes, keep them confidential and obtain any permissions needed for photos, results and communications. Membership alone does not authorise marketing."
    ]
  },
  {
    "title": "5. Bookings, waitlists, cancellations, and credits",
    "body": [
      "When you book a game, you agree to the game details shown at the time of booking, including price, time, venue, format, capacity, waitlist status, and any club cancellation terms.",
      "A booking is only confirmed when the Book a Dink app or backend marks it as confirmed. Waitlist placement does not guarantee a spot, and waitlist promotions or payment holds may expire.",
      "You are responsible for checking your booking status and notification settings. Notifications are helpful reminders, but delivery is not guaranteed.",
      "Some clubs use Book a Dink-managed cancellation windows and credits. Other clubs use their own club-managed cancellation policy. Where a club-managed policy applies, the club is responsible for deciding and applying that policy unless Book a Dink is legally required to act.",
      "Credits may be issued for eligible cancellations, waitlist replacements, or admin actions. Credits are generally tied to the relevant club, may be non-transferable, and are not redeemable for cash unless Book a Dink or the club states otherwise.",
      "Check the cancellation cut-off before paying. A late cancellation may earn nothing unless another player fills the place under the applicable rules. Leave the waitlist if you cannot attend. Check for a payment deadline after promotion. A pending card charge alone does not secure a place.",
      "Use available credit towards eligible bookings with the issuing club. Check any expiry and balance before booking. A credit cannot replace a refund you are entitled to by law. Ask the club about session changes or manual payments and contact us about a disputed app balance or payment."
    ]
  },
  {
    "title": "6. Paid bookings, subscriptions, and Stripe",
    "body": [
      "Paid bookings and eligible club subscription payments may be processed by Stripe or Stripe Connect. Prices may vary by club, venue, game, membership tier, plan, and payment method.",
      "Book a Dink does not directly store your full card number, CVC, or raw payment credentials. Stripe handles card and payment method details under Stripe terms and policies.",
      "Book a Dink may receive payment status, amount, currency, booking, refund, subscription, customer, connected account, and reconciliation metadata needed to confirm payments, process credits, support disputes, and keep booking and club billing records accurate.",
      "Refunds and credits depend on the applicable game or club policy, payment state, and any rights you have under Australian Consumer Law or other applicable laws.",
      "Check the total and any card fee before confirming. For connected card bookings, Stripe routes the club share to its connected account after the platform fee. Processing fees, refunds, disputes and reserves can affect settlement. Payout timing depends on Stripe checks and the receiving bank. Payments made directly to a club must be reconciled with that club.",
      "Clubs using Connect must accept the applicable Stripe Connected Account Agreement, keep verification and bank details current and authorise us to send the information and instructions needed to collect payments, deduct agreed fees, process refunds and manage disputes. Provide accurate evidence promptly if a payment is challenged."
    ]
  },
  {
    "title": "7. Club subscription plans",
    "body": [
      "Free has no recurring plan charge. Starter and Pro are monthly club plans. Check the price, limits, amount due now and next renewal before confirming. Paid plans renew automatically using the billing customer’s payment method until cancelled. A club plan is separate from player membership or a game fee.",
      "Review the effective date and any prorated charge or credit before changing plans. A lower plan can restrict new activity when you exceed its limits. To stop renewal, use the club subscription controls before the next billing date and check the end date. Paid access normally continues to that date, then Free limits apply. Removing the app does not cancel billing. Contact support if you lose access or a charge looks wrong.",
      "Clubs may pay Book a Dink for subscription plans. Plan limits may affect game limits, member limits, analytics, recurring games, delayed publishing, payments, support, or other features.",
      "Book a Dink may update plans, pricing, and features from time to time with reasonable notice where required. Clubs are responsible for maintaining accurate billing, tax, Stripe Connect, payout, and admin information."
    ]
  },
  {
    "title": "8. User conduct",
    "body": [
      "Use Book a Dink respectfully and lawfully. Do not harass, abuse, discriminate, threaten, stalk, spam, defraud, impersonate another person, create fake accounts, share accounts to evade restrictions, post unlawful content, abuse payments, misuse club admin tools, or attempt to access systems or data you are not authorised to use.",
      "Do not create fake bookings, placeholder players, inflated attendance, duplicate accounts, review manipulation, rating manipulation, waitlist manipulation, credit manipulation, or repeated overlapping bookings that unfairly block other players.",
      "Do not promote competing or off-platform events inside another club chat, feed, or booking flow where that promotion is disruptive, misleading, spammy, or against club rules.",
      "Book a Dink may restrict, suspend, or remove access where needed to protect users, clubs, venues, payments, platform integrity, or legal obligations.",
      "We may end access for serious or repeated breaches. Contact support to challenge a decision. Existing payment, refund and dispute obligations continue after access ends."
    ]
  },
  {
    "title": "9. Platform integrity",
    "body": [
      "Do not scrape, harvest, bulk export, reverse engineer, bypass access controls, use undocumented APIs, resell Book a Dink data, interfere with security, overload the service, or use Book a Dink content or data to train, tune, or inform AI or machine learning models without written permission. This restriction applies only to the extent allowed by law."
    ]
  },
  {
    "title": "10. Chat, posts, comments, and images",
    "body": [
      "You are responsible for content you upload or post, including club chat messages, posts, comments, replies, mentions, images, session results, reviews, reports, and shared media.",
      "Do not post content that is abusive, hateful, threatening, sexually explicit, exploitative, spam, unlawful, misleading, infringing, or intended to harass or harm another person.",
      "You keep ownership of your content, but grant Book a Dink a limited permission to host, store, process, display, reproduce, moderate, and share it as needed to operate, support, secure, and improve the service.",
      "Users may report content, users, or behaviour to Book a Dink or a club admin. Book a Dink may remove content or limit access if it appears unsafe, unlawful, abusive, misleading, infringing, low-quality, inappropriate, or inconsistent with club or platform rules."
    ]
  },
  {
    "title": "11. DUPR and rating information",
    "body": [
      "Players and organisers can supply DUPR details and ratings. A club may require a DUPR account and record results separately. Check with the organiser before playing. External services such as DUPR apply their own terms and privacy policies.",
      "Ratings are shown to help organise games and are not guaranteed to be current, complete, independently verified, or suitable for every session format."
    ]
  },
  {
    "title": "12. Sports risk, venues, and safety",
    "body": [
      "Pickleball and other physical activity involve inherent risks, including injury. You are responsible for deciding whether you are fit to play, inspecting venue conditions, using appropriate equipment, and following venue and club rules.",
      "Book a Dink does not operate, inspect, supervise, or guarantee venues, players, clubs, coaches, organisers, weather conditions, parking, access, facilities, or real-world session safety unless we clearly state otherwise."
    ]
  },
  {
    "title": "13. Dormant or misused clubs",
    "body": [
      "Book a Dink may hide, pause, downgrade, mark inactive, restrict discovery, or remove clubs or listings that repeatedly publish misleading, empty, inactive, spammy, unsafe, infringing, or low-quality information, or that create risk for players, venues, payments, or the platform."
    ]
  },
  {
    "title": "14. Intellectual property",
    "body": [
      "Book a Dink owns its software, design, branding, code, platform data structures, and service content except for content owned by users, clubs, or third parties.",
      "You receive a limited, revocable, non-transferable right to use Book a Dink according to these terms. You must not copy, modify, distribute, sell, or exploit Book a Dink except as allowed by these terms or with written permission."
    ]
  },
  {
    "title": "15. Account deletion",
    "body": [
      "See /account-deletion for instructions. Final confirmation is irreversible. Transfer ownership first to keep a club open. Otherwise you must approve closure. Review future bookings, balances and billing before confirming. Financial, safety and administrative records may remain."
    ]
  },
  {
    "title": "16. Availability and beta changes",
    "body": [
      "Maintenance, security incidents and changes to beta features can interrupt service. We will give reasonable notice of material changes to paid services where practicable and respect existing consumer remedies.",
      "We do not guarantee uninterrupted availability, perfect notifications, error-free bookings, permanent availability of clubs or games, or that every venue, payment provider, app store, or infrastructure provider will remain available."
    ]
  },
  {
    "title": "17. Apple, Google, and app stores",
    "body": [
      "Apple, Google, and other app store providers are not parties to these terms and are not responsible for Book a Dink support, content, bookings, clubs, payments, or claims except where their own terms say otherwise."
    ]
  },
  {
    "title": "18. Consumer guarantees and liability",
    "body": [
      "Nothing in these terms excludes or restricts rights or remedies that cannot lawfully be limited. Australian Consumer Law can require services to be provided with due care and skill, be fit for a disclosed purpose and be supplied within a reasonable time where no time is agreed.",
      "Depending on the failure, you may be entitled to a fix, cancellation, a refund or compensation for reasonably foreseeable loss. Club rules and cancellation windows do not override these rights. Where the law permits, we exclude liability for indirect losses outside our reasonable contemplation."
    ]
  },
  {
    "title": "19. Governing law",
    "body": [
      "These terms are governed by the laws of Western Australia, Australia, unless applicable consumer protection laws require otherwise."
    ]
  },
  {
    "title": "20. Changes to these terms",
    "body": [
      "We will identify revisions by date and version, give reasonable advance notice of material changes where practicable and seek agreement where required. Changes do not remove accrued rights. You can stop using the service and cancel renewal before new pricing applies."
    ]
  },
  {
    "title": "21. Questions and disputes",
    "body": [
      "For a session issue, contact the organiser. For platform issues or help resolving a dispute, email support@bookadink.com with the booking reference, what happened and the outcome you seek. We will investigate and respond. You can also contact your consumer protection agency or use a competent court or tribunal."
    ]
  }
];

export const privacySections: LegalSection[] = [
  {
    "title": "1. Who we are",
    "body": [
      "Brayden Kelly, an Australian sole trader trading as Book a Dink operates this service. Contact support@bookadink.com about your information.",
      "This policy applies to the Book a Dink mobile apps, website, and related services."
    ]
  },
  {
    "title": "2. Account and profile information",
    "body": [
      "Book a Dink may collect account and profile information, such as your name, email, phone number, avatar or profile photo, date of birth or age eligibility information where collected, skill level, DUPR rating, emergency contact information where collected, notification preferences, push notification tokens, club membership status, and club roles or admin permissions.",
      "We use sign-in identifiers and credentials through Supabase Auth, including Apple or Google identifiers when you use those options. Apple sign-in may use a relay address. We can hold an encrypted Apple token for revocation. Without the required sign-in details we cannot create an account or manage bookings.",
      "Tell your emergency contact before giving us their name and phone number. These details are for safety and relevant club support. Please keep them current."
    ]
  },
  {
    "title": "3. Booking, club, and community information",
    "body": [
      "We collect booking, waitlist, waitlist promotion, attendance, cancellation, credit, review, club membership, club admin, and payment metadata needed to operate games, clubs, memberships, credits, subscriptions, support, and audit records.",
      "We may collect content you create or upload, including club chat messages, posts, comments, replies, mentions, images, media, session results, reports, and moderation records.",
      "We may collect device, app, diagnostics, crash, network, IP address, fraud-prevention, and security information needed to keep Book a Dink reliable and secure."
    ]
  },
  {
    "title": "4. Location, search and calendar access",
    "body": [
      "If you add a game to your calendar, we use calendar permissions to find a writable calendar, check or manage entries and save the game title, time, venue and notes. Your calendar provider may sync the event with other devices or people. Check your calendar separately if you delete your account.",
      "Book a Dink may use your device location or a suburb search to show nearby clubs, venues, and games when you choose to use nearby discovery features.",
      "You can decline location access or change it in device settings. Location may be approximate or precise. Map and geocoding services, including Google Maps on Android and Apple services on iOS, may receive search terms, coordinates, IP address and device information to display places or resolve addresses.",
      "If location is unavailable or not allowed, the app falls back to Search your area and lets you enter a suburb.",
      "Clubs and venues may store venue latitude, longitude, suburb, and address information in the database so players can find where games are held."
    ]
  },
  {
    "title": "5. Payments through Stripe and Stripe Connect",
    "body": [
      "Stripe and Stripe Connect process card and payment method details for paid bookings, eligible club subscription payments, refunds, payouts, and related payment operations. Book a Dink does not directly store full card numbers, CVCs, or raw payment credentials.",
      "Book a Dink may store or receive Stripe-related metadata such as payment status, booking identifiers, customer identifiers, connected account identifiers, payment intent identifiers, subscription identifiers, refund identifiers, reconciliation identifiers, price, currency, timestamps, chargeback or dispute information, and payout or settlement status where applicable.",
      "We use payment metadata for booking confirmation, subscriptions, refunds, credits, reconciliation, disputes, accounting, fraud prevention, support, and club operations.",
      "For club payouts Stripe may collect identity documents, business, tax and bank details. We use account and verification status to manage payout eligibility. Stripe also handles data for fraud controls and its own legal obligations."
    ]
  },
  {
    "title": "6. Supabase backend and storage",
    "body": [
      "Book a Dink uses Supabase for backend services including authentication, database records, realtime updates, edge functions, security rules, and storage.",
      "Images and other user-uploaded media may be stored in Supabase Storage and may be visible to clubs, members, or users depending on the feature, club context, and access rules.",
      "Club and feed images are kept in public storage buckets. Treat public image links as shareable. Anyone with a public URL may be able to view or save the file even if the link appeared inside the app."
    ]
  },
  {
    "title": "7. Notifications",
    "body": [
      "If you enable notifications, Book a Dink may use push tokens and notification preferences to send game reminders, booking updates, club chat alerts, membership updates, cancellation notices, waitlist promotions, achievements, payment updates, and other app-related messages.",
      "You can manage notification preferences in the app and operating system settings. Some transactional, safety, or account-related messages may still appear in-app.",
      "Apple Push Notification service and Google Firebase Cloud Messaging handle device tokens and notification content. Previews can appear on a locked screen. Resend handles notification email addresses, message content and delivery events. Use Profile settings for booking emails and push preferences. Account and security emails may still be necessary."
    ]
  },
  {
    "title": "8. Public and club-visible information",
    "body": [
      "Depending on the feature and club or game context, your profile name, avatar, DUPR or skill level, booking status, waitlist status, attendance, reviews, achievements, chat posts, comments, replies, mentions, images, and session results may be visible to clubs, organisers, other players, or members of the relevant community.",
      "Club admins may see information needed to run their club, such as relevant profile, booking, attendance, membership, cancellation, credit, payment-status, contact, role, and admin information.",
      "Approved members can access profiles connected to their club and its games. Players with an active booking can access fellow player profiles. Shared player cards show your name, avatar and rating. In this release candidate, only you can read your birth date through profile settings. Club owners and administrators can see a membership applicant’s email, approved members’ contact and emergency details for club administration and safety, and relevant booking emails and DUPR identifiers. The new restrictions require a database update before release.",
      "A player or organiser can supply partner names, DUPR IDs, ratings or results. For eligible sessions an authorised organiser can export a file with player names, DUPR identifiers, match scores, date, event and location. Ask your club about any separate submission to DUPR or copies it keeps. Opening DUPR takes you to an independent service.",
      "Anyone with a public game or club link, including messaging services generating previews, may see names of clubs and games, venue, time, price, images and availability. Keep personal details out of public descriptions and photos."
    ]
  },
  {
    "title": "9. Launch emails and withdrawal",
    "body": [
      "If you join the website waitlist and tick the launch box, we collect your first name, normalised email, platform choice, source, time, consent version and notification status in Supabase to send availability news for your selection. A temporary keyed network fingerprint limits abuse. The rate-limit table does not store the raw IP address.",
      "Email support@bookadink.com to withdraw or request removal. We may keep a suppression record to respect your choice. Registering again does not override an opt-out. This list is separate from game waitlists, app accounts and general advertising.",
      "We plan to use a restricted Google Sheets report for launch administration. If enabled, it would copy eligible contact and registration details from Supabase for authorised reporting."
    ]
  },
  {
    "title": "10. Sharing with clubs, players, admins, and providers",
    "body": [
      "Book a Dink shares relevant information with clubs and authorised club admins where needed for bookings, attendance, memberships, admin operations, club chat, cancellations, credits, safety, support, payments, and club management.",
      "Other players may see profile or game information needed for bookings, attendance, fair play, chat, reviews, ratings, club participation, and community features.",
      "Book a Dink internal admins may access information where needed for support, safety, fraud prevention, compliance, payment reconciliation, moderation, debugging, and platform operations.",
      "We use service providers such as Supabase, Stripe, Apple, Google, Firebase, notification providers, analytics or crash tools if configured, hosting, email, and other infrastructure providers where needed to run the app, process payments, send notifications, maintain security, or provide support.",
      "We may disclose information where required by law, safety, fraud prevention, disputes, payment issues, chargebacks, platform enforcement, or to protect users, clubs, venues, payments, or Book a Dink.",
      "Firebase Analytics can receive app interactions, installation identifiers and device details to measure feature use. Firebase Crashlytics and Sentry can receive crash traces, errors, app versions, device context and an account identifier to diagnose failures. Reports you send to support may include your account ID and diagnostic details. Website cookie choices do not change native app diagnostics."
    ]
  },
  {
    "title": "11. Sale, ads, and AI training",
    "body": [
      "Book a Dink does not sell personal information. Book a Dink does not currently use third-party advertising networks or track users across other companies apps and websites for advertising.",
      "Book a Dink does not use personal information to train public AI models. We may use de-identified or aggregated operational data for analytics, reliability, product improvement, and business reporting.",
      "If our advertising, tracking, or AI training practices materially change, we will update this policy and any required app store privacy disclosures."
    ]
  },
  {
    "title": "12. Website cookies and preferences",
    "body": [
      "Our website uses essential cookies for Supabase sign-in and to return you to the right service after authentication. Hosting providers such as Vercel can process requested URLs, IP addresses and browser details for delivery, security and troubleshooting.",
      "The website does not currently load optional analytics, advertising, or marketing cookies. Cookie choices are stored in your browser local storage rather than in another cookie, and you can reopen Cookie preferences from any page to change your saved choice.",
      "If optional cookie categories are introduced later, Book a Dink will update this notice and ask for a new choice before those optional cookies load."
    ]
  },
  {
    "title": "13. Security",
    "body": [
      "Book a Dink uses technical and organisational safeguards designed to protect personal information, including encrypted network connections, provider security controls, access controls, and monitoring for reliability and abuse prevention.",
      "No online service can guarantee perfect security. If we become aware of a security issue that affects your information, we will take reasonable steps to respond and notify users or authorities where required by law."
    ]
  },
  {
    "title": "14. Retention and deletion",
    "body": [
      "We keep account and profile information while your account is active or as needed to provide Book a Dink, meet legal or accounting obligations, resolve disputes, prevent abuse, and maintain reliable booking, payment, membership, safety, and audit records.",
      "Booking, payment, audit, fraud-prevention, safety, tax, dispute, chargeback, and club administration records may be retained after account deletion where required or reasonably needed for those purposes.",
      "Deletion processing removes authored reviews and reactions and clears the content of your posts, messages and comments. Thread placeholders, historical identifiers, moderation records and copies in other people’s messages or exports can remain identifiable. Shared or disputed files may require review. Backups can keep earlier copies until rotation. See /account-deletion for the stages and exceptions. Contact us about specific content.",
      "You can request access, correction, or deletion of your account information by contacting support@bookadink.com or visiting /account-deletion."
    ]
  },
  {
    "title": "15. Children",
    "body": [
      "Book a Dink is not directed to children under 16. If you believe a child has provided personal information without appropriate permission, contact us so we can review and take appropriate action."
    ]
  },
  {
    "title": "16. International processing",
    "body": [
      "We run the business in Australia. Our primary Supabase database is in Mumbai, India. Hosting, authentication, payment, email, mapping, notification and diagnostic providers may process or access information overseas, including in the United States. Locations vary by provider and service. Overseas privacy laws may differ from Australian laws."
    ]
  },
  {
    "title": "17. Access, correction and complaints",
    "body": [
      "Edit profile and contact details in the app or email support@bookadink.com for access, correction or a privacy complaint. Describe the record or incident and what you would like us to do. We may verify your identity and ask for relevant details. We will investigate, explain our response and give reasons for any refusal where required.",
      "If you are dissatisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au to check whether it can consider your complaint."
    ]
  },
  {
    "title": "18. Contact",
    "body": [
      "Questions or privacy requests can be sent to support@bookadink.com."
    ]
  }
];

export const accountDeletionSections: LegalSection[] = [
  {
    "title": "Delete in the iPhone or Android app",
    "body": [
      "Open Profile and tap the pencil (Edit profile). On iPhone, scroll below Sign Out. On Android, look under Legal & Support. Choose Delete Account.",
      "Read the preview of bookings and clubs. Resolve ownership choices, select Permanently Delete Account and confirm Delete Account only if you are sure. If circumstances change, review the refreshed details before confirming."
    ]
  },
  {
    "title": "Request deletion without the app",
    "body": [
      "Email support@bookadink.com with the subject “Account deletion request”. Use your account email if possible and ask to delete your Book a Dink account and associated data. No app or website sign-in is needed to start. If you lost access or used Apple private relay, tell us so we can arrange verification.",
      "We need to verify identity and confirm any club decisions before acting. Never send a password, login code or card details. Sending an email alone does not close the account or stop billing."
    ]
  },
  {
    "title": "Before you confirm",
    "body": [
      "To keep a club open, transfer ownership in Club Settings first and refresh the preview. Otherwise you must explicitly approve closure of each remaining club. Closure affects other members and future sessions.",
      "Check your subscriptions. Billing and payment methods do not transfer to a new owner. Cancel renewal separately before the next charge if it is approaching. Processing includes checking that renewals you fund stop at the end of the paid period. The successor needs their own plan to continue paid features."
    ]
  },
  {
    "title": "When access ends",
    "body": [
      "Final confirmation is irreversible. We block account access and revoke sessions and push registrations. Uninstalling the app does none of these things. A submitted request does not mean all data has been removed. Automatic processing has not been verified for this preview. Do not use a real account to test deletion.",
      "Your email and Apple login cannot be reused for at least 14 days after confirmation. This is not a recovery period. Release also depends on completed checks and cleanup. A new account starts without your old history.",
      "We seek to revoke saved Apple authorisation. For older accounts without a saved token, also stop using Sign in with Apple for Book a Dink in your Apple Account settings."
    ]
  },
  {
    "title": "Bookings, refunds and credits",
    "body": [
      "Processing cancels future participation and future games of closing clubs. Check urgent bookings with the organiser. Normal refund eligibility still applies, including cut-offs assessed at confirmation and any replacement requirement. A card refund is limited to the eligible card-funded amount, subject to your legal rights.",
      "Unused credits, mixed payments and payments outside the app may require individual review. Credits do not automatically become cash. Keep your receipts and contact support about outstanding amounts."
    ]
  },
  {
    "title": "What is removed and what stays",
    "body": [
      "During cleanup we replace the profile name and email, clear phone, birth date, emergency contact, avatar link and DUPR profile details, remove notification preferences and drop ordinary memberships. At final release the authentication service obscures login identifiers and retains the old internal ID.",
      "Booking, attendance, ownership, credit, payment, refund, tax, dispute, moderation, security and audit records may remain for reconciliation, legal obligations and operational history. Cleanup removes your reviews and reactions and replaces your chat, post and comment content with placeholders to preserve other people’s replies. Personal feed images and avatars are checked for removal. Shared files, results, reports and copies kept by others can remain identifiable. Contact us about specific content. Copies saved by others and provider backups may persist. Launch email preferences are separate."
    ]
  },
  {
    "title": "Timing and help",
    "body": [
      "Processing can take longer than 14 days while we wait for a game, refund, billing check, technical retry or manual review. There is no guaranteed completion date. For status, completion confirmation or help with a delayed request, contact support@bookadink.com. The operator is Brayden Kelly, an Australian sole trader trading as Book a Dink."
    ]
  }
];
