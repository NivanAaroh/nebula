package app.nebula;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.*;
import android.text.*;
import android.view.*;
import android.view.inputmethod.EditorInfo;
import android.widget.*;
import java.net.*;
import java.util.Scanner;
import org.json.JSONArray;
public class Search extends Activity {
  static final String SITE = "https://nebula-red-gamma.vercel.app/";
  final Handler ui = new Handler();
  ArrayAdapter<String> items;
  EditText box;
  Runnable pending;
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    LinearLayout root = new LinearLayout(this);
    root.setOrientation(LinearLayout.VERTICAL);
    root.setFitsSystemWindows(true);
    box = new EditText(this);
    box.setHint("Search with Nebula");
    box.setSingleLine();
    box.setImeOptions(EditorInfo.IME_ACTION_SEARCH);
    ListView list = new ListView(this);
    items = new ArrayAdapter<String>(this, android.R.layout.simple_list_item_1);
    list.setAdapter(items);
    root.addView(box);
    root.addView(list);
    setContentView(root);
    box.requestFocus();
    box.setOnEditorActionListener(new TextView.OnEditorActionListener() {
      public boolean onEditorAction(TextView v, int a, KeyEvent e) { open(box.getText().toString()); return true; }
    });
    list.setOnItemClickListener(new AdapterView.OnItemClickListener() {
      public void onItemClick(AdapterView<?> p, View v, int pos, long id) { open(items.getItem(pos)); }
    });
    box.addTextChangedListener(new TextWatcher() {
      public void beforeTextChanged(CharSequence s, int a, int c, int d) {}
      public void onTextChanged(CharSequence s, int a, int c, int d) {}
      public void afterTextChanged(Editable s) { suggest(s.toString().trim()); }
    });
  }
  void suggest(final String q) {
    ui.removeCallbacks(pending);
    if (q.length() == 0) { items.clear(); return; }
    pending = new Runnable() { public void run() { new Thread() { public void run() {
      try {
        URL u = new URL(SITE + "api/suggest?q=" + URLEncoder.encode(q, "UTF-8"));
        final JSONArray a = new JSONArray(new Scanner(u.openStream(), "UTF-8").useDelimiter("\\A").next());
        ui.post(new Runnable() { public void run() {
          if (!q.equals(box.getText().toString().trim())) return;
          items.clear();
          for (int i = 0; i < a.length(); i++) items.add(a.optString(i));
        }});
      } catch (Exception ignored) {}
    }}.start(); }};
    ui.postDelayed(pending, 100);
  }
  void open(String q) {
    if (q.trim().length() == 0) return;
    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(SITE + "?q=" + Uri.encode(q.trim()))));
    finish();
  }
}
