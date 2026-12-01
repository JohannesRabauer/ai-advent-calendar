package shop;

/**
 * A guest has no account: no loyalty points, and checkout only needs an email.
 */
public class Customer {

    private final String email;
    private final boolean registered;
    private int loyaltyPoints;

    public Customer(String email, boolean registered) {
        this.email = email;
        this.registered = registered;
    }

    public String email() {
        return email;
    }

    public boolean isGuest() {
        return !registered;
    }

    public int loyaltyPoints() {
        return loyaltyPoints;
    }

    void addPoints(int points) {
        loyaltyPoints += points;
    }

    void removePoints(int points) {
        loyaltyPoints -= points;
    }
}
