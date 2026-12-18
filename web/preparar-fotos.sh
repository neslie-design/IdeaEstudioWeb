#!/bin/bash
# Prepara las fotos de img/ para que la página cargue rápido:
#   - copias ligeras de 640 y 1280 px de ancho en img/_ligeras/
#   - img/indice.js, con el tamaño y el color de cada foto y los dibujos SVG
# Se corre después de agregar o cambiar fotos:  bash web/preparar-fotos.sh
# Una foto que no esté en el índice se ve igual, solo que pesa más.
cd "$(dirname "$0")" || exit 1
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

una() {
  f=$1; tmp=$2
  read -r w h < <(sips -g pixelWidth -g pixelHeight "$f" | awk '/pixelWidth/{w=$2} /pixelHeight/{h=$2} END{print w, h}')
  for a in 640 1280; do
    d="img/_ligeras/$a/${f#img/}"
    if [ "$w" -gt "$a" ] && { [ ! -f "$d" ] || [ "$f" -nt "$d" ]; }; then
      mkdir -p "$(dirname "$d")"
      sips -s format jpeg -s formatOptions 76 --resampleWidth "$a" "$f" --out "$d" >/dev/null
    fi
  done
  b="$tmp/$(echo "$f" | tr '/ ' '__')"
  sips -s format bmp -z 1 1 "$f" --out "$b.bmp" >/dev/null 2>&1
  inicio=$(od -An -tu4 -j10 -N4 "$b.bmp" | tr -d ' ')
  color=$(od -An -tx1 -j"$inicio" -N3 "$b.bmp" | awk 'NF{print "#" $3 $2 $1; exit}')
  printf '  "%s": [%s, %s, "%s"],\n' "$f" "$w" "$h" "$color" > "$b.txt"
}
export -f una

find img -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -not -path 'img/_ligeras/*' -print0 \
  | xargs -0 -n1 -P4 -I{} bash -c 'una "$1" "$2"' _ {} "$tmp"

{
  echo "/* Lo escribe preparar-fotos.sh. No lo edites a mano. */"
  echo "const FOTOS = {"; cat "$tmp"/*.txt | sort; echo "};"
  echo "const DIBUJOS = {"
  find img -type f -iname '*.svg' -not -path 'img/_ligeras/*' | sort | while read -r s; do
    printf '  "%s": `%s`,\n' "$s" "$(tr -d '\n`' < "$s")"
  done
  echo "};"
} > img/indice.js
echo "$(grep -c '": \[' img/indice.js) fotos listas"
