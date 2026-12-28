android apk missing

You chose 1, sir. Your update keys are in, and the other session reports a Maths test publish succeeded. **The Android key is the one step left.** Do this on your own computer (it needs Java):

**1. Make the key**

    keytool -genkeypair -v -keystore gss-release.jks -alias gss -keyalg RSA -keysize 2048 -validity 10000

It asks for a password and a few details.

**2. Turn it into text**
- **Windows (PowerShell):** `[Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD\gss-release.jks")) | Set-Clipboard`
- **Mac:** `base64 -i gss-release.jks | pbcopy`

**3. Add three secrets** under GitHub → the repository → Settings → Secrets and variables → Actions:

| Name | Value |
|---|---|
| `ANDROID_KEYSTORE` | the copied text |
| `ANDROID_KEYSTORE_PASSWORD` | your password |
| `ANDROID_KEY_ALIAS` | `gss` |

Keep the `.jks` file and password somewhere safe. If you lose them, learners have to reinstall. Don't paste either one in this chat.

**One thing to decide first:** updates currently point to `gss-lab-updates.vercel.app`. Installed apps remember that address, so if you want your own domain, set it up before I publish.

When the secrets are in, reply **done**. I'll then publish the remaining installers for all five labs, check each file and add them to the download page.
