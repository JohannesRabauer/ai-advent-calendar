package workshop;

import java.time.Clock;
import java.time.Duration;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.temporal.ChronoUnit;

/** Tells how many days a gift has left before it must leave the workshop. */
public class DeadlineCalendar {

    private final Clock clock;
    private final ZoneId zone;

    public DeadlineCalendar(Clock clock) {
        this.clock = clock;
        this.zone = clock.getZone();
    }

    /** Whole days from today until the gift's deadline day. 0 means: it has to leave today. */
    public long daysLeft(Gift gift) {
        ZonedDateTime startOfToday = ZonedDateTime.now(clock).truncatedTo(ChronoUnit.DAYS);
        ZonedDateTime startOfDeadline = gift.deadline().atStartOfDay(zone);
        return Duration.between(startOfToday, startOfDeadline).toDays();
    }

    /** True when the deadline day has already passed. */
    public boolean isLate(Gift gift) {
        return daysLeft(gift) < 0;
    }
}
