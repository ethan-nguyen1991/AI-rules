---
name: data-reconciliation
description: Rules for data and report work. Use for Excel, CSV, Power Query, Power BI, DAX, SQL or Python tasks that join, compare, reconcile, classify or total records.
---
- Label every output column by its true source. A column named for one round or file holds only that round's data. Keep raw per-source columns apart from combined or derived status, and add a `Source` column when values fall back to another source.
- Match records on the full key (for example order + line), never on the first occurrence.
- Run conservation checks before delivery: category counts sum to the total, and rows in = rows out + explained exclusions.
- Trace 5–10 sample rows per status, including the first rows I will see, back to the raw input files.
- Report only numbers from the full-data run, never from a test sample.
- State the logic and precedence of any combined status so I can check it.
- Test blank keys and duplicate keys. For Power BI, also test filter-context edge cases. If you cannot refresh the model or render visuals here, list that under "Not verified".
