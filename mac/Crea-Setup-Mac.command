#!/bin/bash
# Crea i .dmg di Preventivator 3000 (Apple Silicon e Intel). Da lanciare su un Mac.
cd "$(dirname "$0")" || exit 1
SRC="$PWD"
pausa() { [ -n "$CI" ] || read -r -p "Premi Invio per chiudere"; }
fail() { echo; echo "ERRORE: $1"; pausa; exit 1; }

[ "$(uname)" = "Darwin" ] || fail "questo script funziona solo su Mac."
command -v node >/dev/null 2>&1 || fail "Node.js non e installato: scaricalo da https://nodejs.org (versione LTS) e rilancia."
for f in main.js preload.js presets.js prusa.js printer.js splash.html index.html package.json icon.icns icon.png LICENSE-pdfjs.txt; do
  [ -f "$SRC/$f" ] || fail "manca il file $f. Estrai tutto lo ZIP e rilancia."
done

VER=$(node -p "require('./package.json').version")
ELECTRON=$(node -p "require('./package.json').devDependencies.electron")
OUT="$HOME/Desktop/Preventivator3000-DMG"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$OUT"

echo "Preventivator 3000 $VER - Electron $ELECTRON"
echo
echo "[1/3] Preparazione (serve internet)..."
cd "$WORK" || exit 1
npm init -y >/dev/null || fail "npm non funziona."
npm install "electron@$ELECTRON" --ignore-scripts --no-audit --no-fund || fail "download di Electron non riuscito."

build() {
  ARCH="$1"; LABEL="$2"; BINARCH="$ARCH"; [ "$ARCH" = x64 ] && BINARCH=x86_64
  echo
  echo "[2/3] App per $LABEL..."
  rm -rf "$WORK/node_modules/electron/dist" "$WORK/node_modules/electron/path.txt"
  npm_config_arch="$ARCH" node "$WORK/node_modules/electron/install.js" || fail "download di Electron ($ARCH) non riuscito."
  SRCAPP="$WORK/node_modules/electron/dist/Electron.app"
  [ -d "$SRCAPP" ] || fail "Electron non trovato dopo il download."

  STAGE="$WORK/stage-$ARCH"; APP="$STAGE/Preventivator 3000.app"
  mkdir -p "$STAGE"
  cp -R "$SRCAPP" "$APP" || fail "copia dell'app non riuscita."
  lipo -archs "$APP/Contents/MacOS/Electron" | grep -qw "$BINARCH" || fail "architettura sbagliata: atteso $ARCH."

  RES="$APP/Contents/Resources"
  mkdir -p "$RES/app"
  for f in main.js preload.js presets.js prusa.js printer.js splash.html index.html LICENSE-pdfjs.txt; do cp "$SRC/$f" "$RES/app/"; done
  # productName resta Preventivi3D: da li' dipende la cartella dei dati dell'utente
  node -e "const p=require('$SRC/package.json');for(const k of ['scripts','devDependencies','build'])delete p[k];require('fs').writeFileSync(process.argv[1],JSON.stringify(p,null,2))" "$RES/app/package.json"
  cp "$SRC/icon.png" "$RES/app/icon.ico"
  cp "$SRC/icon.icns" "$RES/electron.icns"

  PB=/usr/libexec/PlistBuddy; PL="$APP/Contents/Info.plist"
  "$PB" -c "Set :CFBundleName 'Preventivator 3000'" "$PL"
  "$PB" -c "Set :CFBundleDisplayName 'Preventivator 3000'" "$PL"
  "$PB" -c "Set :CFBundleIdentifier com.preventivi3d.app" "$PL"
  "$PB" -c "Set :CFBundleShortVersionString $VER" "$PL"
  "$PB" -c "Set :CFBundleVersion $VER" "$PL"

  # macOS 15 chiede il permesso per la rete di casa: serve per la stampante
  "$PB" -c "Add :NSLocalNetworkUsageDescription string Serve per leggere lo stato della stampante Bambu Lab sulla rete di casa." "$PL" 2>/dev/null

  xattr -cr "$APP"
  codesign --force --deep --sign - "$APP" || fail "firma locale non riuscita."
  codesign --verify --deep "$APP" || fail "verifica della firma non riuscita."

  echo
  echo "[3/3] Creazione del .dmg per $LABEL..."
  ln -s /Applications "$STAGE/Applications"
  DMG="$OUT/Preventivator3000-$VER-Mac-$LABEL.dmg"
  rm -f "$DMG"
  hdiutil create -volname "Preventivator 3000" -srcfolder "$STAGE" -ov -format UDZO "$DMG" >/dev/null || fail "creazione del .dmg non riuscita."
  echo "Creato: $DMG"
}

build arm64 AppleSilicon
build x64 Intel

echo
echo "FATTO. I due .dmg sono in: $OUT"
[ -n "$CI" ] || open "$OUT"
pausa
exit 0
