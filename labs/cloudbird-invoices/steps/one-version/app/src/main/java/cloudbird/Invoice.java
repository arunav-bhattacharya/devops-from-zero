package cloudbird;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.interactive.form.PDAcroForm;

/** The invoice of one flight: an empty form with the data of the customer. */
public class Invoice {
    public static byte[] make(String name, String flight, int dollars)
            throws IOException {
        var file = Invoice.class.getResourceAsStream("/invoice-form.pdf");
        try (PDDocument page = Loader.loadPDF(file.readAllBytes())) {
            PDAcroForm fields = page.getDocumentCatalog().getAcroForm();
            fields.getField("name").setValue(name);
            fields.getField("flight").setValue(flight);
            fields.getField("total").setValue(dollars + " dollars");
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            page.save(out);
            return out.toByteArray();
        }
    }
}
