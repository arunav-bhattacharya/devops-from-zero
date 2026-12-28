plugins {
    `java-library`
    `maven-publish`
}
java { sourceCompatibility = JavaVersion.VERSION_21 }

group = "com.example"
version = "1.4.0"

repositories {
    mavenCentral()
}

dependencies {
    implementation("org.apache.pdfbox:pdfbox:3.0.5")
}

publishing {
    publications { create<MavenPublication>("library") { from(components["java"]) } }
    repositories { maven { url = uri("../repo") } }
}
