package cloudbird;

import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;

/** Cloudbird, the booking app of a small airline: GET / gives the price of a flight with two bags. */
public class App {
    public static void main(String[] args) throws IOException {
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/", request -> {
            byte[] text = ("Cloudbird: 120 dollars and 2 bags are "
                    + Fare.total(120, 2) + " dollars\n").getBytes();
            request.sendResponseHeaders(200, text.length);
            request.getResponseBody().write(text);
            request.close();
        });
        server.start();
        System.out.println("Cloudbird listens on port " + port);
    }
}
