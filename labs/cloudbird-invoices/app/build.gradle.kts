plugins { application }
java { sourceCompatibility = JavaVersion.VERSION_21 }

application { mainClass = "cloudbird.App" }

dependencies {
    implementation("org.apache.pdfbox:pdfbox:2.0.35")
    implementation("com.example:bag-labels:1.4.0")

    testImplementation("org.junit.jupiter:junit-jupiter:6.1.3")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

tasks.test {
    useJUnitPlatform()
}
