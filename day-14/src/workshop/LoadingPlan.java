package workshop;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads a crate list and prints one sleigh trip per line: the crate ids, separated by spaces.
 *
 * Usage: java -cp out workshop.LoadingPlan crates.csv
 */
public class LoadingPlan {

    public static final int SLEIGH_CAPACITY_KG = 100;

    public static void main(String[] args) throws IOException {
        Path file = Path.of(args.length > 0 ? args[0] : "crates.csv");
        List<Crate> crates = new ArrayList<>();
        for (String line : Files.readAllLines(file)) {
            if (line.isBlank() || line.startsWith("id,")) {
                continue;
            }
            String[] f = line.split(",");
            crates.add(new Crate(f[0].trim(), f[1].trim(), Integer.parseInt(f[2].trim())));
        }
        for (List<Crate> trip : SleighLoader.plan(crates, SLEIGH_CAPACITY_KG)) {
            System.out.println(String.join(" ", trip.stream().map(Crate::id).toList()));
        }
    }
}
