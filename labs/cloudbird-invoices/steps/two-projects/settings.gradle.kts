rootProject.name = "cloudbird"

dependencyResolutionManagement {
    repositories {
        mavenCentral()
        maven { url = uri("repo") }
    }
}

include("app", "documents")
