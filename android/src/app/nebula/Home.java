package app.nebula;
import android.app.*;
import android.content.*;
import android.content.pm.ResolveInfo;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.text.*;
import android.view.*;
import android.view.inputmethod.*;
import android.widget.*;
import java.util.*;
import org.json.*;

// The home screen and app drawer. Works offline.
public class Home extends Activity {
  static class App { String id, name; App(String i, String n) { id = i; name = n; } }
  SharedPreferences prefs;
  final List<App> apps = new ArrayList<App>(), shown = new ArrayList<App>();
  final Map<String, Drawable> icons = new HashMap<String, Drawable>();
  JSONArray home = new JSONArray();
  LinearLayout root;
  GridView grid;
  EditText search;
  boolean drawer;
  float downX, downY;
  int fg;
  final BroadcastReceiver packages = new BroadcastReceiver() { public void onReceive(Context c, Intent i) { load(); } };

  protected void onCreate(Bundle b) {
    super.onCreate(b);
    prefs = getSharedPreferences("home", MODE_PRIVATE);
    try { home = new JSONArray(prefs.getString("items", "[]")); } catch (JSONException e) { home = new JSONArray(); }
    build();
  }
  protected void onStart() {
    super.onStart();
    IntentFilter f = new IntentFilter(Intent.ACTION_PACKAGE_ADDED);
    f.addAction(Intent.ACTION_PACKAGE_REMOVED);
    f.addAction(Intent.ACTION_PACKAGE_CHANGED);
    f.addDataScheme("package");
    registerReceiver(packages, f);
    load();
  }
  protected void onStop() { super.onStop(); unregisterReceiver(packages); }
  protected void onNewIntent(Intent i) { super.onNewIntent(i); drawer = false; build(); }
  public void onBackPressed() { if (drawer) { drawer = false; build(); } }

  boolean on(String k) { return prefs.getBoolean(k, true); }
  int num(String k, int d) { return prefs.getInt(k, d); }
  String mode() { return prefs.getString("mode", "full"); }
  boolean icons() { return !mode().equals("minimal") && on("icons"); }
  int dp(int v) { return (int) (v * getResources().getDisplayMetrics().density); }

  void load() {
    new Thread() { public void run() {
      final List<App> found = new ArrayList<App>();
      Intent q = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
      for (ResolveInfo r : getPackageManager().queryIntentActivities(q, 0)) {
        ComponentName c = new ComponentName(r.activityInfo.packageName, r.activityInfo.name);
        if (!c.getClassName().equals(Home.class.getName())) found.add(new App(c.flattenToString(), r.loadLabel(getPackageManager()).toString()));
      }
      Collections.sort(found, new Comparator<App>() { public int compare(App a, App b) { return a.name.compareToIgnoreCase(b.name); } });
      runOnUiThread(new Runnable() { public void run() { apps.clear(); apps.addAll(found); icons.clear(); filter(); } });
    }}.start();
  }

