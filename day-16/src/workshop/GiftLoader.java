package workshop;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.List;

/** Reads the gifts that wait in the workshop from a CSV file. */
public class GiftLoader {

    public static List<Gift> load(Path file) throws IOException {
        return Files.readAllLines(file).stream()
                .skip(1)
                .filter(line -> !line.isBlank())
                .map(GiftLoader::parse)
                .toList();
    }

    private static Gift parse(String line) {
        String[] c = line.split(",");
        return new Gift(c[0], c[1], Integer.parseInt(c[2]), sizeOf(c[3]), LocalDate.parse(c[4]));
    }

    private static Size sizeOf(String text) {
        return switch (text.trim().toLowerCase()) {
            case "small" -> Size.SMALL;
            case "large" -> Size.LARGE;
            default -> Size.MEDIUM;
        };
    }
}
