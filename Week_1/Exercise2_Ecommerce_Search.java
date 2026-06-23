import java.util.Arrays;

class Product {
    int productId;
    String productName;
    String category;

    Product(int id, String name, String cat) {
        this.productId = id;
        this.productName = name;
        this.category = cat;
    }

    public String toString() {
        return productId + " - " + productName + " (" + category + ")";
    }
}

public class Exercise2_Ecommerce_Search {
    public static Product linearSearch(Product[] items, String name) {
        for (Product p : items) {
            if (p.productName.equalsIgnoreCase(name)) {
                return p;
            }
        }

        return null; // linear search goes O(n)
    }

    public static Product binarySearch(Product[] items, String name) {
        int left = 0;
        int right = items.length - 1;

        while (left <= right) {
            int mid = (left + right) / 2;
            int check = items[mid].productName.compareToIgnoreCase(name);

            if (check == 0) {
                return items[mid];
            } else if (check < 0) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return null; // binary one is O(log n) after sorting
    }

    public static void main(String[] args) {
        Product[] arr = {
            new Product(101, "Mouse", "Electronics"),
            new Product(102, "Keyboard", "Electronics"),
            new Product(103, "Shoes", "Fashion"),
            new Product(104, "Notebook", "Stationery"),
            new Product(105, "Bottle", "Home"),
            new Product(106, "Charger", "Electronics"),
            new Product(107, "Backpack", "Travel"),
            new Product(108, "Watch", "Fashion"),
            new Product(109, "Headphones", "Electronics"),
            new Product(110, "Desk Lamp", "Home")
        };

        String itemToFind = "Keyboard";

        Product found1 = linearSearch(arr, itemToFind);

        Product[] sorted = Arrays.copyOf(arr, arr.length);
        Arrays.sort(sorted, (x, y) -> x.productName.compareToIgnoreCase(y.productName));
        Product found2 = binarySearch(sorted, itemToFind);

        System.out.println("Searching item: " + itemToFind);
        System.out.println("Linear Search Result  : " + found1);
        System.out.println("Binary Search Result  : " + found2);
        System.out.println("Best case for both is when item comes fast.");
        System.out.println("Worst case linear is all scan, binary is much less checks.");
    }
}
