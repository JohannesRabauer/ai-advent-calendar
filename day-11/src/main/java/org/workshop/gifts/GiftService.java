package org.workshop.gifts;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class GiftService {

    private final List<Gift> gifts = List.of(
            new Gift("g1", "Wooden train", "Mia", 800, LocalDate.of(2026, 12, 24)),
            new Gift("g2", "Picture book", "Noah", 350, LocalDate.of(2026, 12, 23)),
            new Gift("g3", "Rocking horse", "Emma", 4200, LocalDate.of(2026, 12, 24)),
            new Gift("g4", "Paint set", "Ben", 500, LocalDate.of(2026, 12, 22)),
            new Gift("g5", "Tin drum", "Lena", 650, LocalDate.of(2026, 12, 23)));

    public List<Gift> findAll() {
        return gifts;
    }

    public Optional<Gift> findById(String id) {
        return gifts.stream().filter(g -> g.id().equals(id)).findFirst();
    }
}
