# Bol.com directe-link rapport

**Datum:** 2026-12-08
**Totaal producten:** 113
**Al een directe bol.com-productpagina:** 5
**Nog op zoeklink (`bol.com/nl/nl/s/?searchtext=<EAN of naam>`):** 108

---

## Waarom dit niet automatisch is opgelost

`lib/bol-api.js` bouwt bol.com-links met een EAN- of naam-zoekresultaat
(`bol.com/nl/nl/s/?searchtext=...`) als er geen directe `bolUrl` in
`data/products.js` staat. Om dat om te zetten naar een directe
productpagina (`/nl/nl/p/<slug>/<id>/`) is het bol.com interne product-ID
nodig — en dat kan alleen betrouwbaar uit twee bronnen komen:

1. **De bol.com catalog-API** — in de code staat vermeld dat deze al
   eerder een 403 gaf voor dit affiliate-account (niet beschikbaar).
2. **Een bol.com partner-datafeed** (zoals `data/feeds/coolblue.csv.gz`,
   dat eerder is gebruikt voor de Coolblue-koppeling in
   `coolblue-koppeling-rapport.md`) — dit bestand is niet aanwezig voor
   bol.com.

Zonder een van beide zou het product-ID per product via losse
live-zoekopdrachten moeten worden gegokt, met het risico op een verkeerd
gekoppeld product (precies het probleem dat stap 4b al blootlegde bij de
Tapo L530E/L535E-koppeling bij Coolblue). Daarom is dit bewust niet
automatisch "opgelost" met geraden URL's.

**Om dit wel te automatiseren:** vraag bij bol.com partner/affiliate
account een productdatafeed op (CSV/XML met EAN → productpagina-ID) en
plaats die in `data/feeds/`. Daarna kan dezelfde matchstrategie als
`scripts/coolblue-match-v2.cjs` worden toegepast.

---

## Producten met al een directe bol.com-link (5)

| Slug | Bol.com product-ID |
|---|---|
| aqara-presence-sensor-fp1e | 9300000184492428 |
| sonoff-zigbee-bewegingssensor-snzb-03p-voor-huisbeveiliging- | 9300000189727787 |
| sonoff-zigbee-openingssensor-voor-smart-home-systeem-met-bat | 9300000192511370 |
| aqara-cube-t1-pro | 9300000135991859 |
| tapo-c220-beveiligingscamera-binnen-2k-4mp-qhd-pan-tilt | 9300000162714113 |

---

## Producten zonder directe bol.com-link — gebruiken zoeklink (108)

