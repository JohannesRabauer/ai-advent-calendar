# Agent instructions

A Maven project (use the wrapper, `./mvnw`, on Windows `mvnw.cmd`) with two modules:

- `app`: the wrapping stations. `workshop.stations` holds 40 station classes that
  call the in-house API `Gift.wrap(String)`. That method is deprecated, the new one is
  `Gift.wrap(Paper)`. `Ribbon.wrap(String)` is a different method and stays as it is.
- `recipes`: empty module for OpenRewrite recipes. Its `pom.xml` already has `rewrite-java`,
  `rewrite-test` and JUnit 5 with matching versions.

Compile and run the app:

```bash
./mvnw -q compile
java -cp app/target/classes workshop.Workshop
```

Build and test the recipes, and install them locally so the plugin can find them:

```bash
./mvnw -pl recipes -am install
```

The `rewrite-maven-plugin` is in `app/pom.xml` with no recipe set. Run a recipe from the
`recipes` module on the app like this (first run downloads dependencies, give it a few minutes):

```bash
./mvnw -pl app rewrite:run -Drewrite.recipeArtifactCoordinates=workshop:recipes:1.0 -Drewrite.activeRecipes=<fully qualified recipe name>
```

`rewrite:dryRun` does the same without changing files (it writes a patch to
`app/target/rewrite/rewrite.patch`).
