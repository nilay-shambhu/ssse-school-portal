# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Project Name
Sanskar Samruddhi School of Excellence — Official School Website & Admin Portal

**Version:** 1.1  
**Status:** Design-Approved Specification (Ready for Implementation)  
**Platform:** Responsive Web Application (Desktop 12-col, Tablet 8-col, Mobile 4-col)  
**Primary Language:** English

---

## 1. Project Overview

### 1.1 Purpose & Objective
Build a complete, professional, responsive, and production-capable full-stack web application for **Sanskar Samruddhi School of Excellence**. The application serves students, parents, teachers, prospective families, and authorised school administrators—not as static mockups, but as an operational web system with a React frontend, Node.js/Express REST API backend, MongoDB Atlas database, authentication, role-based access control, and administrative workflows.

### 1.2 School Brand Identity & Design System
- **School Name:** Sanskar Samruddhi School of Excellence
- **Tagline:** Where Learning is a Joy
- **Logo:** Preserve the original tree-growing-from-two-supporting-hands emblem (green leaves, brown trunk) without redrawing, stretching, distorting, or arbitrarily recolouring it.
- **Design Direction:** Organic Academic Elegance (warm cream canvas, botanical greens, rounded cards, warm diffused shadows, generous whitespace; avoid generic corporate SaaS styling).
- **Color Palette:**
  - Primary Green: `#65B45F`
  - Leaf Green: `#A5C94E`
  - Dark Green: `#357D48`
  - Tree Brown: `#65432F`
  - Warm Cream: `#F8F8F2`
  - White: `#FFFFFF`
  - Light Green: `#EFF6E9`
  - Charcoal: `#292D27`
- **Typography:**
  - Headings: `Playfair Display`
  - Body & UI Controls: `Plus Jakarta Sans`

### 1.3 Content Accuracy & Placeholder Policy
- Never invent official school affiliations, certifications, awards, statistics, policies, addresses, phone numbers, email addresses, fee amounts, or dates.
- Unverified sample details from design prototypes (such as placeholder addresses, phone numbers, email addresses, library volume counts, or pass percentages) must remain clearly marked as editable placeholders until verified with the school prior to production launch.

---

## 2. Target Users & Roles

1. **Students:** Access class/exam/test timetables, submit student service and leave requests, download forms, and securely view their own private examination results.
2. **Parents:** View announcements, academic and PTM schedules, admission guidelines, campus contact info, and student service portals.
3. **Prospective Students & Parents:** Explore school philosophy, leadership, campus facilities, events gallery, admission requirements, and submit online admission applications.
4. **Administrators & Authorised Staff:** Authenticate into the Admin Portal to review admission applications, process student service requests, update application/request statuses, record internal remarks, and manage academic content according to assigned roles (`Super Administrator`, `School Administrator`, `Admission Staff`, `Teacher` — exact role matrix to be confirmed with the school).

---

## 3. Website Navigation & 12-Page Architecture

### 3.1 Public Website (9 Approved Designs)
Main navigation: **Home**, **Students** (dropdown), **Timetable** (dropdown), **Results** (dropdown), **Admission** (dropdown), **About Us**, **Contact Us**, plus **Apply for Admission** CTA.

1. **Homepage:** Hero introduction, quick-access cards (Students, Timetable, Results, Admission), latest announcements, recent events gallery preview, About Us summary, faculty/leadership highlights, admissions CTA, and contact/campus overview.
2. **Student Services & Records:** Directory and online request portal for Duplicate SSC Marksheet Request, Duplicate HSC Marksheet Request, Duplicate Leaving Certificate Request, SSC/HSC School Leave Form, General Leave Request, and Downloadable Forms repository, plus request tracking confirmation. Submitting an online request logs a tracking ID and does not itself constitute issuance of an official certificate.
3. **Timetable & Schedules:** Interactive tabs/views for Standard-wise Weekly Class Timetable (Standards 1–12 with wing/division filters), Examination Timetable, Weekly / Practice Tests, Parents Meetings (PTM), and official schedule circulars.
4. **Student Results Portal:** Private, authenticated results access portal (student login, result view/download preview, examination categories, step-by-step instructions, and privacy guidelines). Public lists of student marksheets must never be displayed, and unapproved default DOB passwords or biometric reset claims must not be included.
5. **Online Admission Form:** Multi-step admission application form (Student Info, Parent/Guardian Details, Academic Record & Grade Selection, Document Uploads, Consent & Submission) with validation, draft/reference tracking, and submission confirmation.
6. **Admission Requirements & Guidelines:** Age cut-off & eligibility matrix, stage-wise mandatory documentation checklist, 5-step admission procedure, indicative fee framework with regulatory disclosure placeholder, and FAQs.
7. **About Us & Institutional Leadership:** Institutional overview, heritage/philosophy, mission, vision, core values, leadership desk messages, campus infrastructure, and milestones (with unverified claims marked as editable placeholders).
8. **Events & Life at Campus Gallery:** Upcoming calendar spotlight, filterable campus life photo gallery with lightbox preview, annual publications/yearbook archive, and event inquiry form.
9. **Contact Us & Campus Directions:** Campus directory cards, visiting hours, online institutional enquiry form, campus map/transit directions, and departmental contact directory.

