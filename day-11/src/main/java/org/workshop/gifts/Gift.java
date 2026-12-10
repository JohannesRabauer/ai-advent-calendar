package org.workshop.gifts;

import java.time.LocalDate;

/** A gift waiting in the workshop. */
public record Gift(String id, String name, String child, int weightGrams, LocalDate deadline) {
}
