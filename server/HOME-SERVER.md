# 🏠 自宅サーバーに控えの sync.php を置く手順

最終更新: アプリ v15.163 / sync.php v2.1

ConoHa（主）とは別に、自宅サーバーに **控えの `sync.php`** を置く手順です。
アプリ（v15.163〜）は ConoHa に送れたら、同じ中身（暗号化したまま）を控えにも送ります。
控えは「ConoHa が止まったときに Muse が読む予備」で、アプリが読み込むのは ConoHa だけです。
契約は [API.md](../API.md) 11-5。

- 置くのは `sync.php` だけです。**`propose.php`（提案の受け箱）は ConoHa だけ**に置きます（両方に置くと同じ提案が2回出るため）。
- `sync.php` の中身はひな形 `server/sync.php.example` のまま使います。書き換えるのは設定の値（3つ）だけです。
- 秘密の値（トークン）は、前寺さんが SSH で入った自宅サーバーの上で作ります。チャット・連携ハブ・リポジトリには書きません。

## 自宅サーバーの前提

- Debian 13、Apache2 ＋ PHP 8.4（libapache2-mod-php）
- LAN 内の住所 `192.168.0.98`、ユーザー `maedera`（sudo 可）
- 外への公開は Cloudflare Tunnel（https）。ドメインが決まるまでは LAN 内で試す

## 置き場所

| もの | 場所 | 持ち主・権限 |
|---|---|---|
| `sync.php` | `/var/www/html/health/sync.php`（Web から見える） | `root:www-data`・`640` |
| データ | `/var/lib/health-sync/`（**Web から見えない場所**） | `www-data:www-data`・`700` |
| PHP の設定 | `/etc/php/8.4/apache2/conf.d/99-health-sync.ini` | `root`・`644` |

データを Web の外に置くのは、Debian の Apache が初期設定では `.htaccess` を読まないためです（ConoHa では `.htaccess` で隠していますが、自宅ではそれが効きません）。

---

## 1. ファイルを送る（手元の PC で）

health-app のフォルダで：

```bash
scp server/sync.php.example maedera@192.168.0.98:/tmp/sync.php
```

ここから先は自宅サーバーに SSH で入って実行します：

```bash
ssh maedera@192.168.0.98
```

## 2. 置く（自宅サーバーで）

```bash
sudo install -d -o www-data -g www-data -m 700 /var/lib/health-sync
```

```bash
sudo install -d -m 755 /var/www/html/health
```

```bash
sudo install -o root -g www-data -m 640 /tmp/sync.php /var/www/html/health/sync.php && rm /tmp/sync.php
```

保存先を Web の外に向けます：

```bash
sudo sed -i "s|^const DATA_DIR .*|const DATA_DIR        = '/var/lib/health-sync';|" /var/www/html/health/sync.php
```

一度に送れる大きさを上げます（同期は最大 20MB。PHP の初期値は 8MB）：

```bash
printf 'post_max_size = 25M\nupload_max_filesize = 25M\n' | sudo tee /etc/php/8.4/apache2/conf.d/99-health-sync.ini
```

```bash
sudo systemctl reload apache2
```

## 3. ダミーの値で試す（本番の値はまだ入れない）

試すためだけのトークンを2つ作り、そのハッシュを入れます（このシェルを閉じると消えます）：

```bash
FULL=$(openssl rand -hex 32); RO=$(openssl rand -hex 32)
```

```bash
sudo sed -i -e "s|^const SYNC_AUTH_HASH .*|const SYNC_AUTH_HASH  = '$(printf %s "$FULL" | sha256sum | cut -d' ' -f1)';|" -e "s|^const SYNC_READ_HASH .*|const SYNC_READ_HASH  = '$(printf %s "$RO" | sha256sum | cut -d' ' -f1)';|" /var/www/html/health/sync.php
```

ダミーのデータ（先頭が `HS1` の、意味のないバイト列）を作ります：

```bash
{ printf 'HS1\001'; head -c 200 /dev/urandom; } > /tmp/dummy.bin; head -c 15000000 /dev/urandom | { printf 'HS1\001'; cat; } > /tmp/big.bin
```

順に試します。`→` の右が期待する結果です。

```bash
U=http://localhost/health/sync.php; c(){ curl -s -o /dev/null -w '%{http_code}\n' "$@"; }
```

トークンなし → `401`
```bash
c "$U?a=meta"
```

本物（ダミー）で読む → `200`
```bash
c -H "X-Sync-Auth: $FULL" "$U?a=meta"
```

本物（ダミー）で送る → `200`
```bash
c -X POST --data-binary @/tmp/dummy.bin -H "Content-Type: application/octet-stream" -H "X-Sync-Auth: $FULL" -H "X-Base-Rev: force" "$U?a=put"
```

