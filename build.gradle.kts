buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        // GeckoView depends on a newer Kotlin stdlib than AGP's default compiler can read.
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.5.0")
    }
}

plugins {
    id("com.android.application") version "9.5.3" apply false
}
