package com.example.labels;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.apache.pdfbox.pdmodel.font.Standard14Fonts;

/** The label for one bag, as a small PDF page. */
public class BagLabel {
    public static byte[] make(String name, String flight) throws IOException {
        try (PDDocument label = new PDDocument()) {
            PDPage page = new PDPage(new PDRectangle(280, 120));
            label.addPage(page);
            try (PDPageContentStream text = new PDPageContentStream(label, page)) {
                text.beginText();
                text.setFont(new PDType1Font(Standard14Fonts.FontName.HELVETICA_BOLD), 28);
                text.newLineAtOffset(20, 50);
                text.showText(flight + "  " + name);
                text.endText();
            }
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            label.save(out);
            return out.toByteArray();
        }
    }
}
