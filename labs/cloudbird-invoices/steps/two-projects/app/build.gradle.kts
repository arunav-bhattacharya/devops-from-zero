plugins { application }
java { sourceCompatibility = JavaVersion.VERSION_21 }

application { mainClass = "cloudbird.App" }

dependencies {
    implementation(project(":documents"))
    implementation(libs.pdfbox)
    implementation(libs.bag.labels)

    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testRuntimeOnly(libs.junit.launcher)
}

tasks.test {
    useJUnitPlatform()
}
