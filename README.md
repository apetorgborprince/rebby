# Rebecca LMS V2.2 — Administration Loading Fix

This build fixes the Administration page staying on “Loading database records…”.

The issue was a missing `adminUsers()` function in the previous V2.1 package. The Supabase database was not deleted.

IMPORTANT: copy your working `config.js` (the one containing your Supabase publishable key) into this folder before opening `index.html`.


## V2.3 Module + Lesson Authoring

This build adds:
- Module descriptions
- Module listing
- Lesson creation
- Lesson types: lesson, practical, activity, job aid, video
- Lesson objectives, duration, content and optional resource URL
- Lesson ordering
- Published/Draft/Archived lesson status in the database schema

### Required one-time database step
Before using lesson authoring, run `V2_3_LESSONS_MIGRATION.sql` once in the REBECCA Supabase SQL Editor.

The migration only creates the new `lessons` table, RLS policies and an index. It does not drop or recreate existing LMS tables.


## V2.4 Profile & Security

Added an Admin **Profile & Security** area:
- Change display name
- Change email through Supabase Auth
- Update the `profiles` email/name record
- Change password through Supabase Auth
- Password confirmation and 12-character minimum
- Confirmation notice for email changes

Only the currently authenticated user can change their own account through this screen.
