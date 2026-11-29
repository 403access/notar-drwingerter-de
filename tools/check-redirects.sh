#!/usr/bin/env bash
# Prüft die 301-Map aus site/.htaccess gegen eine laufende Umgebung.
# Aufruf: bash tools/check-redirects.sh [BASE_URL]
# Standard: https://notar-drwingerter.de (nach dem Cutover)
set -uo pipefail

BASE="${1:-https://notar-drwingerter.de}"
FAIL=0
CHECKED=0

check_redirect() {
  local from="$1" to="$2"
  CHECKED=$((CHECKED + 1))
  local out code loc
  out=$(curl -sS -o /dev/null -D - --max-time 20 "$BASE$from" 2>/dev/null)
  code=$(printf '%s' "$out" | awk 'toupper($1) ~ /^HTTP/ {c=$2} END {print c}')
  loc=$(printf '%s' "$out" | awk 'tolower($1) == "location:" {sub(/\r$/,""); $1=""; sub(/^[ \t]+/,""); print; exit}')
  local want="$BASE$to"
  if [ "$code" != "301" ]; then
    echo "✗ $from → erwartet 301, erhalten ${code:-?}"
    FAIL=$((FAIL + 1))
    return
  fi
  if [ "$loc" != "$want" ]; then
    echo "✗ $from → erwartet $want, erhalten $loc"
    FAIL=$((FAIL + 1))
    return
  fi
  echo "✓ $from → $to"
}

check_status() {
  local path="$1" want="$2"
  CHECKED=$((CHECKED + 1))
  local code
  code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 20 "$BASE$path")
  if [ "$code" != "$want" ]; then
    echo "✗ $path → erwartet $want, erhalten $code"
    FAIL=$((FAIL + 1))
  else
    echo "✓ $path ($want)"
  fi
}

# --- Alt-URLs (aus der Sitemap der Bestandsseite) ---------------------------
while IFS='|' read -r from to; do
  [ -z "${from// /}" ] && continue
  check_redirect "$from" "$to"
done <<'MAP'
/HOME/|/
/HOME/index.php/;focus=abc|/
/NOTAR/|/notar/
/NOTAR/DR-ALEXANDER-WINGERTER/|/notar/
/NOTAR/MITARBEITER/|/notar/team/
/LEISTUNGEN/|/leistungen/
/LEISTUNGEN/IMMOBILIEN/|/leistungen/immobilien/
/LEISTUNGEN/UNTERNEHMEN/|/leistungen/unternehmen/
/LEISTUNGEN/VERERBEN/|/leistungen/vererben/
/LEISTUNGEN/SCHENKEN/|/leistungen/schenken/
/LEISTUNGEN/FAMILIE/|/leistungen/familie/
/LEISTUNGEN/NOTFALLVORSORGE/|/leistungen/notfallvorsorge/
/KOSTEN/|/kosten/
/KOSTEN/BERECHNUNG/|/kosten/#berechnung
/KOSTEN/BEISPIELE/|/kosten/#beispiele
/NOTARIAT/|/notariat/
/NOTARIAT/OeFFNUNGSZEITEN/|/notariat/#oeffnungszeiten
/NOTARIAT/ANFAHRT/|/notariat/#anfahrt
/NOTARIAT/KONTAKTFORMULAR/|/notariat/#kontakt
/LINKS/|/links/
/LINKS/REGISTER/|/links/#register
/LINKS/STANDESORGANISATIONEN/|/links/#organisationen
/LINKS/WEITERE-NUeTZLICHE-ADRESSEN/|/links/#weitere
/FORMULARE1/|/formulare/
/IMPRESSUM/|/impressum/
MAP

# --- Neue URLs müssen 200 liefern -----------------------------------------
for p in / /leistungen/ /leistungen/immobilien/ /kosten/ /notariat/ /formulare/ /links/ /impressum/ /datenschutz/ /barrierefreiheit/; do
  check_status "$p" 200
done

# --- 404 und Header --------------------------------------------------------
check_status /diese-seite-gibt-es-nicht/ 404

printf '\nHeader-Check: '
headers=$(curl -sSI --max-time 20 "$BASE/" 2>/dev/null)
for h in strict-transport-security content-security-policy x-content-type-options referrer-policy; do
  if printf '%s' "$headers" | grep -qi "^$h:"; then
    printf '✓ %s ' "$h"
  else
    printf '✗ %s ' "$h"
    FAIL=$((FAIL + 1))
  fi
done
echo

echo
echo "Geprüft: $CHECKED · Fehler: $FAIL"
[ "$FAIL" -eq 0 ] || exit 1
