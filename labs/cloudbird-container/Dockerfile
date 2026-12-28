FROM eclipse-temurin:21-jdk
WORKDIR /src
COPY . .
RUN ./gradlew --no-daemon installDist
CMD ["java", "-Xmx1g", \
    "-cp", "app/build/install/app/lib/*", "cloudbird.App"]
