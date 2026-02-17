# HVAC Website Construction Mandate: KB Plumbing & HVAC

**CRITICAL INSTRUCTION - READ BEFORE PROCEEDING**
Before writing a single line of code or generating any project files, you must read and strictly internalize the Anthropic Frontend Design Skill located at:
`skills/skills/frontend-design/SKILL.md`
on the main branch of the anthropics/skills GitHub repository. This file is the absolute design law for this project.

---

## 1. Project Overview & Vision
**Client:** KB Plumbing & HVAC (Owner: Keith)
**Type:** High-Conversion Local Service Business Website
**Design Philosophy:** "Industrial Precision meets Modern Convenience."

You are building a site that instantly establishes trust, communicates urgency, and removes friction. The aesthetic should not look like a generic contractor template. Instead, draw inspiration from modern fintech or tech-enabled service startups (like Uber or DoorDash) but applied to the home services industry.

**Emotional Tone:** Competent, Transparent, Rapid, and Neighborly.
**Key Objective:** The user has a problem (leaking pipe, broken AC, freezing house). The site must visually say, "We have the solution, and we are on our way," within 3 seconds of loading.

---

## 2. Tech Stack (Non-Negotiable)
* **Core:** React 18+ with Vite
* **Language:** TypeScript (Strict Mode enabled)
* **Styling:** Tailwind CSS (v3.4+)
* **Animation:** Framer Motion (for all interactions, transitions, and reveals)

---

## 3. File & Folder Architecture
Structure the application to scale.
* `src/assets`: Images, localized SVGs.
* `src/components/core`: Reusable UI atoms (Buttons, Inputs, Cards, Modals).
* `src/components/sections`: Full page sections (Hero, Testimonials, FAQ).
* `src/components/layout`: Navbar, Footer, MobileStickyNav.
* `src/hooks`: Custom hooks (useScrollPosition, useMediaQuery).
* `src/lib`: `utils.ts` (Tailwind merge), constants (phone numbers, addresses).
* `src/styles`: Global CSS, Tailwind config.

---

## 4. Design System Specification

### Color Palette
* **Primary (Trust Navy):** `#0F172A` (Slate 900) - Used for headers, footer, primary text.
* **Secondary (Cooling Cyan):** `#06B6D4` (Cyan 500) - Used for icons, subheads, "Cooling" accents.
* **Accent (Emergency Orange):** `#F97316` (Orange 500) - STRICTLY for CTAs and "Heating" accents. High contrast for conversion.
* **Neutral:** `#F8FAFC` (Slate 50) - Backgrounds.
* **Success Green:** `#10B981` - For "Licensed & Insured" badges and review stars.

### Typography
* **Headings:** `Outfit` (Google Font). Bold, geometric, modern.
* **Body:** `Inter` (Google Font). Highly legible at small sizes.
* **Lead/Hero Text:** Tight tracking, high contrast.

### UI Effects
* **Shadows:** Soft, diffuse shadows (`shadow-lg` in Tailwind) for service cards to lift them off the page.
* **Borders:** Subtle 1px borders on inputs with focus rings matching the Secondary color.
* **Radius:** `rounded-xl` for cards, `rounded-full` for buttons.

---

## 5. Component Breakdown & Conversion Elements

### A. Global Elements
* **Sticky Header:** Logo (left), Nav Links (center), "24/7 Emergency Service" Badge (right), Big Orange "Call Now" Button.
* **Mobile Sticky Footer (CRITICAL):** A fixed bar at the bottom on mobile devices only. Split 50/50: Left button "Book Online" (Blue), Right button "Call Keith" (Orange).

### B. Core Components
* **LeadCaptureForm:** A high-contrast card component. Fields: Name, Phone, Issue Type (Dropdown: Plumbing, AC, Heating), Zip Code. Submit Button: "Get My Free Quote."
* **TrustBadge:** A row component displaying: "Licensed & Insured," "5-Star Google Rated," "20+ Years Experience."
* **ServiceCard:** Icon at top, Title, short description, hover state = scales up 1.02x + border color change.
* **ReviewCarousel:** Horizontal scroll of Google Reviews. Must show real star icons and verify badge.

---

## 6. Page-by-Page Layout Specification (Homepage)

