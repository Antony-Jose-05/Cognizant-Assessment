import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

public class Exercise4_AAA_Fixtures_Teardown {
    private final List<String> things = new ArrayList<>();

    public void addThing(String item) {
        things.add(item);
    }

    public boolean removeThing(String item) {
        return things.remove(item);
    }

    public int size() {
        return things.size();
    }

    public boolean hasThing(String item) {
        return things.contains(item);
    }

    public void clearItems() {
        things.clear();
    }
}

class Exercise4_AAA_Fixtures_TeardownTest {
    private static int hitCount;
    private Exercise4_AAA_Fixtures_Teardown bag;

    @BeforeAll
    static void beforeAll() {
        hitCount = 0;
        System.out.println("starting fixture tests");
    }

    @AfterAll
    static void afterAll() {
        System.out.println("tests done, count = " + hitCount);
    }

    @BeforeEach
    void setUp() {
        bag = new Exercise4_AAA_Fixtures_Teardown();
        bag.addThing("pen");
        bag.addThing("book");
        hitCount++;
    }

    @AfterEach
    void tearDown() {
        bag.clearItems();
    }

    @Test
    void addThingTest() {
        // Arrange
        String newOne = "scale";

        // Act
        bag.addThing(newOne);

        // Assert
        assertTrue(bag.hasThing(newOne));
        assertEquals(3, bag.size());
    }

    @Test
    void removeThingTest() {
        // Arrange
        String oldOne = "pen";

        // Act
        boolean removed = bag.removeThing(oldOne);

        // Assert
        assertTrue(removed);
        assertFalse(bag.hasThing(oldOne));
        assertEquals(1, bag.size());
    }
}