15MB を送る（PHP の設定が効いているか） → `200`（`400` なら `post_max_size` が効いていない）
```bash
c -X POST --data-binary @/tmp/big.bin -H "Content-Type: application/octet-stream" -H "X-Sync-Auth: $FULL" -H "X-Base-Rev: force" "$U?a=put"
```

読み取り専用で読む → `200`
```bash
c -H "X-Sync-Auth: $RO" "$U?a=get"
```

読み取り専用で送る → `403`（書けない）
```bash
c -X POST --data-binary @/tmp/dummy.bin -H "Content-Type: application/octet-stream" -H "X-Sync-Auth: $RO" -H "X-Base-Rev: force" "$U?a=put"
```

許可していないサイトから → `403`
```bash
c -H "Origin: https://example.com" -H "X-Sync-Auth: $FULL" "$U?a=meta"
```

アプリのサイトからの事前確認 → `204`
```bash
c -X OPTIONS -H "Origin: https://yuradream3838.github.io" "$U"
```

データが Web から見えない → `404`
```bash
c http://localhost/health/sync_data/meta.json
```

データの置き場所と持ち主 → `hist/1.bin` などがあり、持ち主が `www-data`
```bash
sudo ls -la /var/lib/health-sync /var/lib/health-sync/hist
```

手元の PC（LAN）からも届くか → `401`（手元の PC で実行）
```bash
curl -s -o /dev/null -w '%{http_code}\n' http://192.168.0.98/health/sync.php
```

## 4. 片付けて、本番の値を入れる

ダミーのデータを消します：

```bash
sudo find /var/lib/health-sync -mindepth 1 -delete; rm -f /tmp/dummy.bin /tmp/big.bin; unset FULL RO
```

本番の値を入れます。

- **`SYNC_AUTH_HASH`**：アプリの「⚙設定 → ☁️ ConoHa 同期 → 🔐 サーバに貼る値」。**ConoHa の sync.php と同じ値**です（合言葉から作る値なので、新しく作るものではありません）。
- **`SYNC_READ_HASH`**：Muse の控え用の読み取り専用トークン。**ConoHa のものとは別に新しく作ります**（片方が漏れても、もう片方は無事にするため）。

```bash
sudo nano /var/www/html/health/sync.php
```

`SYNC_AUTH_HASH` の `'…'` の中に「サーバに貼る値」を貼って保存します。

Muse の控え用トークンを作って、ハッシュだけをサーバに入れます：

```bash
RO=$(openssl rand -hex 32); sudo sed -i "s|^const SYNC_READ_HASH .*|const SYNC_READ_HASH  = '$(printf %s "$RO" | sha256sum | cut -d' ' -f1)';|" /var/www/html/health/sync.php
```

トークン本体を表示して、Muse の保管庫に入れます（入れたら画面を消し、変数も消します）：

```bash
echo "$RO"; unset RO; clear
```

入ったかの確認（ハッシュの行が64桁になっていればよい・トークン本体はファイルに無い）：

```bash
sudo grep -E "^const (SYNC_AUTH_HASH|SYNC_READ_HASH|DATA_DIR)" /var/www/html/health/sync.php
```

## 5. Cloudflare Tunnel ができたら（ドメインが決まってから）

1. Tunnel の行き先は `http://localhost:80`。公開する住所を `https://<ホスト名>/health/sync.php` にする。
2. 手元の PC から、トークンなしで `401` が返ることを確かめる：
   ```bash
   curl -s -o /dev/null -w '%{http_code}\n' https://<ホスト名>/health/sync.php
   ```
3. アプリ（**同期している端末すべて**：スマホ・PC）で、⚙設定 → ☁️同期 →「🏠 控えのサーバ」に `https://<ホスト名>/health/sync.php` を入れて「💾 このURLを控えにする」。
   「✅ 控えに送りました（控えの版1）」と出ればつながっています。「🔌 控えの接続を確かめる」でも確かめられます。
4. Muse に URL を伝える（URL は秘密ではないので連携ハブに書いてよい。トークンは保管庫で）。

## うまくいかないとき

| 出たもの | 見るところ |
|---|---|
| `401`（本物の値で） | `SYNC_AUTH_HASH` が「サーバに貼る値」と同じか（前後に空白が無いか） |
| `400 empty`（大きいデータ） | `99-health-sync.ini` が読まれているか（Apache 側の設定。`sudo systemctl reload apache2` をしたか） |
| `500 mkdir` / `lock` / `write` | `/var/lib/health-sync` の持ち主が `www-data` で `700` か |
| アプリで「控えに送れませんでした（Failed to fetch）」 | URL が `https://` か・Tunnel が動いているか・`ALLOWED_ORIGINS` に `https://yuradream3838.github.io` があるか |
| 控えの版が ConoHa の版と違う | 正常です（控えの版の番号は控えのもの）。新しさは `savedAt` で比べる |
