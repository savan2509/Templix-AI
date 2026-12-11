// `docx` and `pdf-lib` are heavy (~1.5 MB combined) and only needed on an export
// click, so they are imported dynamically inside each exporter instead of at the
// module top. This keeps them out of the editor's initial client bundle.

export function sanitizeFilename(title: string, fallback = "Templix_Document"): string {
  const cleaned = (title || "")
    .trim()
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned || fallback;
}

export function sanitizePdfText(input: string): string {
  return (input || "")
    .replace(/₹/g, "Rs. ")
    .replace(/€|£|¥/g, (m) => (m === "€" ? "EUR " : m === "£" ? "GBP " : "JPY "))
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/\u2022/g, "-")
    .replace(/\u2713|\u2714|\u2705/g, "[ok]")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function collectNodeText(node: any): string {
  if (!node) return "";
  if (node.type === "text") return node.text || "";
  if (node.type === "hardBreak") return "\n";
  if (!Array.isArray(node.content)) return "";
  return node.content.map(collectNodeText).join("");
}

function collectBlockParagraphTexts(node: any): string[] {
  if (!node) return [];
  if (!Array.isArray(node.content)) return [];
  return node.content
    .map((child: any) => collectNodeText(child).trim())
    .filter((t: string) => t.length > 0);
}

function triggerBrowserDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function buildDocxBlob(docJson: any, title: string): Promise<Blob> {
  const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    Table,
    TableRow,
    TableCell,
    HeadingLevel,
    BorderStyle,
    WidthType,
    ShadingType,
  } = await import("docx");

  const makeRuns = (
    inlineNodes: any[] | undefined,
    opts: { bold?: boolean; italics?: boolean; color?: string } = {}
  ) => {
    if (!Array.isArray(inlineNodes) || inlineNodes.length === 0) {
      return [new TextRun({ text: "" })];
    }
    const runs: any[] = [];
    for (const child of inlineNodes) {
      if (child?.type === "hardBreak") {
        runs.push(new TextRun({ break: 1 }));
        continue;
      }
      const isBold = Boolean(opts.bold || child?.marks?.some((m: any) => m.type === "bold"));
      const isItalic = Boolean(opts.italics || child?.marks?.some((m: any) => m.type === "italic"));
      runs.push(
        new TextRun({
          text: child?.text || "",
          bold: isBold,
          italics: isItalic,
          color: opts.color,
        })
      );
    }
    return runs.length ? runs : [new TextRun({ text: "" })];
  };

  const docChildren: any[] = [];

  if (docJson && Array.isArray(docJson.content)) {
    for (const node of docJson.content) {
      if (node.type === "heading") {
        const level = node.attrs?.level || 1;
        docChildren.push(
          new Paragraph({
            children: makeRuns(node.content, { bold: true }),
            heading:
              level === 1
                ? HeadingLevel.HEADING_1
                : level === 2
                  ? HeadingLevel.HEADING_2
                  : HeadingLevel.HEADING_3,
            spacing: { before: 240, after: 120 },
          })
        );
      } else if (node.type === "paragraph") {
        docChildren.push(
          new Paragraph({
            children: makeRuns(node.content),
            spacing: { after: 120 },
          })
        );
      } else if (node.type === "table") {
        const tableRows = (node.content || []).map((rowNode: any, rowIdx: number) => {
          const isHeaderRow =
            rowIdx === 0 && Boolean(rowNode.content?.some((c: any) => c?.type === "tableHeader"));
          const cells = (rowNode.content || []).map((cellNode: any) => {
            const isHeaderCell = cellNode?.type === "tableHeader" || isHeaderRow;
            const paragraphs = (cellNode.content || []).map(
              (p: any) =>
                new Paragraph({
                  children: makeRuns(p.content, { bold: isHeaderCell }),
                  spacing: { before: 40, after: 40 },
                })
            );
            return new TableCell({
              shading: isHeaderCell
                ? { type: ShadingType.CLEAR, fill: "F1F5F9" }
                : undefined,
              margins: { top: 100, bottom: 100, left: 140, right: 140 },
              children: paragraphs.length ? paragraphs : [new Paragraph({ text: "" })],
            });
          });
          return new TableRow({
            tableHeader: isHeaderRow,
            children: cells,
          });
        });

        if (tableRows.length > 0) {
          docChildren.push(
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                left: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                right: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: "E2E8F0" },
                insideVertical: { style: BorderStyle.SINGLE, size: 4, color: "E2E8F0" },
              },
              rows: tableRows,
            })
          );
          docChildren.push(new Paragraph({ text: "", spacing: { after: 120 } }));
        }
      } else if (node.type === "bulletList") {
        for (const li of node.content || []) {
          const firstPara = li.content?.[0];
          docChildren.push(
            new Paragraph({
              children: makeRuns(firstPara?.content),
              bullet: { level: 0 },
              spacing: { after: 80 },
            })
          );
        }
      } else if (node.type === "orderedList") {
        const listItems = node.content || [];
        listItems.forEach((li: any, idx: number) => {
          const firstPara = li.content?.[0];
          docChildren.push(
            new Paragraph({
              children: [new TextRun({ text: `${idx + 1}. `, bold: true }), ...makeRuns(firstPara?.content)],
              spacing: { after: 80 },
            })
          );
        });
      } else if (node.type === "blockquote") {
        for (const p of node.content || []) {
          docChildren.push(
            new Paragraph({
              children: makeRuns(p.content, { italics: true, color: "475569" }),
              border: { left: { style: BorderStyle.SINGLE, size: 18, color: "2563EB", space: 10 } },
              indent: { left: 240 },
              spacing: { before: 80, after: 120 },
            })
          );
        }
      } else if (node.type === "horizontalRule") {
        docChildren.push(
          new Paragraph({
            text: "",
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" } },
            spacing: { before: 120, after: 160 },
          })
        );
      }
    }
  }

  const doc = new Document({
    title: sanitizeFilename(title),
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1152, right: 1152, bottom: 1152, left: 1152 },
          },
        },
        children: docChildren,
      },
    ],
  });

  return Packer.toBlob(doc);
}

