## Improved Zotero sidebar experience

PaperSearch 0.5.1 refines the right-hand item pane so you can scan evidence for the selected paper with less chrome and full dark-mode support.

- **Current-paper mode**: Switch between **This paper** and **All** directly under the status bar. Records matching the selected paper sort first with a **This paper** badge, and detail evidence puts the selected paper's excerpts at the top.
- **Native section header controls**: Added a pop-out button in Zotero's section header, live record/observation counts in the collapsed header summary, and dark-mode icons.
- **Dynamic sizing & live sync**: The docked frame resizes to fit the item pane via `ResizeObserver` and follows paper selection (including PDF reader tabs and child attachments) without reloading.
- **Collection drift & scan hints**: Inline bar prompts you to switch collections or scan when the selected paper is outside the current scan.
- **Observations filter**: Added a **This paper** checkbox in the **Observations** ledger.
- **Compact layout & dark mode**: Reclaimed vertical space with single-line status, horizontal 54 px cards in docked view, and a full `prefers-color-scheme: dark` palette while keeping molecule drawings legible on a crisp light backing.

Update from 0.4.1 or later with **Tools > Plugins > gear > Check for Updates**. For earlier versions, install the attached XPI manually.