### Section 1: The High-Conversion Hero
* **Layout:** Split layout (Desktop).
* **Left Side (Copy):** Headline: "Trusted Plumbing & HVAC in [City] — Done Right the First Time." Subhead: "Fast repairs, fair pricing, and Keith’s personal guarantee. Same-day service available."
* **Right Side (Visual):** A high-quality cutout image of a technician (representing Keith) standing confidently next to a branded van, OR a happy family in a comfortable home.
* **Overlay:** The **LeadCaptureForm** must float over the bottom right of the hero image (desktop) or appear immediately below the headline (mobile).
* **Tech:** Use `Framer Motion` to slide the form up from the bottom (+20px y-axis) on load.

### Section 2: The Trust Bar
* **Content:** Logos of brands serviced (Carrier, Trane, Rheem, Kohler) + Badges (BBB A+, Local Chamber of Commerce).
* **Style:** Greyscale logos that gain color on hover.

### Section 3: "Our Services" Grid
* **Layout:** 3-column grid.
* **Cards:** 1. Emergency Repairs (Red icon), 2. AC Installation (Cyan icon), 3. Heating Maintenance (Orange icon), 4. Drain Cleaning, 5. Water Heaters, 6. Leak Detection.
* **Interaction:** Staggered fade-in animation as the user scrolls into view.

### Section 4: "Why Choose KB?" (The Keith Factor)
* **Layout:** Image Left (Keith working or shaking hands), Text Right.
* **Content:** "Meet Keith. Not a Franchise." emphasizing local ownership vs. big corporate chains.
* **List:** Checkmarks for "Upfront Pricing," "No Hidden Fees," "Respectful of Your Home (Booties worn always)."

### Section 5: Social Proof / Reviews
* **Layout:** "What Your Neighbors Are Saying."
* **Component:** Infinite scroll marquee of 5-star reviews.
* **Schema:** Inject JSON-LD Schema markup for LocalBusiness here.

### Section 6: FAQ (Accordion)
* **Questions:** "Do you offer financing?", "How fast can you get here?", "Is there a warranty?"
* **Interaction:** Smooth height expansion using Framer Motion `AnimatePresence`.

### Section 7: Footer
* **Content:** Address, Phone, Email, Service Areas list, Links to Privacy Policy.
* **Final CTA:** "Don't sleep in the heat. Call us now."

---

## 7. Animation & Motion Design
* **Hero Load:** Text staggers in from left. Form slides up.
* **Scroll Reveal:** All sections use `whileInView` with a `viewport={{ once: true, amount: 0.2 }}`. Use a subtle `y: 20, opacity: 0` to `y: 0, opacity: 1` transition.
* **Buttons:** `whileHover={{ scale: 1.05 }}` and `whileTap={{ scale: 0.95 }}`. This tactile feedback is crucial for feeling "responsive."
* **Phone Numbers:** On mobile, the phone number should pulse gently (scale 1.0 to 1.02) every 5 seconds to draw the eye.

---

## 8. Responsive Design Requirements
* **Mobile First:** Design the mobile layout first. The form in the hero must not be pushed too far down.
* **Touch Targets:** All buttons and inputs must be at least 44px height.
* **Navigation:** Hamburger menu on mobile. Full row on desktop.
* **Typography:** Scale down H1 from `text-5xl` (desktop) to `text-3xl` (mobile) to prevent wrapping issues.

---

## 9. Additional Libraries & Justification
1.  **`lucide-react`**: For crisp, modern iconography (Thermometer, Wrench, Droplet, Phone).
2.  **`react-hook-form` + `zod`**: To manage the lead capture form with strict validation (e.g., ensuring a valid phone number is entered).
3.  **`framer-motion`**: As requested, for all animation.
4.  **`react-scroll`**: For smooth scrolling to the "Contact" section when clicking nav links.
5.  **`clsx` & `tailwind-merge`**: For conditional class logic without conflicts.

---

## 10. Stretch Goals & Polish Details
* **Glassmorphism:** Apply a subtle `backdrop-blur-md` and `bg-white/90` to the sticky header and the lead capture form to make them feel premium and distinct from the background.
* **Input Masking:** Auto-format phone numbers as the user types `(555) 123-4567`.
* **Urgency Banner:** A thin dismissal banner at the very top: "🔥 Heat Wave Alert: Priority scheduling available for AC repairs today."
* **Micro-interactions:** When hovering over the "Plumbing" service card, animate a small water droplet falling. When hovering "HVAC," animate a fan spin.

---

## EXECUTION
Generate the codebase. Start by setting up the project structure, then build the Design System (Tailwind config), then the Components, and finally assemble the Page. Ensure the code is production-ready, strictly typed, and visually matches the "Premium Service" aesthetic described above.