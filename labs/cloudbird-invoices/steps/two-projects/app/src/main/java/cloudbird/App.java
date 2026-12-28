package cloudbird;

import com.example.labels.BagLabel;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;

/** Cloudbird, the booking app of a small airline: the price, the bag label, the invoice and the travel papers of one flight. */
public class App {
    interface Page {
        byte[] make() throws IOException;
    }

    public static void main(String[] args) throws IOException {
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        int total = Fare.total(120, 2);
        page(server, "/", "text/plain", () -> ("Cloudbird: 120 dollars and 2 bags are " + total + " dollars\n").getBytes());
        page(server, "/label", "application/pdf", () -> BagLabel.make("Hanna", "CB 204"));
        page(server, "/invoice", "application/pdf", () -> Invoice.make("Hanna", "CB 204", total));
        page(server, "/papers", "application/pdf", () ->
                Papers.join(Invoice.make("Hanna", "CB 204", total), BagLabel.make("Hanna", "CB 204")));
        server.start();
        System.out.println("Cloudbird listens on port " + port);
    }

    /** One address of the app. If the page cannot be made, the customer gets an error page, and the log gets the cause. */
    static void page(HttpServer server, String path, String type, Page page) {
        server.createContext(path, request -> {
            try {
                send(request, 200, type, page.make());
            } catch (IOException | LinkageError fault) {
                System.err.println("GET " + path + " 500");
                fault.printStackTrace();
                send(request, 500, "text/plain", "Sorry, something went wrong.\n".getBytes());
            }
        });
    }

    static void send(HttpExchange request, int status, String type, byte[] body) throws IOException {
        request.getResponseHeaders().set("Content-Type", type);
        request.sendResponseHeaders(status, body.length);
        request.getResponseBody().write(body);
        request.close();
    }
}
