# Les méthodes appelées depuis JavaScript doivent conserver leur nom.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
