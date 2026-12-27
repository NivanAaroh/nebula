package app.nebula;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.*;
import android.net.Uri;
import android.os.*;
import android.widget.Toast;
public class Open extends Activity {
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    try { route(getIntent().getData()); }
    catch (Exception e) { Toast.makeText(this, "Couldn't open this app", Toast.LENGTH_LONG).show(); }
    finish();
  }
  void route(Uri data) {
    if (data.getQueryParameter("test") != null) {
      Toast.makeText(this, "Nebula 2.0 is connected", Toast.LENGTH_LONG).show();
      return;
    }
    String timer = data.getQueryParameter("timer");
    if (timer != null) {
      int seconds = Integer.parseInt(timer);
      if (seconds < 1 || seconds > 86400) return;
      startActivity(new Intent(android.provider.AlarmClock.ACTION_SET_TIMER)
          .putExtra(android.provider.AlarmClock.EXTRA_LENGTH, seconds)
          .putExtra(android.provider.AlarmClock.EXTRA_MESSAGE, "Nebula timer")
          .putExtra(android.provider.AlarmClock.EXTRA_SKIP_UI, false));
      return;
    }
    if (data.getQueryParameter("dnd") != null) { focus(); return; }
    if (data.getQueryParameter("sys") != null) { startActivity(new Intent(this, Status.class)); return; }
    String pkg = data.getQueryParameter("p"), name = data.getQueryParameter("n"), url = data.getQueryParameter("u");
    PackageManager pm = getPackageManager();
    Intent app = pkg == null || pkg.length() == 0 ? null : pm.getLaunchIntentForPackage(pkg);
    if (app == null && "com.whatsapp".equals(pkg)) app = pm.getLaunchIntentForPackage("com.whatsapp.w4b");
    if (app == null) app = byName(pm, name);
    if (app != null) { startActivity(app); return; }
    if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
    Intent web = new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
    if (Build.VERSION.SDK_INT >= 30) {
      try { startActivity(new Intent(web).addFlags(0x00000400)); return; }  // FLAG_ACTIVITY_REQUIRE_NON_BROWSER
      catch (Exception noApp) {}
    }
    startActivity(web);
  }
  // Toggles the phone's own Do Not Disturb. Its rules are left as the user set them.
  void focus() {
    android.app.NotificationManager n = (android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE);
    if (!n.isNotificationPolicyAccessGranted()) {
      say("Allow Do Not Disturb access for Nebula Launcher, then tap again");
      startActivity(new Intent(android.provider.Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS));
      return;
    }
    android.content.SharedPreferences prefs = getSharedPreferences("focus", MODE_PRIVATE);
    if (n.getCurrentInterruptionFilter() == android.app.NotificationManager.INTERRUPTION_FILTER_ALL) {
      n.setInterruptionFilter(android.app.NotificationManager.INTERRUPTION_FILTER_PRIORITY);
      prefs.edit().putBoolean("ours", true).apply();
      say("Do Not Disturb on");
    } else if (prefs.getBoolean("ours", false)) {
      n.setInterruptionFilter(android.app.NotificationManager.INTERRUPTION_FILTER_ALL);
      prefs.edit().putBoolean("ours", false).apply();
      say("Do Not Disturb off");
    } else {
      say("Do Not Disturb was already on. Nebula left it unchanged");
      startActivity(new Intent("android.settings.ZEN_MODE_SETTINGS"));
    }
  }
  void say(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }
  static String key(CharSequence s) { return s.toString().toLowerCase().replaceAll("[^a-z0-9]", ""); }
  Intent byName(PackageManager pm, String name) {
    if (name == null || key(name).length() == 0) return null;
    Intent all = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
    for (ResolveInfo r : pm.queryIntentActivities(all, 0)) {
      String p = r.activityInfo.packageName;
      if (!p.equals(getPackageName()) && key(r.loadLabel(pm)).equals(key(name))) return pm.getLaunchIntentForPackage(p);
    }
    return null;
  }
}
