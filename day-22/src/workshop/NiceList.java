package workshop;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

/** The Nice List: which children are on it, and what they wished for. */
public class NiceList {

    private final Map<String, String> wishByChild = new LinkedHashMap<>();

    public void add(String child, String wish) {
        wishByChild.put(child, wish);
    }

    public Optional<String> wishOf(String child) {
        return Optional.ofNullable(wishByChild.get(child));
    }

    public int size() {
        return wishByChild.size();
    }

    public Map<String, String> all() {
        return Map.copyOf(wishByChild);
    }
}
