package cloudbird;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class InvoiceTest {
    @Test
    void makesOnePdf() throws Exception {
        byte[] invoice = Invoice.make("Hanna", "CB 204", 170);
        assertEquals("%PDF-", new String(invoice, 0, 5));
    }
}
