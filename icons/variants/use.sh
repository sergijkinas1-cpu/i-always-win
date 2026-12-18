#!/bin/sh
# Usage: sh icons/variants/use.sh 1|2|3   (copies the logo into icons/app/, then bump VERSION in sw.js and the ?v= in index.html/manifest)
set -e
d="$(dirname "$0")/$1"; [ -d "$d" ] || { echo "no variant $1"; exit 1; }
cp "$d"/* "$(dirname "$0")/../app/"
echo "logo variant $1 is in icons/app/ now"
