#!/bin/zsh
set -euo pipefail

repo_dir="${0:A:h:h}"
output_dir="$repo_dir/assets/photos"
mkdir -p "$output_dir"

# This directory only contains generated web copies. Clear old numbered files so
# removed selections do not keep shipping with the site.
generated_photos=("$output_dir"/{sl,gg,yz,xt,nt,end}-*.jpg(N))
(( ${#generated_photos} )) && rm -- $generated_photos

typeset -A photos=(
  sl-01 '赛里木湖/DSCF9196.jpg'
  sl-02 '赛里木湖/DSCF8773.jpg'
  sl-03 '赛里木湖/DSCF9100.jpg'
  sl-04 '赛里木湖/DSCF9205.jpg'
  sl-05 '赛里木湖/DSCF9007.jpg'
  sl-06 '赛里木湖/DSCF9020.jpg'
  sl-07 '赛里木湖/DSCF8916.jpg'
  sl-08 '赛里木湖/DSCF8720.jpg'
  sl-09 '赛里木湖/DSCF9117.jpg'
  gg-01 '果子沟/DSCF9234_2.jpg'
  gg-02 '果子沟/DSCF9311_2.jpg'
  gg-03 '果子沟/DSCF9243_2.jpg'
  gg-04 '果子沟/DSCF9308_2.jpg'
  yz-01 '伊昭公路/DSCF9414_2.jpg'
  yz-02 '伊昭公路/DSCF9403_2.jpg'
  yz-03 '伊昭公路/DSCF9393_2.jpg'
  yz-04 '伊昭公路/DSCF9369_2.jpg'
  yz-05 '伊昭公路/DSCF9413_2.jpg'
  yz-06 '伊昭公路/DSCF9320_2.jpg'
  yz-07 '伊昭公路/DSCF9425_2.jpg'
  yz-08 '伊昭公路/DSCF9387_2.jpg'
  yz-09 '伊昭公路/DSCF9321_2.jpg'
  yz-10 '伊昭公路/DSCF9322_2.jpg'
  yz-11 '伊昭公路/DSCF9412_2.jpg'
  yz-12 '伊昭公路/DSCF9398_2.jpg'
  xt-01 '夏塔&薰衣草/DSCF9576_2.jpg'
  xt-02 '夏塔&薰衣草/DSCF9529_2.jpg'
  xt-03 '夏塔&薰衣草/DSCF9635_2.jpg'
  xt-04 '夏塔&薰衣草/DSCF9701_2.jpg'
  xt-05 '夏塔&薰衣草/DSCF9722_2.jpg'
  xt-06 '夏塔&薰衣草/DSCF9582_2.jpg'
  xt-07 '夏塔&薰衣草/DSCF9663_2.jpg'
  xt-08 '夏塔&薰衣草/DSCF9727_2.jpg'
  nt-01 '那拉提/DSCF9955_2.jpg'
  nt-02 '那拉提/DSCF9963_2.jpg'
  nt-03 '那拉提/DSCF9956_2.jpg'
  nt-04 '那拉提/DSCF9879_2.jpg'
  nt-05 '那拉提/DSCF9846_2.jpg'
  nt-06 '那拉提/DSCF9850_2.jpg'
  nt-07 '那拉提/DSCF9977_2.jpg'
  nt-08 '那拉提/DSCF9982_2.jpg'
  end-01 '那拉提/DSCF9972_2.jpg'
)

for name source in ${(kv)photos}; do
  echo "Optimizing $source -> assets/photos/$name.jpg"
  sips -Z 2000 -s format jpeg -s formatOptions 78 \
    "$repo_dir/$source" --out "$output_dir/$name.jpg" >/dev/null
done

echo "Done: $(du -sh "$output_dir" | cut -f1) in assets/photos"
