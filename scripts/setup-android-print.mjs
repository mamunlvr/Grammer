import fs from 'node:fs';
import path from 'node:path';

const javaRoot = path.resolve('android/app/src/main/java');

function findMainActivity(dir) {
  if (!fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findMainActivity(full);
      if (found) return found;
    } else if (entry.isFile() && entry.name === 'MainActivity.java') {
      return full;
    }
  }
  return null;
}

const mainActivityPath = findMainActivity(javaRoot);
if (!mainActivityPath) {
  throw new Error(`Could not find MainActivity.java under ${javaRoot}`);
}

const existing = fs.readFileSync(mainActivityPath, 'utf8');
const pkgMatch = existing.match(/^\s*package\s+([a-zA-Z0-9_.]+)\s*;/m);
if (!pkgMatch) {
  throw new Error(`Could not detect package declaration in ${mainActivityPath}`);
}
const pkg = pkgMatch[1];

const source = `package ${pkg};

import android.content.Context;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    // Keep a strong reference while the system print dialog is active.
    private WebView printWebView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new AndroidPrintBridge(), "AndroidPrint");
        }
    }

    @Override
    public void onDestroy() {
        if (printWebView != null) {
            printWebView.destroy();
            printWebView = null;
        }
        super.onDestroy();
    }

    private String sanitizeJobName(String raw) {
        String name = (raw == null || raw.trim().isEmpty()) ? "SSC English Grammar" : raw.trim();
        name = name.replaceAll("[\\\\\\\\/:*?\\"<>|\\\\r\\\\n]+", " ").trim();
        if (name.length() > 60) {
            name = name.substring(0, 60).trim();
        }
        return name.isEmpty() ? "SSC English Grammar" : name;
    }

    private PrintAttributes buildPrintAttributes(String pageSize, boolean isColor) {
        PrintAttributes.Builder builder = new PrintAttributes.Builder();
        if ("Letter".equalsIgnoreCase(pageSize)) {
            builder.setMediaSize(PrintAttributes.MediaSize.NA_LETTER);
        } else {
            builder.setMediaSize(PrintAttributes.MediaSize.ISO_A4);
        }
        builder.setColorMode(isColor ? PrintAttributes.COLOR_MODE_COLOR : PrintAttributes.COLOR_MODE_MONOCHROME);
        builder.setMinMargins(PrintAttributes.Margins.NO_MARGINS);
        return builder.build();
    }

    private void launchPrintDialog(WebView targetView, String jobName, String pageSize, boolean isColor) {
        if (isFinishing() || isDestroyed() || targetView == null) {
            return;
        }
        PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
        if (printManager == null) {
            Toast.makeText(this, "Print service is not available on this device.", Toast.LENGTH_LONG).show();
            return;
        }
        String safeName = sanitizeJobName(jobName);
        PrintDocumentAdapter adapter = targetView.createPrintDocumentAdapter(safeName);
        PrintAttributes attributes = buildPrintAttributes(pageSize, isColor);
        printManager.print(safeName, adapter, attributes);
    }

    private class AndroidPrintBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return true;
        }

        @JavascriptInterface
        public void printPage(final String jobName, final String pageSize, final boolean isColor) {
            runOnUiThread(() -> {
                try {
                    if (getBridge() == null || getBridge().getWebView() == null) {
                        return;
                    }
                    launchPrintDialog(getBridge().getWebView(), jobName, pageSize, isColor);
                } catch (Throwable t) {
                    Toast.makeText(MainActivity.this, "Could not start print dialog.", Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public void printHtml(final String html, final String jobName, final String pageSize, final boolean isColor) {
            runOnUiThread(() -> {
                try {
                    if (html == null || html.isEmpty()) {
                        printPage(jobName, pageSize, isColor);
                        return;
                    }
                    if (printWebView != null) {
                        printWebView.destroy();
                        printWebView = null;
                    }
                    WebView tempView = new WebView(MainActivity.this);
                    WebSettings ws = tempView.getSettings();
                    ws.setDefaultTextEncodingName("UTF-8");
                    ws.setJavaScriptEnabled(false);
                    ws.setAllowFileAccess(false);
                    ws.setAllowContentAccess(false);

                    final boolean[] started = new boolean[] { false };
                    tempView.setWebViewClient(new WebViewClient() {
                        @Override
                        public void onPageFinished(WebView view, String url) {
                            if (started[0]) {
                                return;
                            }
                            started[0] = true;
                            view.postDelayed(() -> {
                                try {
                                    launchPrintDialog(view, jobName, pageSize, isColor);
                                } catch (Throwable t) {
                                    Toast.makeText(MainActivity.this, "Could not print HTML sheet.", Toast.LENGTH_LONG).show();
                                }
                            }, 180);
                        }
                    });

                    printWebView = tempView;
                    tempView.loadDataWithBaseURL("https://localhost/", html, "text/html", "UTF-8", null);
                } catch (Throwable t) {
                    Toast.makeText(MainActivity.this, "Could not prepare PDF document.", Toast.LENGTH_LONG).show();
                }
            });
        }
    }
}
`;

fs.writeFileSync(mainActivityPath, source, 'utf8');
console.log(`Updated ${mainActivityPath} (package ${pkg}) with native AndroidPrintBridge.`);
