package cloudbird;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class FareTest {
    @Test
    void twoBags() {
        assertEquals(170, Fare.total(120, 2));
    }
}
