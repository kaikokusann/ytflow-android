# YTFlow

Android 上で快適に YouTube を視聴するための専用ブラウザアプリです。
Mozilla の強力なブラウザエンジン「GeckoView」をベースにしており、チャット欄や不要な要素を自動的に整理・クリーンアップし、ライブチャットのオーバーレイ表示などをサポートします。

## 主な機能
- **ピクチャーインピクチャー (PiP)**: 他のアプリを使いながら小窓で動画を視聴できます。
- **LiveChat Flusher の統合**: ライブ配信のチャットをニコニコ動画のように動画上に流す拡張機能を標準搭載しています。
- **公式アプリとのシームレスな連携**: 視聴中の動画の「続き（秒数付き）」からワンタップで YouTube 公式アプリを開けます。

## よくある質問・注意点

**Q. APKのファイルサイズが非常に大きいのはなぜですか？**
A. 本アプリは、Android OS 内蔵の標準ブラウザエンジン（WebView）ではなく、Mozilla の独立した強力なブラウザエンジンである「GeckoView」をアプリ自体に内包（バンドル）して動作しているためです。このエンジンを採用することで、PC向けの高度なブラウザ拡張機能（LiveChat Flusherなど）をスマホ上で安定して動作させることが可能になっていますが、その代償としてアプリのベースサイズが通常よりも大きくなっています。

## ビルドとインストール方法

Android 13以上のarm64端末に対応しています。ビルドにはJDK 21、Android SDK Platform 37.2、Build Tools 37.0.0を使用します。Android StudioのSDK Managerか、既存のAndroid SDKの `sdkmanager "platforms;android-37.2" "build-tools;37.0.0"` で導入できます。ターミナルでは `ANDROID_HOME` または `local.properties` の `sdk.dir` でSDKの場所を指定してください。

```bash
git clone https://github.com/kaikokusann/ytflow-android.git
cd ytflow-android
./gradlew installDebug
```

Gradle Wrapperは9.9.4、Android Gradle Pluginは9.5.3、Kotlinは2.5.0です。GeckoViewと各拡張のバージョンは「アプリの設定」の一番下で確認できます。[内蔵拡張の更新と検証](docs/内蔵拡張の更新.md)に取り込み元とテスト手順を記載しています。

## サードパーティライセンスについて

本アプリは、以下のサードパーティ製拡張機能を含んでいます。

- **YouTube LiveChat Flusher**: 
  - 作者: [_y_s (ys-j)](https://github.com/ys-j)
  - ライセンス: [Mozilla Public License 2.0 (MPL-2.0)](https://www.mozilla.org/en-US/MPL/2.0/)
  - URL: https://github.com/ys-j/YoutubeLiveChatFlusher

LiveChat Flusher のソースコード（本リポジトリの `app/src/main/assets/extensions/live_chat_flusher` 内）は、MPL-2.0 ライセンスの下で提供されており、同ライセンスの規定に基づいて改変・再配布されています。

## ライセンス (License)

本アプリの独自コード（Kotlin部分）については、[MIT License](LICENSE) の下で公開されています。
詳細は `LICENSE` ファイルをご確認ください。
