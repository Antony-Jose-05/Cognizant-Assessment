import java.util.HashMap;
import java.util.Map;

public class Exercise7_Financial_Forecasting {
    public static double findAvgRate(double[] oldRates) {
        double total = 0.0;

        for (double r : oldRates) {
            total += r;
        }

        return total / oldRates.length;
    }

    public static double forecastRecursive(double nowValue, double growth, int year) {
        if (year == 0) {
            return nowValue;
        }

        return forecastRecursive(nowValue, growth, year - 1) * (1 + growth);
    }

    public static double forecastMemo(double nowValue, double growth, int year, Map<Integer, Double> memo) {
        if (memo.containsKey(year)) {
            return memo.get(year);
        }

        double ans = forecastMemo(nowValue, growth, year - 1, memo) * (1 + growth);
        memo.put(year, ans);
        return ans;
    }

    public static void main(String[] args) {
        double presentVal = 12000.0;
        double[] pastGrowth = {0.08, 0.06, 0.09, 0.07, 0.1};
        double avg = findAvgRate(pastGrowth);
        Map<Integer, Double> cache = new HashMap<>();
        cache.put(0, presentVal);

        System.out.printf("Current value : %.2f%n", presentVal);
        System.out.printf("Avg growth    : %.2f%%%n%n", avg * 100);

        for (int yr = 1; yr <= 10; yr++) {
            double slowVal = forecastRecursive(presentVal, avg, yr);
            double fastVal = forecastMemo(presentVal, avg, yr, cache);

            System.out.printf("Year %d -> recursive: %.2f , memoized: %.2f%n", yr, slowVal, fastVal);
        }

        System.out.println();
        System.out.println("Recursive version keeps doing old work again when years increase.");
        System.out.println("Memo version stores earlier answers, so it gets cleaner for repeat use.");
    }
}