  void build() {
    String bg = prefs.getString("bg", "");
    if (bg.length() == 0) bg = mode().equals("minimal") ? "black" : "wallpaper";
    boolean night = (getResources().getConfiguration().uiMode & 48) == 32;
    boolean light = bg.equals("white") || bg.equals("system") && !night;
    fg = light ? 0xFF111111 : 0xFFF5F5F5;
    int colour = bg.equals("wallpaper") ? 0x55000000 : light ? 0xFFFFFFFF : bg.equals("navy") ? 0xFF0C1030 : 0xFF000000;
    getWindow().getDecorView().setSystemUiVisibility(light ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR : 0);

    root = new LinearLayout(this);
    root.setOrientation(LinearLayout.VERTICAL);
    root.setFitsSystemWindows(true);
    root.setBackgroundColor(colour);
    root.setPadding(dp(16), dp(12), dp(16), dp(8));
    if (!drawer) {
      if (on("clock")) clock("h:mm", "HH:mm", 56);
      if (on("date")) clock("EEEE, d MMMM", "EEEE, d MMMM", 16);
      if (on("battery")) {
        Intent i = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
        if (i != null) label("Battery " + i.getIntExtra("level", 0) * 100 / i.getIntExtra("scale", 100) + "%", 14);
      }
    }
    search = new EditText(this);
    search.setHint("Search apps or web");
    search.setSingleLine();
    search.setTextColor(fg);
    search.setHintTextColor(fg & 0x88FFFFFF);
    search.setImeOptions(EditorInfo.IME_ACTION_SEARCH);
    search.addTextChangedListener(new TextWatcher() {
      public void beforeTextChanged(CharSequence s, int a, int b, int c) {}
      public void onTextChanged(CharSequence s, int a, int b, int c) {}
      public void afterTextChanged(Editable s) {
        if (!drawer && s.length() > 0) { drawer = true; String t = s.toString(); build(); search.setText(t); search.setSelection(t.length()); keyboard(); }
        else filter();
      }
    });
    search.setOnEditorActionListener(new TextView.OnEditorActionListener() {
      public boolean onEditorAction(TextView v, int a, KeyEvent e) {
        String q = search.getText().toString().trim();
        if (q.length() == 0) return true;
        if (!shown.isEmpty()) launch(shown.get(0).id);
        else startActivity(new Intent(Home.this, Main.class).putExtra("q", q));
        return true;
      }
    });
    boolean bottom = prefs.getBoolean("searchBottom", false);
    if ((on("search") || drawer) && !bottom) root.addView(search);

    grid = new GridView(this);
    grid.setNumColumns(icons() ? num("columns", 4) : 1);
    grid.setVerticalSpacing(dp(num("spacing", 14)));
    grid.setAdapter(adapter);
    grid.setOnItemClickListener(new AdapterView.OnItemClickListener() {
      public void onItemClick(AdapterView<?> p, View v, int pos, long id) {
        if (drawer) launch(shown.get(pos).id); else tap(pos);
      }
    });
    grid.setOnItemLongClickListener(new AdapterView.OnItemLongClickListener() {
      public boolean onItemLongClick(AdapterView<?> p, View v, int pos, long id) { if (drawer) appMenu(shown.get(pos)); else itemMenu(pos); return true; }
    });
    if (!drawer && home.length() == 0 && on("shortcuts")) label("Swipe up for apps. Long-press an app to add it here.", 14);
    root.addView(grid, new LinearLayout.LayoutParams(-1, 0, 1));
    if ((on("search") || drawer) && bottom) root.addView(search);

    LinearLayout bar = new LinearLayout(this);
    button(bar, drawer ? "Home" : "Apps", new Runnable() { public void run() { drawer = !drawer; build(); } });
    button(bar, "Nebula", new Runnable() { public void run() { startActivity(new Intent(Home.this, Main.class)); } });
    button(bar, "Settings", new Runnable() { public void run() { settings(); } });
    root.addView(bar);
    setContentView(root);
    filter();
  }
  void clock(String h12, String h24, int size) {
    TextClock t = new TextClock(this);
    t.setFormat12Hour(h12);
    t.setFormat24Hour(h24);
    t.setTextSize(size);
    t.setTextColor(fg);
    t.setGravity(Gravity.CENTER);
    root.addView(t);
  }
  void label(String s, int size) {
    TextView t = new TextView(this);
    t.setText(s);
    t.setTextSize(size);
    t.setTextColor(fg);
    t.setGravity(Gravity.CENTER);
    root.addView(t);
  }
  void button(LinearLayout bar, String s, final Runnable r) {
    TextView t = new TextView(this);
    t.setText(s);
    t.setTextColor(fg);
    t.setGravity(Gravity.CENTER);
    t.setPadding(0, dp(14), 0, dp(14));
    t.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { r.run(); } });
    bar.addView(t, new LinearLayout.LayoutParams(0, -2, 1));
  }
  void keyboard() {
    search.requestFocus();
    ((InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).showSoftInput(search, 0);
  }
  // swipe up for the drawer, swipe down from home to search
  public boolean dispatchTouchEvent(MotionEvent e) {
    if (e.getAction() == MotionEvent.ACTION_DOWN) { downX = e.getX(); downY = e.getY(); }
    if (e.getAction() == MotionEvent.ACTION_UP && !drawer && on("gestures")) {
      float dy = e.getY() - downY;
      if (Math.abs(dy) > dp(90) && Math.abs(dy) > 2 * Math.abs(e.getX() - downX)) {
        if (dy < 0) { drawer = true; build(); } else keyboard();
        e.setAction(MotionEvent.ACTION_CANCEL);
      }
    }
    return super.dispatchTouchEvent(e);
  }

  App find(String id) { for (App a : apps) if (a.id.equals(id)) return a; return null; }
  void filter() {
    if (search == null) return;
    String q = search.getText().toString().trim().toLowerCase();
    shown.clear();
    for (App a : apps) if (a.name.toLowerCase().contains(q)) shown.add(a);
    final String sort = prefs.getString("sort", "az");
    if (!sort.equals("az") && q.length() == 0) Collections.sort(shown, new Comparator<App>() {
      public int compare(App a, App b) {
        String k = sort.equals("recent") ? "last:" : "count:";
        return Long.valueOf(prefs.getLong(k + b.id, 0)).compareTo(prefs.getLong(k + a.id, 0));
      }
    });
    adapter.notifyDataSetChanged();
  }
  final BaseAdapter adapter = new BaseAdapter() {
    public int getCount() { return drawer ? shown.size() : on("shortcuts") ? home.length() : 0; }
    public Object getItem(int i) { return i; }
    public long getItemId(int i) { return i; }
    public View getView(int i, View old, ViewGroup parent) {
      TextView t = old == null ? new TextView(Home.this) : (TextView) old;
      String name = "", id = null;
      if (drawer) { name = shown.get(i).name; id = shown.get(i).id; }
      else {
        JSONObject o = home.optJSONObject(i);
        if (o.has("f")) name = "▸ " + o.optString("f");
        else { App a = find(o.optString("p")); id = o.optString("p"); name = a == null ? "…" : a.name; }
      }
      boolean pics = icons();
      Drawable d = null;
      if (pics && id != null) {
        d = icons.get(id);
        if (d == null) try { d = getPackageManager().getActivityIcon(ComponentName.unflattenFromString(id)); icons.put(id, d); } catch (Exception gone) {}
        if (d != null) d.setBounds(0, 0, dp(num("icon", 48)), dp(num("icon", 48)));
      }
      t.setCompoundDrawables(null, d, null, null);
      t.setText(!pics || on("names") || id == null ? name : "");
      t.setContentDescription(name);
      t.setTextColor(fg);
      t.setTextSize(pics ? num("text", 13) : num("text", 13) + 7);
      t.setTypeface(android.graphics.Typeface.create(prefs.getString("font", "sans-serif-light"), 0));
      t.setGravity(pics ? Gravity.CENTER : Gravity.START);
      t.setSingleLine();
      t.setEllipsize(TextUtils.TruncateAt.END);
      t.setPadding(dp(4), dp(6), dp(4), dp(6));
      return t;
    }
  };

  void launch(String id) {
    try {
      startActivity(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).setComponent(ComponentName.unflattenFromString(id))
          .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED));
      prefs.edit().putLong("last:" + id, System.currentTimeMillis()).putLong("count:" + id, prefs.getLong("count:" + id, 0) + 1).apply();
      drawer = false;
      build();
    } catch (Exception e) { say("That app can't be opened"); load(); }
  }
  void say(String s) { Toast.makeText(this, s, Toast.LENGTH_SHORT).show(); }
  interface Pick { void at(int i); }
  void choose(String title, String[] options, final Pick pick) {
    new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle(title)
        .setItems(options, new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int i) { pick.at(i); } }).show();
  }
  interface Text { void got(String s); }
  void ask(String title, String start, final Text then) {
    final EditText e = new EditText(this);
    e.setText(start);
    new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert).setTitle(title).setView(e).setNegativeButton("Cancel", null)
        .setPositiveButton("OK", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int i) { then.got(e.getText().toString().trim()); } }).show();
  }
  void store() { prefs.edit().putString("items", home.toString()).apply(); build(); }
  JSONObject app(String id) { try { return new JSONObject().put("p", id); } catch (JSONException e) { return new JSONObject(); } }

  void tap(int pos) {
    final JSONObject o = home.optJSONObject(pos);
    if (!o.has("f")) { launch(o.optString("p")); return; }
    final JSONArray in = o.optJSONArray("apps");
    String[] names = new String[in.length()];
    for (int i = 0; i < in.length(); i++) { App a = find(in.optString(i)); names[i] = a == null ? "Unavailable app" : a.name; }
    choose(o.optString("f"), names, new Pick() { public void at(int i) { launch(in.optString(i)); } });
  }
  void appMenu(final App a) {
    choose(a.name, new String[] {"Add to home", "Add to folder", "App info", "Uninstall"}, new Pick() { public void at(int i) {
      Uri u = Uri.parse("package:" + ComponentName.unflattenFromString(a.id).getPackageName());
      if (i == 0) { home.put(app(a.id)); store(); }
      if (i == 1) ask("Folder name", "", new Text() { public void got(String n) {
        if (n.length() == 0) return;
        try {
          for (int k = 0; k < home.length(); k++) if (n.equals(home.optJSONObject(k).optString("f"))) { home.optJSONObject(k).optJSONArray("apps").put(a.id); store(); return; }
          home.put(new JSONObject().put("f", n).put("apps", new JSONArray().put(a.id)));
          store();
        } catch (JSONException e) { say("Couldn't create the folder"); }
      }});
      if (i == 2) startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, u));
      if (i == 3) startActivity(new Intent(Intent.ACTION_DELETE, u));
    }});
  }
  void itemMenu(final int pos) {
    final JSONObject o = home.optJSONObject(pos);
    choose("Shortcut", new String[] {"Move earlier", "Move later", "Remove", "Rename folder"}, new Pick() { public void at(int i) {
      try {
        int to = i == 0 ? pos - 1 : pos + 1;
        if (i < 2 && to >= 0 && to < home.length()) { Object other = home.get(to); home.put(to, o); home.put(pos, other); store(); }
        if (i == 2) { home.remove(pos); store(); }
        if (i == 3 && o.has("f")) ask("Folder name", o.optString("f"), new Text() { public void got(String n) {
          if (n.length() > 0) try { o.put("f", n); store(); } catch (JSONException e) {}
        }});
      } catch (JSONException e) { say("Couldn't change the shortcut"); }
    }});
  }

  void set(String k, Object v) {
    SharedPreferences.Editor e = prefs.edit();
    if (v instanceof Boolean) e.putBoolean(k, (Boolean) v);
    else if (v instanceof Integer) e.putInt(k, (Integer) v);
    else e.putString(k, (String) v);
    e.apply();
    build();
  }
  void pick(String title, final String key, final String[] names, final Object[] values) {
    choose(title, names, new Pick() { public void at(int i) { set(key, values[i]); } });
  }
  void settings() {
    final String[] toggles = {"clock", "date", "battery", "search", "searchBottom", "shortcuts", "icons", "names", "gestures"};
    final String[] labels = {"Clock", "Date", "Battery", "Home search bar", "Search bar at bottom", "Home shortcuts", "App icons", "Names under icons", "Swipe gestures"};
    choose("Settings", new String[] {"Mode", "Background", "Show or hide", "Columns", "Icon size", "Text size", "Spacing", "Font", "Drawer order",
        "Set as default launcher", "Change wallpaper", "Copy backup", "Restore backup", "Clear usage history", "Restore default settings", "About"}, new Pick() { public void at(int i) {
      if (i == 0) pick("Mode", "mode", new String[] {"Full Nebula", "Minimal", "Custom"}, new Object[] {"full", "minimal", "custom"});
      if (i == 1) pick("Background", "bg", new String[] {"Match mode", "Wallpaper", "Pure black", "Pure white", "System light or dark", "Nebula navy"}, new Object[] {"", "wallpaper", "black", "white", "system", "navy"});
      if (i == 2) {
        String[] rows = new String[toggles.length];
        for (int k = 0; k < rows.length; k++) rows[k] = labels[k] + ": " + (prefs.getBoolean(toggles[k], !toggles[k].equals("searchBottom")) ? "On" : "Off");
        choose("Show or hide", rows, new Pick() { public void at(int k) { set(toggles[k], !prefs.getBoolean(toggles[k], !toggles[k].equals("searchBottom"))); } });
      }
      if (i == 3) pick("Columns", "columns", new String[] {"3", "4", "5"}, new Object[] {3, 4, 5});
      if (i == 4) pick("Icon size", "icon", new String[] {"Small", "Medium", "Large"}, new Object[] {40, 48, 60});
      if (i == 5) pick("Text size", "text", new String[] {"Small", "Medium", "Large"}, new Object[] {11, 13, 17});
      if (i == 6) pick("Spacing", "spacing", new String[] {"Tight", "Normal", "Wide"}, new Object[] {4, 14, 28});
      if (i == 7) pick("Font", "font", new String[] {"Light", "Regular", "Serif", "Monospace"}, new Object[] {"sans-serif-light", "sans-serif", "serif", "monospace"});
      if (i == 8) pick("Drawer order", "sort", new String[] {"A to Z", "Recently used", "Frequently used"}, new Object[] {"az", "recent", "count"});
      if (i == 9) startActivity(new Intent(Settings.ACTION_HOME_SETTINGS));
      if (i == 10) startActivity(Intent.createChooser(new Intent(Intent.ACTION_SET_WALLPAPER), "Wallpaper"));
      if (i == 11) {
        ((android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Nebula backup", new JSONObject(prefs.getAll()).toString()));
        say("Backup copied. Paste it somewhere safe.");
      }
      if (i == 12) ask("Paste your backup", "", new Text() { public void got(String s) { restore(s); } });
      if (i == 13) {
        SharedPreferences.Editor e = prefs.edit();
        for (String k : prefs.getAll().keySet()) if (k.startsWith("last:") || k.startsWith("count:")) e.remove(k);
        e.apply();
        build();
      }
      if (i == 14) {
        SharedPreferences.Editor e = prefs.edit();
        for (String k : prefs.getAll().keySet()) if (!k.equals("items") && !k.startsWith("last:") && !k.startsWith("count:")) e.remove(k);
        e.apply();
        build();
      }
      if (i == 15) say("Homelauncher Nebula 3.0. The app list, usage history and settings stay on this phone.");
    }});
  }
  void restore(String text) {
    try {
      JSONObject o = new JSONObject(text);
      JSONArray items = new JSONArray(o.optString("items", "[]"));
      SharedPreferences.Editor e = prefs.edit().clear();
      for (Iterator<String> it = o.keys(); it.hasNext(); ) {
        String k = it.next();
        Object v = o.get(k);
        if (k.startsWith("last:") || k.startsWith("count:")) e.putLong(k, o.getLong(k));
        else if (v instanceof Boolean) e.putBoolean(k, (Boolean) v);
        else if (v instanceof Integer) e.putInt(k, (Integer) v);
        else e.putString(k, v.toString());
      }
      e.apply();
      home = items;
      build();
    } catch (JSONException e) { say("That isn't a Nebula backup"); }
  }
}
