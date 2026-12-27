package app.nebula;
import android.app.*;
import android.content.*;
import android.media.*;
import android.net.*;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.widget.*;
public class Status extends Activity {
  final Handler ui = new Handler();
  LinearLayout box;
  final Runnable tick = new Runnable() { public void run() { paint(); ui.postDelayed(this, 2000); } };
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    ScrollView scroll = new ScrollView(this);
    scroll.setBackgroundColor(0xFF0B0F2A);
    scroll.setFitsSystemWindows(true);
    box = new LinearLayout(this);
    box.setOrientation(LinearLayout.VERTICAL);
    box.setPadding(36, 36, 36, 36);
    scroll.addView(box);
    setContentView(scroll);
  }
  protected void onResume() { super.onResume(); tick.run(); }
  protected void onPause() { super.onPause(); ui.removeCallbacks(tick); }
  void row(String name, String value, final String settings) {
    TextView t = new TextView(this);
    t.setText(name.toUpperCase() + "\n" + value);
    t.setTextColor(0xFFEEF1FF);
    t.setTextSize(15);
    t.setTypeface(android.graphics.Typeface.MONOSPACE);
    t.setBackgroundColor(0x228FB8FF);
    t.setPadding(28, 18, 28, 18);
    if (settings != null) t.setOnClickListener(new View.OnClickListener() {
      public void onClick(View v) { try { startActivity(new Intent(settings)); } catch (Exception ignored) {} }
    });
    LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2);
    p.bottomMargin = 10;
    box.addView(t, p);
  }
  static String on(boolean v) { return v ? "On" : "Off"; }
  static String gb(long v) { return String.format("%.1f GB", v / 1073741824.0); }
  void paint() {
    box.removeAllViews();
    try {
      android.nfc.NfcAdapter nfc = android.nfc.NfcAdapter.getDefaultAdapter(this);
      row("NFC", nfc == null ? "Not available" : on(nfc.isEnabled()), Settings.ACTION_NFC_SETTINGS);
      android.net.wifi.WifiManager wifi = (android.net.wifi.WifiManager) getApplicationContext().getSystemService(WIFI_SERVICE);
      row("Wi-Fi", on(wifi.isWifiEnabled()), Settings.ACTION_WIFI_SETTINGS);
      row("Bluetooth", on(Settings.Global.getInt(getContentResolver(), "bluetooth_on", 0) == 1), Settings.ACTION_BLUETOOTH_SETTINGS);
      android.location.LocationManager loc = (android.location.LocationManager) getSystemService(LOCATION_SERVICE);
      row("Location", on(loc.isProviderEnabled("gps") || loc.isProviderEnabled("network")), Settings.ACTION_LOCATION_SOURCE_SETTINGS);
      row("Airplane mode", on(Settings.Global.getInt(getContentResolver(), Settings.Global.AIRPLANE_MODE_ON, 0) == 1), Settings.ACTION_AIRPLANE_MODE_SETTINGS);
      NetworkInfo net = ((ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE)).getActiveNetworkInfo();
      row("Active network", net != null && net.isConnected() ? net.getTypeName() : "Offline", Settings.ACTION_WIRELESS_SETTINGS);
      ActivityManager.MemoryInfo m = new ActivityManager.MemoryInfo();
      ((ActivityManager) getSystemService(ACTIVITY_SERVICE)).getMemoryInfo(m);
      row("RAM", gb(m.totalMem - m.availMem) + " used, " + gb(m.availMem) + " available of " + gb(m.totalMem), null);
      StatFs fs = new StatFs(Environment.getDataDirectory().getPath());
      row("Storage", gb(fs.getAvailableBytes()) + " free of " + gb(fs.getTotalBytes()), Settings.ACTION_INTERNAL_STORAGE_SETTINGS);
      Intent bat = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
      row("Battery", bat.getIntExtra("level", 0) * 100 / bat.getIntExtra("scale", 100) + "%, " + bat.getIntExtra("temperature", 0) / 10.0 + " C, " + bat.getIntExtra("voltage", 0) + " mV", Intent.ACTION_POWER_USAGE_SUMMARY);
      String audio = "";
      for (AudioDeviceInfo d : ((AudioManager) getSystemService(AUDIO_SERVICE)).getDevices(AudioManager.GET_DEVICES_OUTPUTS)) {
        int k = d.getType();
        if (k == 3 || k == 4 || k == 7 || k == 8 || k == 11 || k == 22) audio += d.getProductName() + "\n";
      }
      row("Connected audio", audio.length() == 0 ? "None" : audio.trim(), Settings.ACTION_BLUETOOTH_SETTINGS);
      long s = SystemClock.elapsedRealtime() / 1000;
      row("Uptime", s / 3600 + "h " + s / 60 % 60 + "m", null);
      row("Device", Build.MANUFACTURER + " " + Build.MODEL + ", Android " + Build.VERSION.RELEASE, Settings.ACTION_DEVICE_INFO_SETTINGS);
    } catch (Exception e) { row("Some readings unavailable", String.valueOf(e.getMessage()), null); }
  }
}
