"""Registry of curated sector guides and planned roadmap sectors.

Adding a new sector or sub-sector requires creating a module under
`app/sectors/data/` and registering it in `SECTORS`.
"""

from app.sectors.data.indian_transformer import INDIAN_TRANSFORMER_SECTOR

SECTORS: list[dict[str, object]] = [INDIAN_TRANSFORMER_SECTOR]

UPCOMING_SECTORS: list[dict[str, str]] = [
    {
        "id": "indian-automotive",
        "name": "Automotive & EV Ecosystem",
        "category": "Automobiles & Auto Components",
        "macro_sector": "Consumer Discretionary",
        "parent_sector": "Automobiles & Auto Components",
        "sector_level": "sector",
        "region": "India",
        "summary": "How vehicle OEMs, component suppliers, and dealers earn money across ICE and EV transitions.",
        "status": "planned",
    },
    {
        "id": "indian-banking",
        "name": "Banking & Lending",
        "category": "Financial Services",
        "macro_sector": "Financial Services",
        "parent_sector": "Banks",
        "sector_level": "sector",
        "region": "India",
        "summary": "A plain-language breakdown of deposits, lending spreads, asset quality, and credit cycles.",
        "status": "planned",
    },
    {
        "id": "clean-energy",
        "name": "Renewable Power & Clean Energy",
        "category": "Power & Utilities",
        "macro_sector": "Utilities",
        "parent_sector": "Power",
        "sector_level": "sub_sector",
        "region": "India",
        "summary": "Understanding solar, wind, battery storage, power-purchase agreements, and grid integration economics.",
        "status": "planned",
    },
]
