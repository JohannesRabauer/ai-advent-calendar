# Agent instructions

A small Java workshop in `src/main/java/workshop`: gifts and a sorter that decides the loading
order. Java 21, Maven Wrapper (`./mvnw`, `mvnw.cmd` on Windows).

- Build and test: `./mvnw verify` runs the tests and then three gates: Checkstyle, PMD and
  SpotBugs. Any finding fails the build. The gates are set up in `pom.xml` and `config/`: do not
  change them, and never suppress a warning.
- Run the app: `./mvnw -q compile`, then `java -cp target/classes workshop.Workshop`.
- Tests are JUnit 5 in `src/test/java`. Public classes need a Javadoc comment.
- Terms the team settles go in `GLOSSARY.md`, decisions the agent took on its own in `DECISIONS.md`.
