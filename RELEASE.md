## Sidebar click, pinning & context fixes

PaperSearch 0.5.2 fixes right-hand sidebar interaction issues in Zotero 10:

- **PaperSearch sidebar icon click**: Clicking the PaperSearch icon in the right-hand item pane now reliably expands a collapsed section, ensures the docked view is mounted, scrolls it into view, and focuses the panel. When no single item is selected, clicking it opens the workspace window instead.
- **Full-height pinning**: Double-clicking the sidebar icon to pin **PaperSearch** now detects Zotero 10's `pinnedPane` attribute and expands the docked frame to fill the pane height.
- **Live paper context on `Switch` and folder changes**: Switching collections via **Switch**, **Choose folder**, or **Combine folders** now preserves the currently selected paper instead of reverting to the first paper opened when the sidebar mounted.
- **PDF Reader sizing**: Dynamic `ResizeObserver` sizing now tracks `<context-pane>` / `<item-pane>` cleanly without self-resize loops.
- **Standalone Notes**: Selecting a standalone Note item no longer throws when resolving title/DOI metadata.

Update from 0.4.1 or later with **Tools > Plugins > gear > Check for Updates**. For earlier versions, install the attached XPI manually.
