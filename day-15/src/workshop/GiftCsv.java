package workshop;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/** Reads gifts from CSV lines: {@code id;name;weightGrams;size;deadline}. */
public final class GiftCsv {

    private GiftCsv() {
    }

    public static List<Gift> parse(List<String> lines) {
        List<Gift> gifts = new ArrayList<>();
        for (String line : lines) {
            if (line.isBlank() || line.startsWith("#")) {
                continue;
            }
            String[] cols = line.split(";", -1);
            String name = cols[1].isBlank() ? null : cols[1].trim();
            gifts.add(new Gift(
                    cols[0].trim(),
                    name,
                    Integer.parseInt(cols[2].trim()),
                    Size.valueOf(cols[3].trim().toUpperCase()),
                    LocalDate.parse(cols[4].trim())));
        }
        return gifts;
    }
}