### 3.2 Admin Portal (3 Approved Designs)
Accessible only to authenticated, authorised staff:
1. **Admin Portal Login & Authentication:** Split-screen staff login with empty default credential fields (no hardcoded credentials), academic wing selector, password visibility toggle, credential recovery workflow, and honest role-based access notice.
2. **Executive Operations Dashboard:** Welcome banner, responsive KPI cards (Total Students, Intake Demand, Pending Review, Student Services, Approved Seats, Faculty & Staff), Admissions Intake Funnel, Stream & Grade Influx, Recent Admission Applications Queue, Pending Student Services & Requisitions, Secretariat Activity Log, and Upcoming Institutional Milestones.
3. **Student Admissions & Requests Desk:** Operational workspace with metric strip, tabbed switch between **Admission Applications** and **Student Services & Requests**, Split Detail View / Full Table View toggle, search and grade/status filters, Application Dossier inspector panel (student profile, guardian details, document audit checklist, committee notes, status actions), and Student Services requisition queues/table.

**Scope Boundary:** `Student Records` and `Settings` links in the Admin sidebar remain clearly marked as **Future Phase** and must not be presented as live modules.

---

## 4. Technology Stack

- **Frontend (`client/`):** React.js, Vite, Tailwind CSS, React Router, Axios/Fetch API
- **Backend (`server/`):** Node.js, Express.js, RESTful API architecture, Mongoose ODM
- **Database:** MongoDB Atlas
- **File Storage:** Cloudinary (or equivalent secure object storage) with file metadata and URLs stored in MongoDB
- **UI Design Reference:** Google Stitch exports (`DESIGN.md` + 12 page HTML/screenshot references)
- **Development & Deployment:** Google Antigravity, Git & GitHub, Vercel (frontend) / Render (backend)

---

## 5. Database Design (MongoDB Atlas Collections)

All collections include `createdAt` and `updatedAt` timestamps, Mongoose schema validation, and appropriate indexes:
- `admins`: Staff accounts, hashed passwords, assigned roles, department, active status
- `students`: Student profile, admission/G.R. number, standard, division, guardian contact
- `teachers`: Faculty name, designation, department, qualifications, photo URL, visibility flag
- `announcements`: Title, category, summary, publish date, status, author reference
- `events`: Title, category, event date, venue, description, image URLs, publish status
- `timetables`: Standard (1–12), division, term, weekly period/subject/teacher matrix
- `examinations`: Exam title, standard, subject code/name, date, time, reporting time, hall, instructions
- `results`: Student reference, academic year, standard, division, exam name, subject-wise theory/internal marks, total, percentage, grade, pass/fail status, `isPublished` flag
- `studentRequests`: Unique `requestId`, request type, student/guardian info, academic year, reason, uploaded document metadata, status (`Submitted`, `Under Review`, `Approved`, `Rejected`, `Completed`), admin remarks
- `admissions`: Unique `applicationId`, session, applying standard/stream, student details, parent/guardian details, previous school record, uploaded document metadata, status, admin remarks
- `careers`: Job title, department, eligibility, description, instructions, deadline, active status
- `contactMessages`: Sender name, email, phone, inquiry type, standard of interest, preferred response mode, subject, message, status

---

## 6. Security & Privacy Requirements

1. **Private Student Results:** Student marksheets are strictly private; endpoints require valid student authentication and return only the authenticated student's own published results. Disable search-engine indexing on result views.
2. **Authentication & RBAC:** Implement JWT-based authentication with secure HTTP-only cookie or token handling, `bcrypt` password hashing, logout invalidation/handling, and role-based access control middleware on all protected routes.
3. **API & Input Hardening:** Enforce server-side validation on all forms and API payloads, rate limiting on login/auth and public submission endpoints, Helmet/CORS security headers, sanitized error responses, and environment variables (`.env`, excluded via `.gitignore`) for all secrets.
4. **Secure File Uploads:** Validate file extensions and MIME types (PDF, JPG, JPEG, PNG), enforce a 5 MB maximum file size limit, sanitize filenames, require proper authorization, and store files in Cloudinary with metadata in MongoDB.
5. **Identity Data Minimization:** Do not require or store full Aadhaar numbers unless strictly mandated; prefer masked identification or alternative identity/address proofs.

---

## 7. Implementation Roadmap

- **Phase 1 — Design Completion & PRD:** Finalize `PRD.md` and import the 12 approved Google Stitch design exports into `design_references/` (Complete).
- **Phase 2 — Frontend Implementation (`client/`):** Scaffold React + Vite + Tailwind CSS with the shared Organic Academic Elegance design tokens, preserved tree-in-hands logo, common responsive header/dropdowns/footer, all 9 public pages, and all 3 Admin Portal views.
- **Phase 3 — Backend & Database (`server/`):** Configure Node.js + Express, connect MongoDB Atlas, build Mongoose models, JWT auth + RBAC, file upload pipeline, and REST APIs for admissions, student requests, results, timetables, announcements, events, and contact enquiries.
- **Phase 4 — Integration, Testing & Deployment:** Connect frontend to backend APIs, verify desktop/tablet/mobile responsiveness, test authentication/permissions/results privacy and form submissions, deploy backend and frontend with HTTPS, and replace placeholder school data with verified school details before launch.
