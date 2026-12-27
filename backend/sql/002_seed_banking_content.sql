-- 002_seed_banking_content.sql
-- Purpose: Idempotent seed for verified Banking & Finance metrics, milestones,
--          and FY26 listed bank profiles.
-- Requires: 001_extend_sector_content.sql executed first.

INSERT INTO sector_metrics (
    sector_slug, metric_group, metric_key, label, value_numeric, unit,
    reporting_period, data_classification, source_label, source_url, verified_date, note
) VALUES
    ('banking-finance', 'rbi_policy', 'repo_rate', 'RBI Repo Rate', '6.00', '%', 'Dec 2026 MPC', 'official_historical', 'RBI MPC Statement', 'https://www.rbi.org.in/', '2026-12-27', '+50 bps in Dec 2026 MPC; Calibrated Tightening'),
    ('banking-finance', 'rbi_policy', 'sdf_rate', 'Standing Deposit Facility (SDF)', '5.75', '%', 'Dec 2026 MPC', 'official_historical', 'RBI MPC Statement', 'https://www.rbi.org.in/', '2026-12-27', 'Policy corridor floor'),
    ('banking-finance', 'rbi_policy', 'msf_rate', 'Marginal Standing Facility (MSF)', '6.25', '%', 'Dec 2026 MPC', 'official_historical', 'RBI MPC Statement', 'https://www.rbi.org.in/', '2026-12-27', 'Policy corridor ceiling'),
    ('banking-finance', 'rbi_policy', 'crr', 'Cash Reserve Ratio (CRR)', '3.00', '%', 'Dec 2026 MPC', 'official_historical', 'RBI MPC Statement', 'https://www.rbi.org.in/', '2026-12-27', 'Zero-interest cash reserves parked with RBI'),
    ('banking-finance', 'rbi_policy', 'slr', 'Statutory Liquidity Ratio (SLR)', '18.00', '%', 'Dec 2026 MPC', 'official_historical', 'RBI MPC Statement', 'https://www.rbi.org.in/', '2026-12-27', 'Mandatory liquid government securities'),
    ('banking-finance', 'system_health', 'scb_gnpa', 'SCB GNPA Ratio', '1.8', '%', 'Mar 2026', 'official_historical', 'RBI Financial Stability Report', 'https://www.rbi.org.in/', '2026-12-27', 'Multi-decadal low bad loans'),
    ('banking-finance', 'system_health', 'scb_crar', 'SCB CRAR', '17.7', '%', 'Mar 2026', 'official_historical', 'RBI Financial Stability Report', 'https://www.rbi.org.in/', '2026-12-27', 'CET-1 at 15.3%')
ON CONFLICT (sector_slug, metric_key, reporting_period) DO UPDATE
SET value_numeric = EXCLUDED.value_numeric,
    note = EXCLUDED.note,
    verified_date = EXCLUDED.verified_date;

INSERT INTO sector_entity_profiles (
    sector_slug, entity_slug, name, ticker, category,
    reporting_period, reporting_basis, source_label, verified_date, profile_payload
) VALUES
    ('banking-finance', 'hdfc-bank', 'HDFC Bank', 'HDFCBANK', 'Large Private', 'FY26', 'Standalone (post-merger)', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 3.4, "casa": 37.0, "gnpa": 1.2, "nnpa": 0.35, "roa": 1.92, "roe": 14.15, "cd_ratio_label": "~100%–104%"}'::jsonb),
    ('banking-finance', 'icici-bank', 'ICICI Bank', 'ICICIBANK', 'Large Private', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 4.35, "casa": 40.0, "gnpa": 1.7, "nnpa": 0.42, "roa": 2.2, "roe": 15.8, "cd_ratio_label": "~85%–88%"}'::jsonb),
    ('banking-finance', 'sbi', 'State Bank of India', 'SBIN', 'PSB', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 3.22, "casa": 41.0, "gnpa": 2.2, "nnpa": 0.55, "roa": 1.08, "roe": 17.0, "cd_ratio_label": "~74%–78%"}'::jsonb),
    ('banking-finance', 'axis-bank', 'Axis Bank', 'AXISBANK', 'Large Private', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 3.7, "casa": 41.0, "gnpa": 1.48, "nnpa": 0.4, "roa": 1.8, "roe": 16.5, "cd_ratio_label": "~88%–90%"}'::jsonb),
    ('banking-finance', 'kotak-bank', 'Kotak Mahindra Bank', 'KOTAKBANK', 'Large Private', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 4.52, "casa": 44.0, "gnpa": 1.4, "nnpa": 0.37, "roa": 2.05, "roe": 13.0, "cd_ratio_label": "~83%–86%"}'::jsonb),
    ('banking-finance', 'bob', 'Bank of Baroda', 'BANKBARODA', 'PSB', 'FY26', 'Standalone / Global', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 2.89, "casa": 38.9, "gnpa": 1.89, "nnpa": 0.45, "roa": 1.06, "roe": 15.59, "cd_ratio_label": "~81%–84%"}'::jsonb),
    ('banking-finance', 'canara-bank', 'Canara Bank', 'CANBK', 'PSB', 'FY26', 'Standalone / Global', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 2.54, "casa": 29.84, "gnpa": 1.84, "nnpa": 0.43, "roa": 1.1, "roe": 16.0, "cd_ratio_label": "~75%–79%"}'::jsonb),
    ('banking-finance', 'union-bank', 'Union Bank of India', 'UNIONBANK', 'PSB', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 2.7, "casa": 35.21, "gnpa": 2.82, "nnpa": 0.48, "roa": 1.25, "roe": 15.86, "cd_ratio_label": "~74%–78%"}'::jsonb),
    ('banking-finance', 'au-sfb', 'AU Small Finance Bank', 'AUBANK', 'SFB', 'FY26', 'Standalone', 'Exchange / Bank Filings', '2026-12-27', '{"nim": 5.94, "casa": 29.0, "gnpa": 2.03, "nnpa": 0.74, "roa": 1.57, "roe": 14.2, "cd_ratio_label": "~88%–92%"}'::jsonb)
ON CONFLICT (sector_slug, entity_slug) DO UPDATE
SET profile_payload = EXCLUDED.profile_payload,
    reporting_period = EXCLUDED.reporting_period,
    verified_date = EXCLUDED.verified_date;
