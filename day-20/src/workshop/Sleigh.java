package workshop;

import java.util.List;

/** The sleigh: how much it may carry, and whether today's load is too heavy. */
public class Sleigh {

    /** The reindeer won't lift more than this. */
    public static final int MAX_LOAD_KG = 300;

    /**
     * Total weight of the gifts in whole kilograms, rounded up,
     * because the load limit is a hard limit.
     */
    public static int loadKg(List<Gift> gifts) {
        int grams = 0;
        for (Gift gift : gifts) {
            grams += gift.weightGrams();
        }
        return (grams + 999) / 1000;
    }

    public static boolean canTakeOff(List<Gift> gifts) {
        return loadKg(gifts) <= MAX_LOAD_KG;
    }
}
