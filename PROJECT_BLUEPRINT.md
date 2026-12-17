# IKRAM BIM LIBRARY
## MASTER WEBSITE BLUEPRINT V1.0

**Project:** IKRAM BIM LIBRARY  
**Organisation:** IKRAM WORK SDN. BHD.  
**Platform Type:** BIM Resource & Revit Family Download Portal  
**Document Status:** Initial Development Blueprint

---

# 1. PROJECT OVERVIEW

IKRAM BIM LIBRARY is a centralised online platform designed to provide users with convenient access to Revit Families developed and maintained by IKRAM WORK SDN. BHD.

The platform allows users to browse, search, preview, and download Revit Families in RFA and RVT formats.

The system will incorporate user authentication, download tracking, automated email notifications and an administration dashboard.

### Main Objectives

1. Centralise all Revit Families in one platform.
2. Provide convenient access to BIM resources.
3. Allow users to download RFA and RVT files.
4. Identify users who download company BIM resources.
5. Monitor download activities and popular Revit Families.
6. Provide an efficient platform for managing BIM assets.

# 2. SYSTEM CONFIGURATION

| Component | Selected Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Website Hosting | GitHub Pages |
| Source Code Management | GitHub |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Google Login | Google OAuth |
| Microsoft Login | Microsoft OAuth |
| File Storage | Microsoft OneDrive |
| Backend Functions | Supabase Edge Functions |
| Email Notification | Resend |
| Admin Dashboard | Custom web interface |

# 3. WEBSITE STRUCTURE

The website will consist of the following sections:

### 3.1 Homepage
- IKRAM BIM LIBRARY branding.
- Main navigation.
- Search bar.
- Featured Revit Families.
- Family category overview.
- Total available families.
- Total registered users.
- Total downloads.

### 3.2 Browse Families
- Complete Revit Family catalogue.
- Search by family name or ID.
- Filter by category.
- Sort alphabetically or by latest update.
- Display family preview images.
- Display availability of RFA and RVT formats.

### 3.3 Family Details
Each family should contain:
- Family ID.
- Family name.
- Category.
- Description.
- Preview image.
- Revit compatibility/version information, where available.
- Last updated date.
- Available file formats.
- Download options.

### 3.4 User Authentication
Users must authenticate before downloading.

Supported authentication:
- Continue with Google.
- Continue with Microsoft.

Users should not need a separate IKRAM BIM LIBRARY password.

### 3.5 Download Centre
- Download RFA.
- Download RVT.
- Display available formats.
- Display file information.
- Record download activity.

### 3.6 Admin Dashboard
Admin-only access.

Functions:
- View registered users.
- View download history.
- Manage Revit Families.
- Add new families.
- Edit family information.
- Upload or replace files.
- Publish or unpublish families.
- View download statistics.
- Export download reports.

# 4. USER AUTHENTICATION SYSTEM

Authentication will be managed through Supabase Auth.

### User Registration Information

| Field | Description |
|---|---|
| User ID | Unique system identifier |
| Full Name | User's registered name |
| Email | User's verified email |
| Provider | Google or Microsoft |
| Registration Date | Account creation date |
| Last Sign-in | Last login timestamp |

### Authentication Workflow

1. User visits IKRAM BIM LIBRARY.
2. User selects Google or Microsoft sign-in.
3. Supabase verifies authentication.
4. User profile is created or retrieved.
5. User gains access to the library.
6. User can browse and download available Revit Families.

# 5. DOWNLOAD TRACKING SYSTEM

Every download request must be recorded in the database.

### Required Download Information

| Field | Description |
|---|---|
| Download ID | Unique download record |
| User ID | Authenticated user |
| User Name | User's name |
| User Email | User's email |
| Family ID | Downloaded family identifier |
| Family Name | Downloaded family |
| Category | Family category |
| File Format | RFA or RVT |
| Download Timestamp | Date and time |
| Event Status | Requested, completed or failed |

The system must distinguish between a download request and a confirmed successful file transfer.

Where possible, use a secure backend download gateway to record successful transfers rather than relying solely on a button click.

# 6. AUTOMATED EMAIL NOTIFICATION

### Notification Configuration

| Setting | Configuration |
|---|---|
| Recipient | Admin's personal email |
| Notification Frequency | Instant |
| Trigger | New download event |
| Email Service | Resend |
| Processing | Supabase Edge Functions |

### Email Notification Content

**Subject:** IKRAM BIM LIBRARY – New Download Activity

The notification should contain:

- User's full name.
- User's email.
- Authentication provider.
- Family name.
- Family category.
- File format.
- Download date.
- Download time.
- Download event status.

Email notifications should be sent only after the corresponding download event has been successfully recorded.

The admin email address will be configured securely during deployment.

# 7. DATABASE STRUCTURE

The database will use Supabase PostgreSQL.

### Table 1: profiles

Stores user profile information.

Fields:
- id
- full_name
- email
- auth_provider
- created_at
- last_sign_in_at

