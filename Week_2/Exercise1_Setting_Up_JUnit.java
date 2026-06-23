import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

public class Exercise1_Setting_Up_JUnit {
    public int addNum(int a, int b) {
        int res = a + b;
        return res;
    }

    public int subNum(int a, int b) {
        return a - b;
    }

    public boolean isEven(int val) {
        return val % 2 == 0;
    }
}

class Exercise1_Setting_Up_JUnitTest {
    private final Exercise1_Setting_Up_JUnit calc = new Exercise1_Setting_Up_JUnit();

    @Test
    void addNumTest() {
        assertEquals(9, calc.addNum(4, 5));
    }

    @Test
    void subNumTest() {
        assertEquals(3, calc.subNum(8, 5));
    }

    @Test
    void isEvenTest() {
        assertTrue(calc.isEven(12));
        assertFalse(calc.isEven(7));
    }
}
