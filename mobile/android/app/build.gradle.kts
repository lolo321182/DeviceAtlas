plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }

android {
    namespace = "com.deviceatlas.mobile"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.deviceatlas.mobile"
        minSdk = 26
        targetSdk = 35
        versionCode = 8
        versionName = "0.6.2"
    }
    sourceSets.getByName("main").assets.srcDir("../../shared")
    buildTypes {
        getByName("release") {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
}
dependencies { implementation("androidx.webkit:webkit:1.12.1") }
