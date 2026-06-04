# 空きメシマップ

大学周辺の飲食店の待ち時間、混雑状況、学割、支払い方法、テイクアウト可否、人気ランキングを確認できる静的Web MVPです。

## Local

```bash
npm run dev
```

Open:

```txt
http://127.0.0.1:4173/
```

または `start-preview.cmd` をダブルクリックします。

## Stack

- HTML
- CSS
- Vanilla JavaScript
- localStorage
- Vercel static hosting

## Deploy

Production deploy:

```bash
vercel --prod
```

The current MVP has no secrets and does not require environment variables.

## Custom map image and location

- Put the Kandai-area map image at `assets/kandai-map.jpg`.
- When that file exists, the app uses it as the map background.
- If that file does not exist, the app shows the Google Maps satellite embed centered on the Kandai-mae area.
- The current-location button uses browser geolocation and shows the estimated accuracy in meters.
- The app also calculates the distance from the current location to `ラーメン 豚福 関大前`.
- Raw latitude/longitude is not saved.
- If the marker position is off, adjust `MAP_BOUNDS` in `app.js` to match the north/south/west/east edges of the image.
