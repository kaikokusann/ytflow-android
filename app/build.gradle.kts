plugins {
    id("com.android.application")
}

android {
    namespace = "dev.ytchatplayer.app"
    compileSdk {
        version = release(37) { minorApiLevel = 2 }
    }
    buildToolsVersion = "37.0.0"

    defaultConfig {
        applicationId = "dev.ytchatplayer.app"
        minSdk = 33
        targetSdk = 37
        versionCode = 10
        versionName = "1.1.2"

        ndk {
            abiFilters += "arm64-v8a"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    androidResources {
        ignoreAssetsPattern = ""
    }
}

dependencies {
    implementation("com.google.android.material:material:1.14.0")
    implementation("org.mozilla.geckoview:geckoview:162.0.20261214154921")
}
