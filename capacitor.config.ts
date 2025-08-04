import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
    appId: "com.example.app",
    appName: "capacitor-issue-keyboard-android",
    webDir: "build",
    zoomEnabled: false,
    plugins: {
        // https://capacitorjs.com/docs/apis/keyboard
        Keyboard: {
            // NOTE: resize the webview when keyboard shows
            resize: "native",
            // NOTE: fixes a bug on android according to docs
            resizeOnFullScreen: true,
        },

        // https://capacitorjs.com/docs/apis/splash-screen
        SplashScreen: {
            // NOTE: REQUIRED to keep the splash screen open until the app is ready, and then hide it with code on load
            launchAutoHide: false,
            showSpinner: false,
            // NOTE: supposed to fix bug with StatusBar (https://github.com/ionic-team/capacitor-plugins/issues/1160)
            launchFadeOutDuration: 0,
        },
    },
}

export default config
