# Cloudbird: an app with two PDF libraries

Cloudbird is the booking app of a small airline. It makes an invoice and a bag label, each one as a PDF. This folder is the practice for the lesson "Which version of a library do you get?". It starts with a fault: the build is green, and each invoice fails.

You need Java 21 or newer. The wrapper gets Gradle 9.8.2, and Gradle gets PDFBox and JUnit from Maven Central.

```bash
./gradlew -p bag-labels publish
./gradlew build
./gradlew :app:run
```

The first command makes the library for bag labels and puts it into the folder `repo/`. The last command starts the app on port 8080. Open http://localhost:8080/label and http://localhost:8080/invoice, or set a different port with `PORT=8081` in front of the command. Stop the app with Ctrl+C.

| Folder | What it is |
|---|---|
| `app/` | The app, with the fault |
| `bag-labels/` | The library for bag labels, a build of its own. It uses PDFBox 3.0.5 |
| `steps/one-version/` | The repair: PDFBox 3.0.5 in the build file, the new call, and a test that makes an invoice |
| `steps/two-projects/` | The build with two projects, `app` and `documents`, and a version catalog |

PDFBox keeps a list of your fonts in the file `~/.pdfbox.cache`. You can delete it.

To use a step, copy it over the project. For the second step, first delete the three files that move to `documents`:

```bash
cp -R steps/one-version/. .

rm app/src/main/java/cloudbird/Invoice.java
rm app/src/test/java/cloudbird/InvoiceTest.java
rm app/src/main/resources/invoice-form.pdf
cp -R steps/two-projects/. .
```
