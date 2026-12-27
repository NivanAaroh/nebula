package app.nebula;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
public class Widget extends AppWidgetProvider {
  public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
    Intent i = new Intent(c, Search.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
    v.setOnClickPendingIntent(R.id.bar, PendingIntent.getActivity(c, 0, i, 0x04000000));
    m.updateAppWidget(ids, v);
  }
}
