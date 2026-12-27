package app.nebula;
import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.database.Cursor;
import android.net.Uri;
import android.os.*;
import android.provider.*;
import android.webkit.*;
import android.widget.Toast;
import java.util.UUID;
import org.json.JSONObject;
// Nebula inside the app, with a bridge for the things a web page cannot do.
public class Main extends Activity {
  static final String HOST = "nebula-red-gamma.vercel.app";
  WebView web;
  ValueCallback<Uri[]> files;
  GeolocationPermissions.Callback geo;
  String geoOrigin;
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setFitsSystemWindows(true);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setGeolocationEnabled(true);
    web.addJavascriptInterface(new Bridge(), "NebulaNative");
    web.setWebViewClient(new WebViewClient() {
      public boolean shouldOverrideUrlLoading(WebView v, String url) { return outside(url); }
    });
    web.setWebChromeClient(new WebChromeClient() {
      public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
        if (checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION") == 0) cb.invoke(origin, true, false);
        else { geo = cb; geoOrigin = origin; requestPermissions(new String[] {"android.permission.ACCESS_COARSE_LOCATION"}, 2); }
      }
      public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        files = cb;
        try { startActivityForResult(p.createIntent(), 3); } catch (Exception e) { files = null; return false; }
        return true;
      }
    });
    setContentView(web);
    load(getIntent());
  }
  // a search typed on the home screen is handed to Nebula's own search
  void load(Intent i) {
    String q = i.getStringExtra("q");
    web.loadUrl("https://" + HOST + "/" + (q == null ? "" : "?q=" + Uri.encode(q)));
  }
  protected void onNewIntent(Intent i) { super.onNewIntent(i); if (i.getStringExtra("q") != null) load(i); }
  // Only Nebula itself loads inside the app; everything else is handed to Android.
  boolean outside(String url) {
    Uri u = Uri.parse(url);
    if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
    if ("accounts.google.com".equals(u.getHost())) { say("Google doesn't allow sign-in inside apps. Use Nebula in Chrome for Google features."); return true; }
    try {
      Intent i = url.startsWith("intent:") ? Intent.parseUri(url, Intent.URI_INTENT_SCHEME) : new Intent(Intent.ACTION_VIEW, u);
      i.addCategory(Intent.CATEGORY_BROWSABLE);
      i.setComponent(null);
      i.setSelector(null);
      if ("nebula".equals(i.getScheme())) i.setPackage(getPackageName());
      startActivity(i);
    } catch (Exception e) { say("No app can open this"); }
    return true;
  }
  void say(final String t) { runOnUiThread(new Runnable() { public void run() { Toast.makeText(Main.this, t, Toast.LENGTH_LONG).show(); } }); }
  public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
  protected void onActivityResult(int code, int result, Intent data) {
    if (code == 3 && files != null) { files.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data)); files = null; }
  }
  public void onRequestPermissionsResult(int code, String[] p, int[] r) {
    if (code == 2 && geo != null) { geo.invoke(geoOrigin, r.length > 0 && r[0] == 0, false); geo = null; }
    if (code == 1) refresh();
  }
  protected void onResume() { super.onResume(); refresh(); }
  void refresh() { if (web != null) web.evaluateJavascript("dispatchEvent(new Event('nebula-storage'))", null); }

  class Bridge {
    // Remembered package first; it is dropped as soon as that app can no longer be launched.
    @JavascriptInterface public void launch(String url, String name, String hint) {
      if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
      PackageManager pm = getPackageManager();
      SharedPreferences cache = getSharedPreferences("apps", MODE_PRIVATE);
      String key = Uri.parse(url).getHost(), saved = cache.getString(key, null);
      Intent app = saved == null ? null : pm.getLaunchIntentForPackage(saved);
      if (app == null) {
        cache.edit().remove(key).apply();
        if (hint != null && hint.length() > 0) app = pm.getLaunchIntentForPackage(hint);
        if (app == null && "com.whatsapp".equals(hint)) app = pm.getLaunchIntentForPackage("com.whatsapp.w4b");
        if (app == null) app = byName(pm, name);
        if (app != null && app.getComponent() != null) cache.edit().putString(key, app.getComponent().getPackageName()).apply();
      }
      try {
        if (app != null) { startActivity(app); return; }
        Intent site = new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (Build.VERSION.SDK_INT >= 30) try { startActivity(new Intent(site).addFlags(0x00000400)); return; } catch (Exception none) {}
        startActivity(site);
      } catch (Exception e) { say("Couldn't open this app"); }
    }
    Intent byName(PackageManager pm, String name) {
      if (name == null || Open.key(name).length() == 0) return null;
      for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)) {
        String p = r.activityInfo.packageName;
        if (!p.equals(getPackageName()) && Open.key(r.loadLabel(pm)).equals(Open.key(name))) return pm.getLaunchIntentForPackage(p);
      }
      return null;
    }
    boolean granted(String p) { return checkSelfPermission("android.permission." + p) == 0; }
    boolean mediaAllowed() {
      return Build.VERSION.SDK_INT >= 33 ? granted("READ_MEDIA_IMAGES") && granted("READ_MEDIA_VIDEO") && granted("READ_MEDIA_AUDIO") : granted("READ_EXTERNAL_STORAGE");
    }
    long sum(Uri uri, String where) {
      long total = 0;
      try (Cursor c = getContentResolver().query(uri, new String[] {"_size"}, where, null, null)) {
        while (c.moveToNext()) total += c.getLong(0);
      } catch (Exception e) { return -1; }
      return total;
    }
    @JavascriptInterface public String storage() {
      JSONObject o = new JSONObject();
      try {
        StatFs fs = new StatFs(Environment.getDataDirectory().getPath());
        long total = fs.getTotalBytes(), free = fs.getAvailableBytes(), apps = -1;
        if (Build.VERSION.SDK_INT >= 26) {
          // StorageStatsManager (API 26) reports the capacity Android Settings shows
          UUID disk = UUID.fromString("41217664-9172-527a-b3d5-edabb50a7d69");
          Object stats = getSystemService("storagestats");
          try {
            total = (Long) stats.getClass().getMethod("getTotalBytes", UUID.class).invoke(stats, disk);
            free = (Long) stats.getClass().getMethod("getFreeBytes", UUID.class).invoke(stats, disk);
            Object u = stats.getClass().getMethod("queryStatsForUser", UUID.class, UserHandle.class).invoke(stats, disk, android.os.Process.myUserHandle());
            apps = (Long) u.getClass().getMethod("getAppBytes").invoke(u) + (Long) u.getClass().getMethod("getDataBytes").invoke(u);
          } catch (Exception noAccess) {}
        }
        boolean media = mediaAllowed();
        o.put("total", total).put("free", free).put("apps", apps).put("media", media);
        o.put("photos", media ? sum(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, null) : -1);
        o.put("videos", media ? sum(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, null) : -1);
        o.put("audio", media ? sum(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, null) : -1);
        // Android 13 and later hide other apps' documents
        o.put("documents", media && Build.VERSION.SDK_INT < 33 ? sum(MediaStore.Files.getContentUri("external"), "media_type=0 AND mime_type IS NOT NULL") : -1);
      } catch (Exception e) {}
      return o.toString();
    }
    @JavascriptInterface public void askMedia() {
      requestPermissions(Build.VERSION.SDK_INT >= 33
          ? new String[] {"android.permission.READ_MEDIA_IMAGES", "android.permission.READ_MEDIA_VIDEO", "android.permission.READ_MEDIA_AUDIO"}
          : new String[] {"android.permission.READ_EXTERNAL_STORAGE"}, 1);
    }
    @JavascriptInterface public void askUsage() {
      say("Turn on usage access for Nebula");
      startActivity(new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS));
    }
  }
}
