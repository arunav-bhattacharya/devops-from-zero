package cloudbird;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.util.concurrent.Executors;

/** Cloudbird, the booking app of a small airline: the price of a flight, and the boarding pass. */
public class App {
    interface Page {
        byte[] make() throws IOException;
    }

    public static void main(String[] args) throws IOException {
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.setExecutor(Executors.newFixedThreadPool(8));
        int total = Fare.total(120, 2);
        page(server, "/", "text/plain", () -> ("Cloudbird: 120 dollars and 2 bags are " + total + " dollars\n").getBytes());
        page(server, "/pass", "image/png", () -> BoardingPass.make("Frank", "CB 204", "12A"));
        server.start();
        System.out.println("Cloudbird listens on port " + port);
    }

    /** One address of the app. If the page cannot be made, the customer gets an error page, and the log gets the cause. */
    static void page(HttpServer server, String path, String type, Page page) {
        server.createContext(path, request -> {
            try {
                send(request, 200, type, page.make());
            } catch (IOException | RuntimeException | Error fault) {
                System.out.println("GET " + path + " 500 " + fault);
                send(request, 500, "text/plain", "Sorry, something went wrong.\n".getBytes());
            }
        });
    }

    static void send(HttpExchange request, int status, String type, byte[] body) throws IOException {
        if (status == 200) System.out.println("GET " + request.getRequestURI().getPath() + " 200");
        request.getResponseHeaders().set("Content-Type", type);
        request.sendResponseHeaders(status, body.length);
        request.getResponseBody().write(body);
        request.close();
    }
}
