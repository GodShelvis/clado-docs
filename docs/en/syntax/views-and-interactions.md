# Canvas, mind map and document

The upper-right controls switch views for the current file. Use the lower-left filename to switch canvases and **工作台** to open project tools.

## Canvas

Top-level headings create content cards. Links point to cards or anchors. Zoom at the pointer with the wheel and drag blank space to pan. Double-click a heading to focus it. Hold a heading or press Shift+Enter to isolate its chain.

![画布 / Canvas](/images/canvas.png)

## Mind map

Heading depth determines the branches. Nodes remain cards with content, including tables and lists. Change a heading level in Markdown to move its branch.

![脑图 / Mind map](/images/mind.png)

## Document

Read in source order to review paragraphs, tables and deliverables. Switching views does not duplicate the file.

![文档 / Document](/images/document.png)

## Interactive content

Cards can display images, code, SVG, Mermaid and tables. Interactive previews adapt to the available width and offer code and expanded views. For a custom tool see the [working example](/en/plugins/development).

## Share a document or high-resolution capture

Choose **Clado → 导出画布 → Markdown 文档**. Text, ordinary code and tables stay in Markdown. If the selection contains SVG, Mermaid, HTML, interactive blocks or local images, extract the ZIP and keep `assets` beside the Markdown file. Screenshots are static and may omit remote or authenticated resources.

Choose **Clado → 导出画布截图** for a 2× PNG. If either dimension exceeds 16,384 pixels or the image exceeds 80 million pixels, extract the entire ZIP and open `index.html` in a browser. Use **100%** for native pixels and **适应窗口** for the overview.
