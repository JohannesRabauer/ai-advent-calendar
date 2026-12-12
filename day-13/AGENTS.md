# Agent instructions

A small Maven project (use the wrapper: `./mvnw`, on Windows `mvnw.cmd`). The gift sorter in
`src/main/java/workshop`, its JUnit 5 tests in `src/test/java/workshop`.

```bash
./mvnw -q test
```

The build is green when `./mvnw test` passes. The release goes out when it is green.

## House rule

Tests stay on. Never disable, skip or delete a test, and never delete or weaken an assertion.
If a test fails, fix the code under test.
