package cloudbird;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.example.labels.BagLabel;
import org.junit.jupiter.api.Test;

/** Makes the papers with the libraries that the app has when it runs. */
class PapersTest {
    @Test
    void joinsInvoiceAndLabel() throws Exception {
        byte[] invoice = Invoice.make("Hanna", "CB 204", 170);
        byte[] papers = Papers.join(invoice, BagLabel.make("Hanna", "CB 204"));
        assertEquals("%PDF-", new String(papers, 0, 5));
    }
}
