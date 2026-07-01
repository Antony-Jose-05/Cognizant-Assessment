interface Document {
    void open();
    String getFileType();
}

class WordDocument implements Document {
    public void open() {
        System.out.println("Opening Word file...");
    }

    public String getFileType() {
        return "Word Document";
    }
}

class PdfDocument implements Document {
    public void open() {
        System.out.println("Opening PDF file...");
    }

    public String getFileType() {
        return "PDF Document";
    }
}

class ExcelDocument implements Document {
    public void open() {
        System.out.println("Opening Excel sheet...");
    }

    public String getFileType() {
        return "Excel Document";
    }
}

abstract class DocumentFactory {
    public abstract Document createDocument();

    public void showDoc() {
        Document doc = createDocument();
        System.out.println("Created: " + doc.getFileType());
        doc.open();
    }
}

class WordFactory extends DocumentFactory {
    public Document createDocument() {
        return new WordDocument();
    }
}

class PdfFactory extends DocumentFactory {
    public Document createDocument() {
        return new PdfDocument();
    }
}

class ExcelFactory extends DocumentFactory {
    public Document createDocument() {
        return new ExcelDocument();
    }
}

public class Exercise2_Factory_Method_Pattern {
    public static void main(String[] args) {
        DocumentFactory a = new WordFactory();
        DocumentFactory b = new PdfFactory();
        DocumentFactory c = new ExcelFactory();

        a.showDoc();
        System.out.println();
        b.showDoc();
        System.out.println();
        c.showDoc();
    }
}
