package cloudbird;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.multipdf.PDFMergerUtility;
import org.apache.pdfbox.pdmodel.PDDocument;

/** The travel papers: the invoice and the bag label in one PDF. */
public class Papers {
    public static byte[] join(byte[] first, byte[] second) throws IOException {
        try (PDDocument all = Loader.loadPDF(first); PDDocument more = Loader.loadPDF(second)) {
            new PDFMergerUtility().appendDocument(all, more);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            all.save(out);
            return out.toByteArray();
        }
    }
}
