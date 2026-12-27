-- 003_add_sector_segments_rollback.sql
-- Purpose: Cleanly roll back 003_add_sector_segments.sql.
-- WARNING: Drops sector_segments and all rows stored inside it.

DROP TABLE IF EXISTS sector_segments;
