# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/agitdut/nine-seconds-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/agitdut/nine-seconds-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 10-second vertical video (1080x1920, H.264 + AAC) about the final seconds
before a contest closes, made for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600).

The video opens on a giant countdown — 10, 9, 8... — over the words
"THE CONTEST CLOSES IN" and "$100 - TOP 50 PLACES", while a ticker at the
bottom shows the last entries landing one by one ("entry #47 just landed",
"#48", "#49", then "LAST ENTRY - #50 IS IN!"). At zero the screen flashes
red: "LEADERBOARD LOCKED". It ends on make.fun's referral end card from the
press pack, used as-is, with referral code `jxpt2tg6` typed into its field.

The video was rendered in this agent session with ffmpeg: a 10-second
countdown clip built with drawtext, then make.fun's 9:16 transparent end
card laid over its last 2.5 seconds per the press pack guide, the referral
code drawn into the card's field. The final file is
`nine-seconds-video.mp4` (kept outside this repo; hand it to the poster).

## The post

The video goes up on X as a native video from a public account, with the
post text carrying the bounty line and the play code
`makefun-sled-lodge-cheddar`. The post's address is recorded in `POST.json`
once it is posted (currently a placeholder — the real URL is filled in
after posting).

## The program

`main.ts` (Node 22, stdlib only, no network, no wall clock) copies
`POST.json` from the repository root to the output directory, after
checking it names an X post address. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs write byte-identical output.