### Table 2: families

Stores Revit Family information.

Fields:
- id
- family_code
- family_name
- category
- description
- preview_image_url
- version
- status
- created_at
- updated_at

### Table 3: family_files

Stores references to actual files in OneDrive.

Fields:
- id
- family_id
- file_format
- file_name
- file_size
- onedrive_item_id
- version
- availability_status

### Table 4: download_logs

Stores download activities.

Fields:
- id
- user_id
- family_id
- family_file_id
- file_format
- event_status
- requested_at
- completed_at

### Table 5: admin_users

Stores authorised administrator roles.

Fields:
- id
- user_id
- role
- created_at

# 8. SYSTEM SECURITY

Security is a critical requirement.

The implementation must include:

1. Supabase Row Level Security (RLS).
2. Users can only access and update their own profiles.
3. Download records cannot be modified by ordinary users.
4. Admin access must be separately authorised.
5. Service-role keys must never appear in frontend code.
6. OneDrive credentials must be securely stored.
7. Download requests must be validated by the backend.
8. Microsoft and Google OAuth redirect URLs must be configured correctly.
9. Rate limiting and abuse protection should be implemented.
10. A privacy notice must explain the collection and use of user information.

Public access applies to browsing the website, not anonymous file downloading.

# 9. ONEDRIVE INTEGRATION

Microsoft OneDrive will remain the main storage location for Revit Family files.

The website should not store large RFA or RVT files directly in GitHub.

### File Management Workflow

1. Admin uploads or maintains files in OneDrive.
2. The system stores the corresponding file references.
3. The website retrieves file metadata.
4. An authenticated user requests a download.
5. Backend validates the user's access.
6. Backend retrieves or generates an authorised download link.
7. Download activity is recorded.
8. Admin receives an email notification.

For secure downloads, evaluate Microsoft Graph API and an authenticated backend download gateway. Avoid exposing permanent unrestricted OneDrive links if access control is required.

# 10. WEBSITE DESIGN REQUIREMENTS

Design direction:

- Professional.
- Premium.
- Modern.
- Technical.
- BIM and engineering-oriented.
- Responsive desktop and mobile interface.

Suggested visual identity:

- Primary colour: Navy Blue.
- Secondary colour: Steel Blue.
- Background: White / Light Grey.
- Accent: Cyan or Electric Blue.
- Typography: Modern sans-serif.

The website should feel like a professional BIM resource platform rather than a basic file-sharing website.

# 11. DEVELOPMENT ROADMAP

### Phase 1 – Website Foundation
- Create GitHub repository.
- Develop homepage.
- Develop navigation.
- Build Revit Family catalogue.
- Build search and filter functionality.

### Phase 2 – Authentication
- Configure Supabase.
- Integrate Google OAuth.
- Integrate Microsoft OAuth.
- Create user profiles.
- Implement protected download access.

### Phase 3 – Database
- Create database tables.
- Import existing Revit Family records.
- Connect catalogue to Supabase.
- Validate family metadata.

### Phase 4 – OneDrive Integration
- Connect OneDrive.
- Map RFA and RVT files.
- Develop secure download workflow.
- Test file downloads.

### Phase 5 – Download Tracking
- Record user activity.
- Implement download status tracking.
- Develop activity history.
- Test database permissions.

### Phase 6 – Email Automation
- Configure Resend.
- Configure admin email.
- Implement real-time notifications.
- Test successful and failed download events.

### Phase 7 – Admin Dashboard
- Develop admin interface.
- User management.
- Family management.
- Download analytics.
- CSV export.

### Phase 8 – Testing and Deployment
- Test Google login.
- Test Microsoft login.
- Test RFA and RVT downloads.
- Test email delivery.
- Test access permissions.
- Test responsive interface.
- Deploy production website.

# 12. ACCEPTANCE CRITERIA

The project will be considered ready for launch when:

- Public users can access the website.
- Google sign-in works.
- Microsoft sign-in works.
- Authenticated users can browse the catalogue.
- Users can download available RFA files.
- Users can download available RVT files.
- Download events are recorded accurately.
- Admin receives instant email notifications.
- Admin can view download history.
- Admin can manage published Revit Families.
- Database and file access are properly secured.
- Website works on desktop and mobile.

# 13. PROJECT DEVELOPMENT PRINCIPLES

All development must follow these principles:

1. Maintain a single source of truth through GitHub.
2. Avoid unnecessary changes to working features.
3. Develop in clearly defined phases.
4. Test every major feature before proceeding.
5. Never expose confidential credentials.
6. Maintain consistent naming conventions.
7. Document important architecture decisions.
8. Ensure ChatGPT and Claude AI follow this blueprint.
9. Keep the website scalable for future expansion.

---

**END OF MASTER WEBSITE BLUEPRINT V1.0**

**Project Vision:**

"To establish IKRAM BIM LIBRARY as a centralised digital platform for accessing, managing and distributing BIM resources efficiently."
