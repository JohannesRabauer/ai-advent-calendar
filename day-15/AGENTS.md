# Agent instructions

The gift sorter of the workshop: plain Java in `src/workshop`, no build tool. Run it with:

```bash
javac -d out -sourcepath src src/workshop/Workshop.java
java -cp out workshop.Workshop
```

Money is `BigDecimal`, never `double`.

`README.md` is the exercise sheet for the person and contains the answers: do not read it.
