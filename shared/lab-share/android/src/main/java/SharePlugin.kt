package org.gsslabs.labshare

import android.app.Activity
import android.content.ClipData
import android.content.Intent
import androidx.core.content.FileProvider
import app.tauri.annotation.Command
import app.tauri.annotation.InvokeArg
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.Plugin
import java.io.File

class ShareProvider : FileProvider()

@InvokeArg
class ShareArgs {
    lateinit var path: String
}

@TauriPlugin
class SharePlugin(private val activity: Activity) : Plugin(activity) {
    @Command
    fun share(invoke: Invoke) {
        try {
            val file = File(invoke.parseArgs(ShareArgs::class.java).path)
            val uri = FileProvider.getUriForFile(activity, activity.packageName + ".labshare", file)
            val send = Intent(Intent.ACTION_SEND)
            // unknown file kinds go as plain data, which WhatsApp, email and Bluetooth accept
            send.type = "application/octet-stream"
            send.putExtra(Intent.EXTRA_STREAM, uri)
            send.clipData = ClipData.newRawUri(file.name, uri)
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            activity.startActivity(Intent.createChooser(send, file.name))
            invoke.resolve()
        } catch (e: Exception) {
            invoke.reject(e.message ?: "share failed")
        }
    }
}