// 1. DOCX Exporter
export async function generateDocxUint8Array(docJson: any, title: string): Promise<Uint8Array> {
  const blob = await buildDocxBlob(docJson, title);
  return new Uint8Array(await blob.arrayBuffer());
}

export async function exportToDocx(docJson: any, title: string) {
  const blob = await buildDocxBlob(docJson, title);
  triggerBrowserDownload(blob, `${sanitizeFilename(title)}.docx`);
}

// 2. PDF Exporter using pdf-lib
export async function generatePdfBytes(docJson: any, title: string): Promise<Uint8Array> {
  const { PDFDocument, rgb, StandardFonts } = await import("pdf-lib");

  const pdfDoc = await PDFDocument.create();
  const PAGE_WIDTH = 595.276; // A4
  const PAGE_HEIGHT = 841.89;
  const margin = 48;
  const bottomMargin = 54;
  const usableWidth = PAGE_WIDTH - margin * 2;

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBoldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const helveticaObliqueFont = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  let yPosition = PAGE_HEIGHT - 50;

  const ensureSpace = (needed: number) => {
    if (yPosition - needed < bottomMargin) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      yPosition = PAGE_HEIGHT - 50;
      return true;
    }
    return false;
  };

  const wrapLines = (
    rawText: string,
    font: any,
    fontSize: number,
    maxWidth: number
  ): string[] => {
    const clean = sanitizePdfText(rawText);
    const out: string[] = [];
    for (const hardLine of clean.split(/\r?\n/)) {
      const trimmed = hardLine.trim();
      if (!trimmed) {
        out.push("");
        continue;
      }
      const words = trimmed.split(/\s+/);
      let line = "";
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
          line = candidate;
        } else {
          if (line) out.push(line);
          // Break single oversized token character-by-character if needed
          if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
            let chunk = "";
            for (const ch of word) {
              if (font.widthOfTextAtSize(chunk + ch, fontSize) <= maxWidth) {
                chunk += ch;
              } else {
                if (chunk) out.push(chunk);
                chunk = ch;
              }
            }
            line = chunk;
          } else {
            line = word;
          }
        }
      }
      if (line) out.push(line);
    }
    return out.length ? out : [""];
  };

  const drawWrapped = (
    text: string,
    opts: {
      font?: any;
      size?: number;
      lineHeight?: number;
      x?: number;
      maxWidth?: number;
      color?: ReturnType<typeof rgb>;
      spaceAfter?: number;
    } = {}
  ) => {
    const font = opts.font ?? helveticaFont;
    const size = opts.size ?? 10;
    const lineHeight = opts.lineHeight ?? size + 5;
    const x = opts.x ?? margin;
    const maxWidth = opts.maxWidth ?? usableWidth;
    const color = opts.color ?? rgb(0.15, 0.17, 0.2);

    const lines = wrapLines(text, font, size, maxWidth);
    for (const line of lines) {
      ensureSpace(lineHeight);
      if (line) {
        page.drawText(line, { x, y: yPosition, size, font, color });
      }
      yPosition -= lineHeight;
    }
    yPosition -= opts.spaceAfter ?? 4;
  };

  // Document header banner
  const cleanTitle = sanitizePdfText(title || "Templix Document");
  const firstHeadingText = sanitizePdfText(
    collectNodeText(docJson?.content?.[0]?.type === "heading" ? docJson.content[0] : null)
  ).trim();
  const skipDuplicateHeading =
    firstHeadingText.length > 0 &&
    firstHeadingText.toLowerCase() === cleanTitle.toLowerCase();

  drawWrapped(cleanTitle, {
    font: helveticaBoldFont,
    size: 18,
    lineHeight: 23,
    color: rgb(0.08, 0.23, 0.62),
    spaceAfter: 4,
  });
  page.drawLine({
    start: { x: margin, y: yPosition + 2 },
    end: { x: PAGE_WIDTH - margin, y: yPosition + 2 },
    thickness: 1,
    color: rgb(0.86, 0.89, 0.94),
  });
  yPosition -= 12;

  const computeColumnWidths = (rows: any[]): number[] => {
    const colCount = Math.max(1, ...rows.map((r) => (r.content ? r.content.length : 0)));
    if (colCount === 1) return [usableWidth];
    if (colCount >= 3) {
      // Give the first description/item column slightly more room
      const firstWidth = usableWidth * 0.42;
      const otherWidth = (usableWidth - firstWidth) / (colCount - 1);
      return [firstWidth, ...Array.from({ length: colCount - 1 }, () => otherWidth)];
    }
    return Array.from({ length: colCount }, () => usableWidth / colCount);
  };

  if (docJson && Array.isArray(docJson.content)) {
    docJson.content.forEach((node: any, idx: number) => {
      if (idx === 0 && skipDuplicateHeading) return;

      if (node.type === "heading") {
        const text = collectNodeText(node).trim();
        if (!text) return;
        const level = node.attrs?.level || 1;
        const size = level === 1 ? 15 : level === 2 ? 12.5 : 11;
        yPosition -= 4;
        drawWrapped(text, {
          font: helveticaBoldFont,
          size,
          lineHeight: size + 5,
          color: rgb(0.08, 0.1, 0.14),
          spaceAfter: 4,
        });
      } else if (node.type === "paragraph") {
        const text = collectNodeText(node);
        if (text.trim()) {
          const isLeadBold =
            Array.isArray(node.content) &&
            node.content.length > 0 &&
            node.content.every((c: any) => !c.text?.trim() || c.marks?.some((m: any) => m.type === "bold"));
          drawWrapped(text, {
            font: isLeadBold ? helveticaBoldFont : helveticaFont,
            size: 10,
            lineHeight: 15,
            spaceAfter: 5,
          });
        } else {
          yPosition -= 7;
        }
      } else if (node.type === "bulletList" || node.type === "orderedList") {
        const isOrdered = node.type === "orderedList";
        const items = node.content || [];
        items.forEach((li: any, itemIdx: number) => {
          const text = collectBlockParagraphTexts(li).join(" ");
          if (!text) return;
          const marker = isOrdered ? `${itemIdx + 1}.` : "-";
          const markerWidth = isOrdered ? 18 : 12;
          const lines = wrapLines(text, helveticaFont, 10, usableWidth - markerWidth);
          ensureSpace(lines.length * 14);
          page.drawText(marker, {
            x: margin + 2,
            y: yPosition,
            size: 10,
            font: helveticaBoldFont,
            color: rgb(0.15, 0.35, 0.78),
          });
          for (const line of lines) {
            ensureSpace(14);
            if (line) {
              page.drawText(line, {
                x: margin + markerWidth,
                y: yPosition,
                size: 10,
                font: helveticaFont,
                color: rgb(0.15, 0.17, 0.2),
              });
            }
            yPosition -= 14;
          }
          yPosition -= 2;
        });
        yPosition -= 4;
      } else if (node.type === "blockquote") {
        const quoteText = collectBlockParagraphTexts(node).join(" ");
        if (quoteText) {
          const lines = wrapLines(quoteText, helveticaObliqueFont, 10, usableWidth - 18);
          const blockHeight = lines.length * 14 + 4;
          ensureSpace(blockHeight);
          const barTop = yPosition + 10;
          page.drawLine({
            start: { x: margin + 4, y: barTop },
            end: { x: margin + 4, y: barTop - blockHeight },
            thickness: 2.5,
            color: rgb(0.15, 0.39, 0.92),
          });
          for (const line of lines) {
            if (line) {
              page.drawText(line, {
                x: margin + 14,
                y: yPosition,
                size: 10,
                font: helveticaObliqueFont,
                color: rgb(0.3, 0.34, 0.4),
              });
            }
            yPosition -= 14;
          }
          yPosition -= 6;
        }
      } else if (node.type === "horizontalRule") {
        ensureSpace(16);
        yPosition -= 4;
        page.drawLine({
          start: { x: margin, y: yPosition },
          end: { x: PAGE_WIDTH - margin, y: yPosition },
          thickness: 0.75,
          color: rgb(0.82, 0.85, 0.9),
        });
        yPosition -= 10;
      } else if (node.type === "table") {
        const rows = node.content || [];
        if (rows.length === 0) return;
        const colWidths = computeColumnWidths(rows);
        const fontSize = 9;
        const lineHeight = 12.5;
        const padX = 6;
        const padY = 6;

        const drawTableRow = (row: any, rowIndex: number) => {
          const isHeaderRow =
            rowIndex === 0 && Boolean(row.content?.some((c: any) => c?.type === "tableHeader"));
          const cellFont = isHeaderRow ? helveticaBoldFont : helveticaFont;
          const wrappedCells = (row.content || []).map((cell: any, colIdx: number) => {
            const colW = colWidths[colIdx] ?? colWidths[0];
            const cellText = collectBlockParagraphTexts(cell).join("\n");
            return wrapLines(cellText, cellFont, fontSize, Math.max(24, colW - padX * 2));
          });
          const maxLines = Math.max(1, ...wrappedCells.map((lines: string[]) => lines.length));
          const rowHeight = maxLines * lineHeight + padY * 2;

          ensureSpace(rowHeight + 4);
          const rowTopY = yPosition + 10;
          const rowBottomY = rowTopY - rowHeight;

          let cursorX = margin;
          for (let colIdx = 0; colIdx < colWidths.length; colIdx++) {
            const colW = colWidths[colIdx];
            page.drawRectangle({
              x: cursorX,
              y: rowBottomY,
              width: colW,
              height: rowHeight,
              color: isHeaderRow ? rgb(0.94, 0.96, 0.98) : rgb(1, 1, 1),
              borderColor: rgb(0.84, 0.86, 0.91),
              borderWidth: 0.75,
            });
            const lines = wrappedCells[colIdx] || [""];
            let textY = rowTopY - padY - fontSize + 1;
            for (const line of lines) {
              if (line) {
                page.drawText(line, {
                  x: cursorX + padX,
                  y: textY,
                  size: fontSize,
                  font: cellFont,
                  color: isHeaderRow ? rgb(0.09, 0.13, 0.2) : rgb(0.18, 0.2, 0.24),
                });
              }
              textY -= lineHeight;
            }
            cursorX += colW;
          }

          yPosition = rowBottomY - 10;
        };

        rows.forEach((row: any, rowIdx: number) => drawTableRow(row, rowIdx));
        yPosition -= 8;
      }
    });
  }

  // Footer with page count
  const pages = pdfDoc.getPages();
  pages.forEach((p, idx) => {
    p.drawText(`Page ${idx + 1} of ${pages.length}`, {
      x: PAGE_WIDTH - margin - 52,
      y: 26,
      size: 8.5,
      font: helveticaFont,
      color: rgb(0.5, 0.54, 0.6),
    });
  });

  return pdfDoc.save();
}

export async function exportToPdf(docJson: any, title: string) {
  const pdfBytes = await generatePdfBytes(docJson, title);
  const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
  triggerBrowserDownload(blob, `${sanitizeFilename(title)}.pdf`);
}
