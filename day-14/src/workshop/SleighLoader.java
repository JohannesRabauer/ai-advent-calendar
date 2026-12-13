package workshop;

import java.util.ArrayList;
import java.util.List;

/**
 * Decides which crates go on which sleigh trip.
 */
public class SleighLoader {

    /**
     * Splits the crates into trips. A trip may carry at most {@code capacityKg}.
     *
     * Loads the crates in the order they come. When the next crate does not fit,
     * the sleigh leaves and a new trip starts.
     */
    public static List<List<Crate>> plan(List<Crate> crates, int capacityKg) {
        List<List<Crate>> trips = new ArrayList<>();
        List<Crate> trip = new ArrayList<>();
        int load = 0;
        for (Crate crate : crates) {
            if (load + crate.weightKg() > capacityKg) {
                trips.add(trip);
                trip = new ArrayList<>();
                load = 0;
            }
            trip.add(crate);
            load += crate.weightKg();
        }
        if (!trip.isEmpty()) {
            trips.add(trip);
        }
        return trips;
    }
}
