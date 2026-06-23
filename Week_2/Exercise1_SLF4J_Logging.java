import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class Exercise1_SLF4J_Logging {
    private static final Logger log = LoggerFactory.getLogger(Exercise1_SLF4J_Logging.class);

    public static void main(String[] args) {
        checkOrder("cust-104", 0, -55.0);
    }

    public static void checkOrder(String userId, int itemCount, double amount) {
        log.trace("Started order check for {}", userId);
        log.debug("Item count for {} is {}", userId, itemCount);
        log.info("Trying checkout for user {}", userId);

        if (itemCount <= 0) {
            log.warn("User {} tried checkout with empty cart", userId);
        }

        try {
            validateAmount(amount);
            log.info("Amount {} accepted for {}", amount, userId);
        } catch (IllegalArgumentException ex) {
            log.error("Amount issue for {} with value {}", userId, amount, ex);
        }
    }

    private static void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("amount should be positive");
        }
    }
}
