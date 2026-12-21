import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import workshop.Gift;
import workshop.Size;
import workshop.SleighPacker;

/** Acceptance check for task 5 in TASKS.md. */
public class SleighPackerCheck {

    record Case(int capacity, int maxGifts, int[] weights, int fewestTrips) {
    }

    public static void main(String[] args) {
        List<Case> cases = List.of(
            new Case(800, 3, new int[] {350, 400, 190, 150, 140, 110, 350, 450}, 3),
            new Case(600, 3, new int[] {280, 130, 240, 140, 330, 310, 260, 140, 260, 160}, 4),
            new Case(1000, 5, new int[] {360, 410, 310, 410, 310, 310, 410, 380, 330, 470}, 4),
            new Case(1000, 3, new int[] {210, 140, 150, 520, 540, 400, 470, 100}, 3),
            new Case(800, 5, new int[] {140, 250, 390, 410, 260, 410, 270, 450, 300, 250}, 4),
            new Case(600, 4, new int[] {110, 350, 120, 170, 110, 270, 170, 300, 100}, 3),
            new Case(1000, 5, new int[] {440, 430, 470, 270, 260, 470, 450, 260, 210, 430, 340, 240, 200, 170}, 5),
            new Case(1000, 4, new int[] {320, 340, 160, 280, 260, 400, 210, 170, 240, 280, 430, 310, 150, 360}, 4));
        int number = 0;
        for (Case c : cases) {
            number++;
            List<Gift> gifts = new ArrayList<>();
            for (int i = 0; i < c.weights().length; i++) {
                gifts.add(new Gift("g" + i, "Gift " + i, c.weights()[i], Size.MEDIUM, LocalDate.of(2026, 12, 24)));
            }
            List<List<Gift>> trips = SleighPacker.pack(gifts, c.capacity(), c.maxGifts());
            Set<String> seen = new HashSet<>();
            for (List<Gift> trip : trips) {
                int weight = trip.stream().mapToInt(Gift::weightGrams).sum();
                expect(weight <= c.capacity(), "case " + number + ": a trip carries " + weight + " g, capacity is " + c.capacity());
                expect(trip.size() <= c.maxGifts(), "case " + number + ": a trip has " + trip.size() + " gifts, the limit is " + c.maxGifts());
                for (Gift g : trip) {
                    expect(seen.add(g.id()), "case " + number + ": gift " + g.id() + " is in two trips");
                }
            }
            expect(seen.size() == gifts.size(), "case " + number + ": every gift must be in a trip");
            expect(trips.size() == c.fewestTrips(),
                    "case " + number + ": " + trips.size() + " trips, but " + c.fewestTrips() + " are possible");
        }
        expect(SleighPacker.pack(List.of(), 1000, 3).isEmpty(), "no gifts, no trips");
        boolean rejected = false;
        try {
            SleighPacker.pack(List.of(new Gift("x", "Anvil", 1500, Size.LARGE, LocalDate.of(2026, 12, 24))), 1000, 3);
        } catch (IllegalArgumentException e) {
            rejected = true;
        }
        expect(rejected, "a gift heavier than the capacity throws IllegalArgumentException");
        System.out.println("sleigh packer ok (" + cases.size() + " cases)");
    }

    private static void expect(boolean ok, String what) {
        if (!ok) {
            throw new AssertionError("FAILED: " + what);
        }
    }
}
