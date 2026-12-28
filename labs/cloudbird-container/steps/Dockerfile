FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY gradlew .
COPY gradle/ gradle/
RUN ./gradlew --version
COPY . .
RUN --mount=type=cache,target=/root/.gradle/caches \
    ./gradlew --no-daemon installDist

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/app/build/install/app/lib/ lib/
USER 10001
CMD ["java", "-XX:MaxRAMPercentage=75", "-cp", "lib/*", "cloudbird.App"]
