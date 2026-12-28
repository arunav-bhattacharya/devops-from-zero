plugins { application }
java { sourceCompatibility = JavaVersion.VERSION_21 }

application { mainClass = "cloudbird.App" }

repositories {
    mavenCentral()
}

dependencies {
    testImplementation("org.junit.jupiter:junit-jupiter:6.1.3")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

tasks.test {
    useJUnitPlatform()
}
