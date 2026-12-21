# PaperSearch Knowledge Base 0.4.1

Install PaperSearch-KB-0.4.1.xpi from Zotero Desktop 10 using Tools → Plugins → gear → Install Plugin From File. Install over an earlier version, then rescan each workspace you use. The workspace file format is unchanged. Back up the papersearch-kb folder in your Zotero data directory before upgrading.

## Review experimental observations

After upgrading, scan once to collect Zotero DOI metadata. Choose Observations in the header. Search by DOI, material or processing conditions. Filter by source or decision. Open the original item or linked PDF before accepting a value. Enter a sample or condition ID if one is absent. Save review stores your decision separately from material notes. Review decisions are local to each workspace. A changed text excerpt, attachment location or DOI creates a fresh candidate. Old decisions remain in the workspace JSON.

Export filtered CSV writes one row per displayed observation, including all matching rows beyond the first 80. Workbench rows include a numerical value and unit. Text candidates retain the matched string in raw and leave the numerical fields blank. A leading apostrophe protects spreadsheet-sensitive text. Use Export JSON for unescaped source strings, review metadata and the evidence graph.

Paper Workbench rows match the DOI field of items in the scanned collections, independently of the term dictionary. Repeated Zotero entries for the same DOI share curated observations. The offline snapshot covers 14 observations in 11 condition records from 10.1002/aelm.202000249, 10.31635/ccschem.021.202101070 and 10.1021/acs.chemmater.5c02923. No external lookup occurs. Printed page locators can differ from PDF page numbers. A scoped structure requires both an allowed material name and an allowed DOI. Review the source even if both match.

Paired means the database identifies a nominal condition. It does not prove specimen identity. Separate maxima and values with incomplete conditions must not be combined to derive power factors. Text candidates can include duplicates, comparisons or uncertain units. They are independent of the curated rows. Automatic observations omit multi-material clauses marked ambiguous, which remain visible in Source evidence.

## Compare repeat units

Search P3HT, P3DDT, PBTTT-C12, PBTTT-C14, PDPP3T-2HD, PDPPTT-2OD or PDPPene-2OD and choose Alkyl chains removed. RDKit removes pendant saturated acyclic carbon branches of at least two atoms attached to rings, checks connectivity and redraws the remaining repeat unit. Labels indicate the carbon count per removed branch, including branching. Geometry and branching information are lost in this comparison. The method is limited to seven catalogue examples. It does not identify arbitrary polymer backbones, remove glycol chains or interpret raster figures.

## Choose the scan scope

Open Tools → PaperSearch Knowledge Base. In Scan folder, select any collection in the current Zotero library and click Open folder. The new workspace opens separately so you can compare results. Select Scan settings to include or exclude subcollections, then Scan now. The whole-library option always includes all papers. A paper in several subcollections is counted once. To change libraries, select another library in Zotero and reopen the tool. The picker lists Zotero collections, not disk directories. Reopen the tool to refresh the list after reorganising folders.

Choose Combine folders, check any number of collections, and open the selection. Use the filter to locate collections. Hidden checks stay selected. The same selection in a different order opens the same workspace. Notes are independent per workspace. Open a folder again after closing its window to refresh the folder list.

## Incremental scans

The first scan builds a shared SQLite cache of extracted evidence for the current library. Subsequent scans enumerate the selection again and compare titles, abstracts, tags, annotations, PDF and Zotero text-cache sizes and modification times, scan options and the term dictionary. Changed items are processed again. Overlapping collections can reuse the same results. Missing PDF text, missing file information or an unavailable cache can trigger reprocessing. Scan settings → Rebuild evidence on the next scan bypasses reuse. Use this after an external file replacement preserving file timestamps and sizes. Reindex stale attachment text in Zotero first if needed.