| Slug | Naam | EAN |
|---|---|---|
| philips-hue-white-ambiance-starterkit | Philips Hue White Ambiance Starterkit | 8718696904503 |
| philips-hue-white-e27 | Philips Hue White E27 (losse lamp) | 8719514288232 |
| philips-hue-color-ambiance-e27 | Philips Hue Color Ambiance E27 | 8719514291171 |
| philips-hue-lightstrip-plus | Philips Hue Lightstrip Plus | 8721103087812 |
| govee-rgbic-ledstrip | Govee RGBIC Pro LED Strip (5 m) | 6974316999911 |
| tapo-l530e | Tapo L530E Wi-Fi Kleurlamp | 6935364006167 |
| innr-zigbee-e27 | Innr Zigbee E27 LED (4-pack) | 8718781555108 |
| tapo-l510e | Tapo L510E Slimme Wi-Fi Lamp | 6935364030988 |
| aqara-deur-raamsensor-p2 | Aqara Deur- & Raamsensor | 6970504219649 |
| eve-motion-matter-bewegingssensor | Eve Motion (Matter) | - |
| aqara-fp2-aanwezigheidssensor | Aqara FP2 Aanwezigheidssensor | 6970504219663 |
| aqara-temperatuur-rv-t1 | Aqara Temperatuur & RV Sensor T1 | 0192784001264 |
| tapo-t110 | Tapo T110 Contactsensor | 4897098682951 |
| aqara-waterleksensor-t1 | Aqara Waterleksensor T1 | 6975833352142 |
| tapo-t315 | Tapo T315 Temperatuur & Luchtvochtigheid | 4897098682401 |
| aqara-vibratiesensor | Aqara Vibratiesensor | 6975833357789 |
| ring-video-deurbel | Ring Video Deurbel (batterij) | 0840268997984 |
| google-nest-thermostaat | Google Nest Thermostaat | - |
| slimme-thermostaat-combiketel | Slimme Thermostaat voor Combiketel | 8721352852360 |
| tapo-ke100-kit | TP-Link KE100 KIT Radiatorknop | 4897098688588 |
| tapo-p115 | TP-Link Tapo P115 Slimme Stekker | 4897098687406 |
| tapo-p110 | TP-Link Tapo P110 Slimme Stekker | 4897098682432 |
| eve-energy | Eve Energy (Matter / Thread) | 4260195392328 |
| philips-hue-smart-plug | Philips Hue Smart Plug | 8719514342309 |
| philips-hue-smart-plug-combipack | Philips Hue Smart Plug + Dimmer Switch | 8719327502785 |
| innr-zigbee-outdoor-smart-plug | Innr Zigbee Outdoor Smart Plug | 8718781556273 |
| switchbot-matter-plug-mini | SwitchBot Matter Plug Mini | 0810150540291 |
| aqara-smart-plug | Aqara Smart Plug | 6970504210646 |
| aqara-doorbell-g410-grey | Aqara Video Doorbell G410 (Wit) | 6975833358397 |
| aqara-doorbell-g410-black | Aqara Video Doorbell G410 (Zwart) | 6975833358380 |
| tapo-d205 | Tapo D205 | 1210002607810 |
| tapo-d235 | Tapo D235 | 4895252501254 |
| reolink-video-doorbell-wifi | Reolink Video Doorbell Wi-Fi | 6978285036684 |
| eufy-indoor-cam | Eufy Indoor Cam | 0194644176136 |
| tapo-c225 | TP-Link Tapo C225 | - |
| eufy-solo-outdoor-cam | Eufy Solo Outdoor Cam | 0194644247546 |
| reolink-poe-camera | Reolink PoE Camera | 6976930225858 |
| tapo-c200 | TP-Link Tapo C200 | 6935364088095 |
| eve-cam | Eve Cam | 4260195392427 |
| aqara-motion-sensor | Aqara Bewegingssensor | 6970504219656 |
| eve-weather | Eve Weather | - |
| tapo-t100 | Tapo T100 Smart Motion Sensor | - |
| eve-door-window | Eve Door & Window | - |
| samsung-smartthings-hub | Aeotec Smart Home Hub (SmartThings) | - |
| homey-pro-early-2023 | Homey Pro (Early 2023) | 8719327218198 |
| homey-pro-2026 | Homey Pro (2026) | - |
| homey-bridge | Homey Bridge | 8717953223487 |
| philips-hue-bridge | Philips Hue Bridge | 8720169155114 |
| home-assistant-green | Home Assistant Green | - |
| tado-smart-thermostat-v3 | Tado Slimme Thermostaat V3+ | 4260328611968 |
| netatmo-slimme-thermostaat | Netatmo Slimme Thermostaat | 3700730503853 |
| tp-link-deco-xe75 | TP-Link Deco XE75 (WiFi 6E Mesh, 3-pack) | 0840030707148 |
| eero-pro-6e | Amazon Eero Pro 6E | - |
| google-nest-wifi-pro | Google Nest Wifi Pro | 0193575004563 |
| nuki-smart-lock-4-pro | Nuki Smart Lock 4 Pro | 6154545266286 |
| yale-linus-smart-lock | Yale Linus Smart Lock | 5052847179307 |
| danalock-v3 | Danalock V3 | - |
| frient-elektriciteitsmeter-interface-2-p1 | frient Elektriciteitsmeter Interface 2, P1 | - |
| shelly-pro-3em | Shelly Pro 3EM | 3800235268193 |
| brostrend-mini-ax900-wifi-6 | BrosTrend Mini AX900 WiFi 6 | - |
| philips-hue-gu10-white-ambiance | Philips Hue GU10 White Ambiance (2-pack) | 8719514340145 |
| philips-hue-dimmer-switch-v2 | Philips Hue Dimmer Switch V2 | 8719514274617 |
| philips-hue-motion-sensor | Philips Hue Motion Sensor (binnen) | 8719514342125 |
| tapo-l920-5-ledstrip | Tapo L920-5 RGBIC LED Strip (5m) | 4897098682609 |
| govee-outdoor-ledstrip | Govee Outdoor LED Strip (10m) | 6974316999430 |
| tapo-h200-smart-hub | Tapo H200 Smart Hub | 4897098689547 |
| aqara-hub-m3 | Aqara Hub M3 | 6975833351336 |
| tado-smart-thermostat-v3-bedraad | tado° Slimme Thermostaat V3+ (Bedraad) | 4260328611968 |
| tado-radiatorkraan-v3-plus | tado° Slimme Radiatorkraan V3+ | 4260328612040 |
| nuki-smart-lock-3-pro | Nuki Smart Lock 3.0 Pro | 9120072083969 |
| aqara-smart-lock-u200-lite | Aqara Smart Lock U200 Lite | 6970504219922 |
| tp-link-deco-xe75-2pack | TP-Link Deco XE75 (2-pack) | 4897098684986 |
| zendure-slimme-meter-p1 | Zendure Slimme Meter P1 | 6976552197113 |
| shelly-em | Shelly EM Energiemeter | 3800235268100 |
| aqara-rookmelder | Aqara Rookmelder (Zigbee) | - |
| aqara-mini-switch-t1 | Aqara Mini Switch T1 | 6975833352166 |
| tapo-t300-waterlekkagesensor | Tapo T300 Waterlekkagesensor | 4897098682364 |
| innr-smart-gu10-zigbee-4pack | Innr Smart GU10 Zigbee LED (4-pack) | 8718781550578 |
| eufy-c30-2k-draadloze-videodeurbel-bundel | eufy C30 2K Draadloze Video Deurbel (Bundel met 64GB SD) | 0194644900083 |
| philips-hue-go-tafellamp-white-and-color-zwart | Philips Hue Go tafellamp - White and Color - zwart | - |
| philips-hue-lily-starter-pack-white-and-color-prik | Philips Hue Lily Starter Pack White and Color prikspot 3-Pack | - |
| philips-hue-play-hdmi-sync-box-8k | Philips Hue Play HDMI Sync Box 8K | - |
| tp-link-tapo-l630-wit-en-gekleurd-licht-gu10-4-pac | TP-Link Tapo L630 - Wit en Gekleurd Licht - GU10 - 4-pack | - |
| nanoleaf-lines-60-degrees-starterkit-slimme-verlic | Nanoleaf Lines 60 Degrees Starterkit - 9 LED/RGB Lichtbalken | - |
| nanoleaf-shapes-mini-triangles-uitbreidingspakket- | Nanoleaf Shapes Mini Triangles Uitbreidingspakket - 10 Panelen | - |
| govee-neon-rope-light-2-white-5m | Govee Neon Rope Light 2 White (5m) | - |
| tp-link-tapo-c230 | TP-Link Tapo C230 | - |
| tp-link-tapo-c500 | TP-Link Tapo C500 | - |
| tp-link-tapo-c530ws | TP-Link Tapo C530WS | - |
| tp-link-tapo-d210-slimme-video-deurbel | TP-Link Tapo D210 Slimme Video Deurbel | - |
| tp-link-tapo-c520ws-2-pack-smart-battery-video-doo | TP-Link Tapo C520WS 2-pack + Smart Battery Video Doorbell D230S1 | - |
| hue-secure-bedrade-videodeurbel | Hue Secure Bedrade Videodeurbel | - |
| hue-secure-bedrade-videodeurbel-chime | Hue Secure Bedrade Videodeurbel + Chime | - |
| tp-link-tapo-l535e-wit-en-gekleurd-licht-e27 | TP-Link Tapo L535E - Wit en Gekleurd Licht - E27 | - |
| tp-link-tapo-l535e-wit-en-gekleurd-licht-e27-4-pac | TP-Link Tapo L535E - Wit en Gekleurd Licht - E27 - 4-pack | - |
| tp-link-tapo-l930-5-lichtstrip-5m | TP-Link Tapo L930-5 Lichtstrip 5m | - |
| bosch-slimme-kamerthermostaat-2 | Bosch Slimme Kamerthermostaat 2 | - |
| bosch-slimme-radiatorknop-2-matter | Bosch Slimme Radiatorknop 2 Matter | - |
| bosch-smart-home-controller-2 | Bosch Smart Home Controller 2 | - |
| bosch-deur-en-raamcontact-2-matter | Bosch Deur- en Raamcontact 2 Matter | - |
| bosch-draadloze-rookmelder-2 | Bosch Draadloze Rookmelder 2 | - |
| tp-link-tapo-t30-smart-sensor-kit | TP-Link Tapo T30 Smart Sensor Kit | - |
| tp-link-tapo-p410m | TP-Link Tapo P410M | - |
| bosch-smart-plug-compact | Bosch Smart Plug Compact | - |
| tp-link-deco-be25 | TP-Link Deco BE25 | - |
| tp-link-deco-be25-2-pack | TP-Link Deco BE25 2-pack | - |
| tp-link-deco-be65-2-pack | TP-Link Deco BE65 2-pack | - |
| tp-link-deco-x10-3-pack | TP-Link Deco X10 3-Pack | - |

---

## Scripts

Geen nieuwe scripts — dit rapport is handmatig gegenereerd uit
`data/products.js` (`node -e "import('./data/products.js')..."`). Zodra
een bol.com-datafeed beschikbaar is, kan dezelfde aanpak als
`scripts/coolblue-match-v2.cjs` + `scripts/coolblue-apply.cjs` hergebruikt
worden.
