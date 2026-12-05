package workshop;

import java.util.List;

/** Puts gifts into the order the sleigh should load them. */
public interface GiftSorter {

    String name();

    List<Gift> sort(List<Gift> gifts);
}
