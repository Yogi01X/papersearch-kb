# PaperSearch KB

[![Download XPI v0.5.3](https://img.shields.io/badge/Download_XPI-v0.5.3-2e7d32?style=for-the-badge&logo=zotero&logoColor=white)](https://github.com/Yogi01X/papersearch-kb/raw/refs/tags/v0.5.3/dist/PaperSearch-KB-0.5.3.xpi)
[![Installation guide](https://img.shields.io/badge/Installation-guide-2e7d32?style=for-the-badge)](#install)
[![Download source ZIP](https://img.shields.io/badge/Source-ZIP-2e7d32?style=for-the-badge&logo=github)](https://github.com/Yogi01X/papersearch-kb/archive/refs/tags/v0.5.3.zip)

[![Zotero 10](https://img.shields.io/badge/Zotero-10-2e7d32)](#install)
[![Tests](https://github.com/Yogi01X/papersearch-kb/actions/workflows/test.yml/badge.svg)](https://github.com/Yogi01X/papersearch-kb/actions/workflows/test.yml)
[![Local processing](https://img.shields.io/badge/Processing-local-2e7d32)](docs/guide.md#incremental-scans)
[![Review and export](https://img.shields.io/badge/Export-CSV_%2B_JSON-2e7d32)](docs/guide.md#review-experimental-observations)

Search polymer literature in Zotero, compare repeat units and trace measurements back to the papers that reported them. Scans and reviews stay on your computer.

## Install

1. Download [PaperSearch-KB-0.5.3.xpi](https://github.com/Yogi01X/papersearch-kb/raw/refs/tags/v0.5.3/dist/PaperSearch-KB-0.5.3.xpi). Save the file if your browser offers to install it.
2. In Zotero Desktop 10, open **Tools → Plugins → gear → Install Plugin From File** and select the XPI.
3. Select a paper and click the **PaperSearch** icon in the right-hand sidebar to open the dedicated full-height view. Click any other sidebar icon (or click **PaperSearch** again) to return to Info/Abstract/Tags. Use **This paper / All** to focus on the selected paper or the full workspace, or choose **Pop out** for a separate window. You can also open **Tools > PaperSearch Knowledge Base**.
4. Use **Choose folder** to search for a Zotero collection or **Combine folders** to select several. Click **Use selection**, then **Scan now**.

Already running v0.4.1 or later? Choose **Tools → Plugins → gear → Check for Updates** to check on demand. Background installation follows your Zotero preferences. For v0.4.0 or earlier, install v0.5.3 manually once to enable future updates. [Update feed](updates.json)

Use **All records** to open the filter panel. Click a row to apply it, or press Escape to cancel. Selecting **All records** restores the unarchived results for the current search.

## Try a polymer comparison

Search for **P3HT**, then switch from **Full structure** to **Alkyl chains removed**. P3HT and P3DDT differ in side-chain length but share a thiophene repeat unit after removal.

| P3HT · C6 | P3DDT · C12 | Shared repeat unit after removal |
|:---:|:---:|:---:|
| ![P3HT](addon/art/ref-poly-p3ht.svg) | ![P3DDT](addon/art/ref-material-horates-rr-p3ddt-sc-swnt.svg) | ![Alkyl chains removed](addon/art/ref-poly-p3ht-core.svg) |

The offline catalogue contains 30 reference structures. Seven support alkyl-chain removal. Confirm the structure, blend components and side chains against the paper before assigning an identity.

## Review a measurement

Open **Observations** to filter by material, DOI, processing conditions or decision. Check the source before accepting a value. Keep conductivity and thermopower from different doping conditions separate, even when both appear in the same paper.

- **Text candidates** come from literal term and unit matching. The plugin does not reconstruct molecules from raster diagrams.
- **Paper Workbench** adds 14 curated observations from three papers when their DOIs match your collection.
- **Export filtered CSV** saves the selected observations. **Export JSON** includes workspace data and the evidence graph. Both can contain private research data.

[User guide](docs/guide.md) · [Release notes](https://github.com/Yogi01X/papersearch-kb/releases) · [Report an issue](https://github.com/Yogi01X/papersearch-kb/issues)

## Build and test

Run these commands from the repository root in PowerShell 7 with Node.js 24.

~~~powershell
node --test tests.cjs
./build.ps1
~~~

The XPI contains only the contents of the addon directory. The catalogue is precomputed with RDKit. Python is only needed for optional regeneration. See the [build notes](docs/guide.md#build-and-provenance) and the [Paper Workbench attribution](addon/art/LICENSE).
