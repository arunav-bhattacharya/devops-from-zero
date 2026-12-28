// Makes the empty invoice form of the lab: app/src/main/resources/invoice-form.pdf (PDFBox 3.0.5).
import java.nio.file.*;
import org.apache.pdfbox.cos.COSName;
import org.apache.pdfbox.pdmodel.*;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.*;
import org.apache.pdfbox.pdmodel.interactive.form.*;

public class MakeForm {
    public static void main(String[] a) throws Exception {
        try (PDDocument d = new PDDocument()) {
            PDPage p = new PDPage(new PDRectangle(420, 300));
            d.addPage(p);
            var plain = new PDType1Font(Standard14Fonts.FontName.HELVETICA);
            var bold = new PDType1Font(Standard14Fonts.FontName.HELVETICA_BOLD);
            PDResources r = new PDResources();
            r.put(COSName.getPDFName("Helv"), plain);
            PDAcroForm form = new PDAcroForm(d);
            d.getDocumentCatalog().setAcroForm(form);
            form.setDefaultResources(r);
            form.setDefaultAppearance("/Helv 16 Tf 0 g");
            try (var c = new PDPageContentStream(d, p)) {
                c.beginText(); c.setFont(bold, 24); c.newLineAtOffset(36, 240); c.showText("Cloudbird: invoice"); c.endText();
                int y = 180;
                for (String[] f : new String[][] {{"name", "Name"}, {"flight", "Flight"}, {"total", "Total"}}) {
                    c.beginText(); c.setFont(plain, 16); c.newLineAtOffset(36, y); c.showText(f[1]); c.endText();
                    PDTextField t = new PDTextField(form);
                    t.setPartialName(f[0]);
                    t.setDefaultAppearance("/Helv 16 Tf 0 g");
                    form.getFields().add(t);
                    var w = t.getWidgets().get(0);
                    w.setRectangle(new PDRectangle(120, y - 8, 240, 26));
                    w.setPage(p); w.setPrinted(true);
                    p.getAnnotations().add(w);
                    y -= 48;
                }
            }
            d.save(a[0]);
        }
    }
}
