package cloudbird;

import java.awt.Color;
import java.awt.Font;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Random;
import javax.imageio.ImageIO;

/** A boarding pass as a picture for the phone: the name, the flight, the seat and a code for the gate. */
public class BoardingPass {
    static final int WIDTH = 1200;
    static final int HEIGHT = 1800;

    public static byte[] make(String name, String flight, String seat) throws IOException {
        // 1200 x 1800 points with 4 bytes each: about 8 MB of the heap, only for this one picture
        BufferedImage picture = new BufferedImage(WIDTH, HEIGHT, BufferedImage.TYPE_INT_RGB);
        Graphics2D pen = picture.createGraphics();
        pen.setColor(Color.WHITE);
        pen.fillRect(0, 0, WIDTH, HEIGHT);
        pen.setColor(Color.BLACK);
        pen.setFont(new Font(Font.SANS_SERIF, Font.BOLD, 90));
        pen.drawString(name, 100, 200);
        pen.drawString("Flight " + flight, 100, 340);
        pen.drawString("Seat " + seat, 100, 480);
        Random dots = new Random((name + flight + seat).hashCode());
        for (int x = 0; x < 25; x++) {
            for (int y = 0; y < 25; y++) {
                if (dots.nextBoolean()) pen.fillRect(100 + x * 40, 650 + y * 40, 40, 40);
            }
        }
        pen.dispose();
        ByteArrayOutputStream file = new ByteArrayOutputStream();
        ImageIO.write(picture, "png", file);
        return file.toByteArray();
    }
}
