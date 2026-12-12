package workshop;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import org.junit.jupiter.api.Test;

class DeadlineCalendarTest {

    private static final ZoneId ALPS = ZoneId.of("Europe/Berlin");

    private static DeadlineCalendar calendarAt(String instant) {
        return new DeadlineCalendar(Clock.fixed(Instant.parse(instant), ALPS));
    }

    private static Gift dueOn(LocalDate day) {
        return new Gift("g", "Gift", 500, Size.SMALL, day);
    }

    @Test
    void giftDueTodayHasZeroDaysLeft() {
        DeadlineCalendar calendar = calendarAt("2026-12-20T09:00:00Z");
        assertEquals(0, calendar.daysLeft(dueOn(LocalDate.of(2026, 12, 20))));
    }

    @Test
    void countsDaysInDecember() {
        DeadlineCalendar calendar = calendarAt("2026-12-20T09:00:00Z");
        assertEquals(4, calendar.daysLeft(dueOn(LocalDate.of(2026, 12, 24))));
    }

    @Test
    void giftIsLateAfterItsDeadline() {
        DeadlineCalendar calendar = calendarAt("2026-12-25T09:00:00Z");
        assertTrue(calendar.isLate(dueOn(LocalDate.of(2026, 12, 24))));
        assertFalse(calendar.isLate(dueOn(LocalDate.of(2026, 12, 25))));
    }

    @Test
    void countsDaysAcrossTheSpringClockChange() {
        // Berlin switches to summer time on Sunday 2026-03-29, so that day only has 23 hours.
        DeadlineCalendar calendar = calendarAt("2026-03-28T09:00:00Z");
        assertEquals(2, calendar.daysLeft(dueOn(LocalDate.of(2026, 3, 30))));
    }
}
