import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

public class Exercise3_Assertions_JUnit {
    public int total(int a, int b) {
        return a + b;
    }

    public boolean isPass(int mark) {
        return mark >= 35;
    }

    public String getCoupon(String type) {
        if ("fest".equalsIgnoreCase(type)) {
            return "SAVE10";
        }

        return null;
    }

    public String makeName(String first) {
        return first + " user";
    }

    public int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException("zero not allowed");
        }

        return a / b;
    }
}

class Exercise3_Assertions_JUnitTest {
    private final Exercise3_Assertions_JUnit helper = new Exercise3_Assertions_JUnit();

    @Test
    void testAssertions() {
        assertEquals(5, helper.total(2, 3)); // checks normal sum
        assertNotEquals(10, helper.total(2, 3)); // makes sure wrong value not coming
        assertTrue(helper.isPass(60)); // pass mark should be true
        assertFalse(helper.isPass(12)); // low mark should fail
        assertNull(helper.getCoupon("other")); // no coupon for unknown type
        assertNotNull(helper.getCoupon("fest")); // known type should return a code
        assertThrows(IllegalArgumentException.class, () -> helper.divide(4, 0)); // zero divide must throw
        assertAll("group checks",
                () -> assertEquals("Ram user", helper.makeName("Ram")), // checks built text
                () -> assertTrue(helper.total(4, 1) > 3) // one more small check
        );
    }
}
