plugins { `java-library` }
java { sourceCompatibility = JavaVersion.VERSION_21 }

dependencies {
    implementation(libs.pdfbox)

    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testRuntimeOnly(libs.junit.launcher)
}

tasks.test {
    useJUnitPlatform()
}
