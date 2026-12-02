package dock;

/**
 * A wrapped gift waiting at the loading dock.
 *
 * @param weightGrams weight with the wrapping paper, in grams
 */
public record Gift(String id, String name, int weightGrams, Size size) {
}
