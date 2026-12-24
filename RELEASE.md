## Dedicated full-height sidebar view

PaperSearch 0.5.3 turns the Zotero right-hand **PaperSearch** icon into a dedicated sidebar view (similar to chat sidebars such as `zotero-llm`):

- **Hidden until clicked**: PaperSearch stays out of the stacked Info / Abstract / Tags list by default.
- **Full-height exclusive view**: Clicking the **PaperSearch** icon in the right-hand sidebar hides the other detail sections and displays PaperSearch across the entire pane height.
- **Easy toggle back**: Click any other sidebar icon (Info, Abstract, Notes, Tags, Related, etc.) or click the **PaperSearch** icon again to return to the normal item details view.
- **Coexists with `zotero-llm` & PDF Reader**: Switching to PaperSearch cleanly exits `zotero-llm` chat view and sizes smoothly via flexbox inside both `<item-pane>` and `<context-pane>`.

Update from 0.4.1 or later with **Tools > Plugins > gear > Check for Updates**. For earlier versions, install the attached XPI manually.
