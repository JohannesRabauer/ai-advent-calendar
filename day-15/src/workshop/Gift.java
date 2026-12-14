package workshop;

import java.time.LocalDate;

/**
 * A gift waiting in the workshop.
 *
 * @param weightGrams weight with the wrapping paper, in grams
 * @param deadline    the day it has to leave the workshop
 */
public record Gift(String id, String name, int weightGrams, Size size, LocalDate deadline) {
}
