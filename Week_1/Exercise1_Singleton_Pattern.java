class Logger {
    private static volatile Logger obj;
    private int lineCount;

    private Logger() {
        lineCount = 0;
    }

    public static Logger getInstance() {
        if (obj == null) {
            synchronized (Logger.class) {
                // avoids making 2 objs when 2 threads come same time
                if (obj == null) {
                    obj = new Logger();
                }
            }
        }

        return obj;
    }

    public void log(String msg) {
        lineCount++;
        System.out.println("Log " + lineCount + " : " + msg);
    }
}

public class Exercise1_Singleton_Pattern {
    public static void main(String[] args) {
        Logger log1 = Logger.getInstance();
        Logger log2 = Logger.getInstance();

        log1.log("first message");
        log2.log("second message");

        System.out.println("hash 1 = " + log1.hashCode());
        System.out.println("hash 2 = " + log2.hashCode());
        System.out.println("Same object? " + (log1 == log2));
    }
}