Workspace JSON and backups remain under papersearch-kb in the Zotero data directory. scan-cache.sqlite stores metadata, terms, annotations and matched excerpts locally. Cached records can remain after removal from a collection. To purge the disposable cache, close Zotero and remove only scan-cache.sqlite and its associated -wal and -shm files. Workspace files and exports contain research data as well. Stopping a scan preserves the previous workspace, though completed papers may already be cached.

## Search and compare

Try P3HT, rr-P3HT, PDPP-TT, DPP or F4-TCNQ. Enter a complete reference name or alias for the similarity panel. DPP shows the three DPP family examples. Click a drawing to pivot to that reference and its related records. A reference-only card has no linked paper in the current workspace. Related paper counts include family aliases and components. They do not verify a particular side chain or formulation.

The catalogue includes 29 examples from Paper Workbench candidate SMILES, some pending literature verification. RDKit Morgan radius-2 sparse count fingerprints include chirality. Rankings use count Tanimoto on the drawn structures with connection points retained. Up to four other references in the same catalogue group are shown at scores of 0.12 or higher. This display cutoff is heuristic. Long alkyl chains can dominate. PBTTT-C14 is a 30th candidate modelled by extending both C12 side chains by two carbons. It has not been verified against a paper. PBTTT shows both variants. Earlier generic PBTTT notes stay on the family record. PEDOT:PSS uses the PEDOT component. Choose Ring-centred for polymer references to seed fingerprints only at ring atoms. Neighbouring substituents still contribute and identical scores can mask different chain lengths. Inspect the reference SMILES and confirm against the paper. Unrecognised materials and arbitrary SMILES are not fingerprinted at runtime.

## Evidence and review

- Scan settings accepts one topic per line. Separate aliases with | and keep the first term stable. Disable reference expansion to use only your dictionary for term matches.
- Structure strings finds labelled SMILES and standard InChI text, including strings without a dictionary match. Text can be truncated by PDF line breaks or corrupted by extraction. Check each string against the attachment. No OCR or conversion of raster diagrams to molecules.
- Measurements finds candidate conductivity, thermopower, mobility and power factor units near mentions including later occurrences. Scientific notation and unit exponents are normalised. Comparison clauses such as those separated by whereas are evaluated separately. Where several materials share a clause, the excerpt is flagged and numeric candidates are withheld. Temperature and concentration are shown alongside. This is a limited pattern search. It misses other formats and can capture comparisons or other samples.
- Also in these papers links records by shared Zotero item. Export JSON includes the workspace and a graph with nodes and edges for papers, evidence, records, references and nearby observations. Treat exports as private. Archived records remain in the workspace snapshot and are omitted from the graph.
- Make a Zotero area annotation around a structure and put the material name in its comment. Rescan, then link it from the material card. Use Save record to retain notes and manual links. PDF text without page boundaries opens the attachment directly.

## Build and provenance

Run node --test tests.cjs and ./build.ps1 from this folder in PowerShell 7. The XPI includes only addon/. No server, npm packages, Python or network service is required by the installed extension. For optional catalogue regeneration, run references.py in the original PaperSearch checkout with RDKit and the sibling paper-workbench/data/curation/structures.json. Run node curate.cjs in the same checkout to rebuild the DOI snapshot from the DPP literature and condition-pairing files. The generated catalogue, condition snapshot and drawings are included. Paper Workbench material is covered by addon/art/LICENSE. Zotero checks the GitHub-hosted update feed according to your plugin preferences. The feed contains a version, compatible Zotero versions, a versioned XPI URL and a SHA-256 digest. No papers, annotations or extracted measurements are included in the request.

## Publishing updates

Keep the plugin ID and feed URL unchanged. Bump the stable version in addon/manifest.json and refresh the README links and release notes. Run the tests and build, then copy the new XPI into dist without replacing older versions. Run node update-feed.cjs --write and ./verify-release.ps1. Commit the manifest, versioned installer, updates.json and docs together. A push to main runs the tests and publishes a GitHub release for a new version. Users on v0.4.0 and earlier must upgrade manually once.

