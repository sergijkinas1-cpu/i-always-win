#!/bin/sh
# Usage: sh icons/variants/use.sh 1|2|3
set -e
d="$(dirname "$0")/$1"; [ -d "$d" ] || { echo "no variant $1"; exit 1; }
cp "$d"/* "$(dirname "$0")/.."
echo "logo variant $1 is in icons/ now; bump VERSION in sw.js"
