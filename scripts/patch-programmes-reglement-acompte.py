#!/usr/bin/env python3
"""Aligne la cellule Règlement des PDF programmes sur l’acompte 30 % / solde 70 %."""

from __future__ import annotations

import sys
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
PROGRAMMES = ROOT / "public" / "programmes"

NOUVEAU = (
    "Un acompte de 30 % est demandé à la commande (signature de la convention). "
    "Le solde de 70 % est payable selon le devis : facture après la formation, par virement."
)

CIBLES = (
    "100 % du prix au plus tard 10 jours avant",
    "Acompte de 30 % à la signature de la convention",
    "Un acompte de 30 % est demandé à la commande",
)


def poppins_regular(doc: fitz.Document, page: fitz.Page) -> str:
    for item in page.get_fonts():
        xref, _ext, _type, name, *_rest = item
        if "Poppins-Regular" in name:
            extracted = doc.extract_font(xref)
            buffer = extracted[3]
            if buffer:
                page.insert_font(fontname="poppinsreg", fontbuffer=buffer)
                return "poppinsreg"
    return "helv"


def content_fill(page: fitz.Page, y: float) -> tuple[float, float, float]:
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), clip=fitz.Rect(200, y, 208, y + 4))
    r, g, b = pix.pixel(4, 2)
    return (r / 255, g / 255, b / 255)


def patch_pdf(path: Path) -> bool:
    doc = fitz.open(path)
    changed = False
    for page in doc:
        cible = None
        for block in page.get_text("blocks"):
            text = block[4]
            if any(marker in text for marker in CIBLES) and (
                text.startswith("Règlement") or "100 % du prix" in text or "Acompte de 30" in text or "acompte de 30" in text
            ):
                cible = block
                break
        if not cible:
            continue

        spans = []
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines", []):
                for span in line.get("spans", []):
                    if span["bbox"][0] >= 170 and any(marker in span["text"] for marker in CIBLES + ("virement, chèque", "facture après la formation")):
                        spans.append(span)
                    elif span["bbox"][0] >= 170 and span["text"].startswith("(virement"):
                        spans.append(span)
                    elif span["bbox"][0] >= 170 and (
                        "dates et du formateur" in span["text"] or "subrogation de l'OPCO" in span["text"]
                    ):
                        spans.append(span)
        if not spans:
            continue

        y0 = min(span["bbox"][1] for span in spans) - 1
        y1 = max(span["bbox"][3] for span in spans) + 1
        fill = content_fill(page, y0 + 4)
        rect = fitz.Rect(171.0, y0, 552.0, max(y1, y0 + 26))
        page.add_redact_annot(rect, fill=fill)
        page.apply_redactions()

        fontname = poppins_regular(doc, page)
        # Deux lignes dans la cellule ; élargir légèrement vers le bas si besoin.
        box = fitz.Rect(176.1, y0 + 1, 548.0, min(808.0, y0 + 36))
        overflow = page.insert_textbox(
            box,
            NOUVEAU,
            fontsize=8.8,
            fontname=fontname,
            color=(0.102, 0.102, 0.102),
            align=fitz.TEXT_ALIGN_LEFT,
        )
        if overflow < 0:
            raise RuntimeError(f"Texte trop long pour {path.name} (overflow={overflow})")
        changed = True

    if changed:
        tmp = path.with_suffix(".tmp.pdf")
        doc.save(tmp, garbage=4, deflate=True)
        doc.close()
        tmp.replace(path)
        return True
    doc.close()
    return False


def main() -> int:
    patched = 0
    for pdf in sorted(PROGRAMMES.glob("Programme_NIV-*.pdf")):
        if patch_pdf(pdf):
            print(f"patched {pdf.name}")
            patched += 1
        else:
            print(f"unchanged {pdf.name}")
    print(f"{patched} PDF programme(s) mis à jour")
    return 0 if patched else 1


if __name__ == "__main__":
    sys.exit(main())
