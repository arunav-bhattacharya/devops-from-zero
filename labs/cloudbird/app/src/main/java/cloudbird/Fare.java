package cloudbird;

/** The price of one flight: the ticket, and an amount for each bag. */
public class Fare {
    static final int BAG = 25;

    public static int total(int ticket, int bags) {
        return ticket + bags * BAG;
    }
}
