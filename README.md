# Virexa — Project 16

## User Dashboard + History + Favorites + Saved Work

Project 16 builds the account workspace on top of Project 15 Supabase authentication.

### Added
- Real per-user tool history
- Favorite tools with one-click toggle
- Saved work records
- Dashboard tabs: Overview, History, Favorites, Saved, Profile
- Profile display-name editing
- Supabase Row Level Security for account data
- LocalStorage fallback for development/offline UI when Supabase tables are unavailable
- New dashboard statistics and recent activity cards

### Supabase
Run `supabase/schema.sql` in Supabase SQL Editor. It creates:
- `profiles`
- `tool_history`
- `favorites`
- `saved_work`

Project 15 authentication and the Virexa logo are preserved.

### Run
```bash
npm install
npm run dev
```
