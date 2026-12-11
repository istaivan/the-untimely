# v0.86 verify (cursor, lane verify-v0_86, read-only)

Verified 2026-12-09 against `SHIP_RECEIPT_v0_86.md`. Python hashlib, 1 MiB chunks. The five files are the ones in the project root.

## Result: 5/5 ok

| artifact | bytes | sha256 | match |
|---|---|---|---|
| the-untimely-v0_86-itch.zip | 209352825 | b91eda4c1460dbdd72371af477cbe566fb113d68250a2136bfb434a6eb25522e | ok |
| the-untimely-v0_86_FULL.zip | 209663049 | 172c3315264d11110a4c02c328ed562afd9c48137e9ae4803ddc96e70bda439a | ok |
| the-untimely-v0_86_ARCHIVE_FULL.zip | 1012018521 | 1d467bdcf20344f33bb1c27cedfede2d0ebfe60076aeca2831423fd388d6018a | ok |
| the-untimely-v0_86-win-unpacked.zip | 360418390 | 24a1c5da0cd9ca976d5882dbfa8441ab5de93ee7976d4bc9e6e693327288b7f0 | ok |
| the-untimely-v0_86-win64.exe | 308170262 | 8808b29365d2deaacc2939e67be22a4e6018812b57f19cd22b39dbbb7d2dc5c5 | ok |

No defect in the five bytes: sizes and hashes match the receipt exactly.

Promo 0/4 and Historical Files 0/7 remain empty under `promo/v0.86/`. The primary's freeze moved both to v0.90. This report does not reship 0.86 and does not fill those folders.
