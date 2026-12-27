#!/bin/sh
# Usage: KEYSTORE=path KSPASS=password ./build.sh   (needs aapt, javac, dalvik-exchange, zipalign, apksigner)
set -e
J=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
mkdir -p out && rm -rf out/*
for v in release debug; do
  mkdir -p out/$v/obj out/$v/gen; D=""; [ $v = debug ] && D=--debug-mode
  aapt package -f -m $D -J out/$v/gen -M AndroidManifest.xml -S res -I $J --min-sdk-version 24 --target-sdk-version 34 -F out/$v/u.apk
  javac -nowarn -source 8 -target 8 -cp $J -d out/$v/obj src/app/nebula/*.java out/$v/gen/app/nebula/R.java
  dalvik-exchange --dex --min-sdk-version=24 --output=out/$v/classes.dex out/$v/obj
  (cd out/$v && aapt add u.apk classes.dex >/dev/null && zipalign -f 4 u.apk a.apk)
  apksigner sign --ks "$KEYSTORE" --ks-pass pass:"$KSPASS" --out out/homelauncher-nebula-3.0-$v.apk out/$v/a.apk
  apksigner verify out/homelauncher-nebula-3.0-$v.apk
done
