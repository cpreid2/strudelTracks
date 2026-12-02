setcps(130/60/4)
await initHydra({ feedStrudel: 0 })

let vdrop = arrange(
  [24, "0"], [1, "[0.25 0.55 0.82 1]"], [15, "1"],
  [2, saw.slow(2).range(1, 0)], [22, "0"],
  [1, "[0.25 0.55 0.82 1]"], [15, "1"],
  [2, saw.slow(2).range(1, 0)], [14, "0"]
)
let vfloat = arrange([40, "0"], [2, saw.slow(2).range(0, 1)], [22, "1"], [1, "[0.75 0.45 0.15 0]"], [31, "0"])
let vfade = arrange([88, "0"], [8, saw.slow(8).range(0, .88)])

let vlines = arrange([8, "6"], [16, "10"], [56, "8"], [8, "9"], [8, saw.slow(8).range(8, 5)])
let vgrid = arrange([8, "0"], [16, "0.22"], [56, "0"], [8, "0.18"], [8, "0"])
let vscan = arrange(
  [8, "[0.015 0.01 0.006 0.004]*4"],
  [16, "[0.03 0.018 0.01 0.005]*4"],
  [56, "0.01"],
  [8, "[0.025 0.015 0.008 0.004]*4"],
  [8, "[0.012 0.008 0.005 0.004]*4"]
)

let vsym = arrange([64, "2"], [16, "<2 2 3 2>"], [16, "2"])
let vhue = arrange([24, "0"], [16, "<0 0.03 -0.02 0.04>"], [24, "0"], [16, "<0.42 0.46 0.38 0.48>"], [16, "0"])
let vkick = arrange([24, "0.02"], [16, "[0.07 0.035 0.015 0.01]*4"], [24, "0.02"], [16, "[0.09 0.045 0.02 0.01]*4"], [16, "0.02"])
let vclap = arrange(
  [24, "0.02"],
  [16, "[0.02 [0.07 0.035 0.02 0.02] 0.02 [0.08 0.04 0.02 0.02]]"],
  [24, "0.02"],
  [16, "[0.02 [0.09 0.045 0.02 0.02] 0.02 [0.11 0.05 0.02 0.02]]"],
  [16, "0.02"]
)

let vrib = arrange([40, "6"], [16, saw.slow(16).range(6, 11)], [8, saw.slow(8).range(11, 18)], [32, "6"])
let vwarp = arrange([40, "0.06"], [16, saw.slow(16).range(.05, .14)], [8, saw.slow(8).range(.14, .26)], [32, "0.06"])
let vtilt = arrange([56, "1.5708"], [8, saw.slow(8).range(1.5708, .785)], [32, "1.5708"])

osc(H(vlines), .01, 0)
  .thresh(.65, .32)
  .rotate(1.5708)
  .add(osc(H("<4 5 6 5>"), .008, 0).thresh(.75, .28), H(vgrid))
  .modulate(src(s0), .12)
  .modulate(osc(2, .02), H(vscan))
  .add(src(s0).luma(.15), .35)
  .color(.2, .72, .62)
  .hue(H("<0 0.02 -0.02 0.03>"))
  .blend(src(o1).scrollY(.002).mult(solid(.82, .86, .85)), .6)
  .out(o1)

osc(H("<8 10 9 11>"), .02, 0)
  .mult(osc(H("<6 8 7 9>"), -.015, 0).rotate(H("<0.5 0.7 0.85 0.65>")))
  .thresh(.45, .38)
  .kaleid(H(vsym))
  .modulateRotate(noise(1.6, .04), H(vclap))
  .modulateScale(osc(2.5, -.02), H(vkick))
  .modulate(src(s0), .1)
  .color(.82, .44, .32)
  .hue(H(vhue))
  .blend(src(o2).scale(1.005).rotate(.003).hue(.008).mult(solid(.86, .84, .88)), .68)
  .out(o2)

osc(H(vrib), .014, 0)
  .thresh(.62, .34)
  .rotate(H(vtilt))
  .modulate(voronoi(2.2, .08, .8), H(vwarp))
  .modulate(src(s0), .1)
  .add(src(s0).luma(.15), .28)
  .color(.28, .46, .82)
  .hue(H("<0 0.03 0.06 0.09>"))
  .blend(src(o3).scrollY(.002).scale(1.002).mult(solid(.84, .86, .9)), .65)
  .out(o3)

src(o1)
  .blend(src(o2), H(vdrop))
  .blend(src(o3), H(vfloat))
  .mult(osc(70, 0, 0).rotate(1.5708).contrast(.06).brightness(.46))
  .brightness(-.05)
  .blend(solid(0, 0, 0), H(vfade))
  .out(o0)

let swing = perlin.slow(7.3).range(0, .003).segment(16).add("[0 0.0042]*8")

let kick = stack(
  s("bd*4")
    .shape(perlin.slow(11.3).range(.17, .24))
    .decay(perlin.slow(9.1).range(.29, .36))
    .gain(perlin.slow(8.3).range(-.03, .03).add(rand.range(-.025, .025)).add("[0.8 0.75 0.79 0.76]")),
  s("~ ~ ~ [[~ ~ ~ bd?0.75] | [~ bd?0.82 ~ ~]]")
    .hpf(95).decay(.18).gain(rand.range(.25, .34)).late(.003)
).bank("RolandTR909").sustain(0).orbit(1)

let hats = stack(
  s("[hh*4] [hh*4] [hh [hh | hh | hh | hh*2] hh hh] [hh hh [hh | hh | hh*2] hh?0.12]")
    .gain(perlin.slow(6.1).range(-.06, .06).add(rand.range(-.04, .04)).add("[0.3 0.44 0.58 0.38 0.32 0.48 0.62 0.4]*2"))
    .decay(perlin.slow(5.3).range(.052, .095).add(rand.range(-.008, .012)))
    .speed(rand.range(.985, 1.018)).pan(perlin.slow(8.7).range(.44, .56)).sustain(0),
  s("[~ oh] [[~ oh] | [~ oh] | [~ ~ oh oh?0.5]] [~ oh] [[~ oh] | [~ ~ oh oh?0.4] | [~ oh?0.2]]")
    .gain(perlin.slow(7.9).range(-.05, .05).add(rand.range(-.04, .04)).add("<[0.54 0.58 0.54 0.6]!7 [0.54 0.58 0.6 0.66]>"))
    .decay(perlin.slow(6.4).range(.105, .165).add(rand.range(-.01, .015)))
    .speed(rand.range(.99, 1.012)).pan(perlin.slow(10.3).range(.46, .58)).sustain(0)
).bank("RolandTR909").hpf(perlin.slow(9.5).range(440, 620)).room(perlin.slow(8.1).range(.09, .17)).late(swing).orbit(3)

let perc = stack(
  s("~ cp ~ [cp | cp | cp | [cp ~ ~ cp?0.3]]")
    .gain(perlin.slow(5.7).range(.6, .68).add(rand.range(-.04, .04)))
    .decay(rand.range(.19, .26)).speed(rand.range(.982, 1.022)).sustain(0)
    .late(rand.range(.0015, .005).segment(4)),
  s("rim(5,16,2)")
    .gain(perlin.slow(4.9).range(-.04, .04).add(rand.range(-.03, .03)).add(0.24))
    .speed(rand.range(.985, 1.02)).hpf(perlin.slow(6.8).range(300, 440))
    .pan(perlin.slow(5.9).range(.36, .6)).late(swing),
  s("sd(3,16,6)").mask("<0 1>")
    .gain(rand.range(.14, .21)).decay(.11).sustain(0).hpf(260).pan(.56).late(swing)
).bank("RolandTR909").room(perlin.slow(7.4).range(.13, .23)).someCyclesBy(.16, x => x.room(.42)).orbit(3)

let bass = note(`<
  [[~ c2 c2 c2]!3 [~ c2 g1 c2]]
  [[~ ab1 ab1 ab1]!3 [~ ab1 eb2 ab1]]
  [[~ f1 f1 f1]!3 [~ f1 c2 f1]]
  [[~ g1 g1 g1]!3 [~ g1 d2 g1]]
  [[~ c2 c2 c2]!3 [~ c2 g1 c2]]
  [[~ ab1 ab1 ab1]!3 [~ ab1 eb2 ab1]]
  [[~ f1 f1 f1]!3 [~ f1 c2 f1]]
  [[~ g1 g1 g1]!3 [~ g1 bb1 d2]]
>`).s("supersaw").lpf(1040).lpenv(2.6).lpa(.005).lpd(.14).lps(0).lpr(.06)
  .attack(.005).decay(.16).sustain(.12).release(.07)
  .shape(.15).gain("[0 0.52 0.7 0.56]*4").orbit(1)

let pad = note("<[c3,eb3,g3,bb3,d4] [ab2,c3,eb3,g3,bb3] [f2,ab2,c3,eb3,g3] [g2,bb2,d3,f3,a3]>")
  .s("sawtooth,triangle").vib(.55).vibmod(.14).coarse(3)
  .lpf(sine.range(720, 1080).slow(8)).hpf(280)
  .attack(.35).decay(1.1).sustain(.65).release(1.4)
  .room(.7).size(.85).gain(.26).orbit(2)

let pulse = note("<[c4 g4 eb4] [c4 g4 eb4] [c4 ab4 f4] [d4 bb4 g4]>")
  .euclidRot(3, 16, 1)
  .s("triangle").fm(1.8).fmh(2).fmenv(2.5).fmdecay(.08)
  .lpf(sine.slow(8).range(1100, 2200)).hpf(350)
  .attack(.003).decay(.14).sustain(0).release(.06)
  .delay(.34).delaytime((60/134)*.75).delayfeedback(.4)
  .room(.35).gain(.22).orbit(2)

let hook = note(`<
  [[~ ~ g5 ~] [~ d5 ~ ~] [~ eb5 ~ ~] [~ ~ c5 ~]]
  [[~ ~ g5 ~] [~ eb5 ~ ~] [~ c5 ~ ~] [~ ~ eb5 ~]]
  [[~ ~ g5 ~] [~ f5 ~ ~] [~ eb5 ~ ~] [~ ~ c5 ~]]
  [[~ ~ f5 ~] [~ d5 ~ ~] ~ [~ ~ d5 ~]]
  [[~ ~ g5 ~] [~ d5 ~ ~] [~ eb5 ~ ~] [~ ~ c5 ~]]
  [[~ ~ g5 ~] [~ eb5 ~ ~] [~ c5 ~ ~] [~ ~ eb5 ~]]
  [[~ ~ g5 ~] [~ f5 ~ ~] [~ eb5 ~ ~] [~ ~ c5 ~]]
  [[~ ~ f5 ~] [~ d5 ~ g5] [~ a5 ~ ~] [~ bb5 ~ d5]]
>`).s("supersaw").lpf(200).lpenv(0.01).lpdecay(.518).lpq(1)
  .hpf(600).shape(.09)
  .attack(.013).decay(.124).sustain(.106).release(.09)
  .delay(.3).delaytime((60/134)*.75).delayfeedback(.44)
  .room(.25).gain(.93).orbit(3).penv(-12).pdecay(.045).off(1/16, x => x.add(note(12)).gain(.15))

let haze = s("pink*4").bpf(sine.range(1650, 2750).slow(8)).bpq(1.8).lpf(3000)
  .attack(.25).decay(.45).sustain(.75).release(.6)
  .coarse(4).room(.4).gain("[0.045 0.06 0.07 0.05]").orbit(3)

let intro = stack(
  kick.hpf("<120!4 20!4>").mask("<1!7 [1 1 1 0]>"),
  pad.lpf(saw.slow(8).range(350, 700)).gain(.22),
  haze.gain("<0.05!7 0.11>").room("<0.45!7 0.75>")
)

let groove = stack(
  kick.mask("<1!15 [1 0]>"),
  bass.mask("<1!15 [1 1 1 0]>"),
  hats.room(perlin.slow(8.1).range(.09, .17).add("<0!15 [0 0.32]>")),
  pulse.lpf(1300).gain(.16).mask("<0!8 1!8>"),
  pad.lpf(sine.slow(4).range(420, 620)).gain(.22),
  haze.gain("<0.055!15 0.13>").room("<0.4!15 0.8>")
)

let peakA = stack(
  kick.mask("<1!15 [1 0]>"),
  bass.mask("<1!15 [1 1 1 0]>"),
  hats.room(perlin.slow(8.1).range(.09, .17).add("<0!15 [0 0.32]>")),
  perc.room(perlin.slow(7.4).range(.13, .23).add("<0!15 [0 0.55]>")),
  pad,
  hook,
  haze.gain("<0.06!15 0.14>").room("<0.4!15 0.85>")
)

let breakdown = stack(
  pad.lpf(saw.slow(16).range(520, 1750)).room(.85).gain(.28),
  pulse.lpf(saw.slow(16).range(900, 2400)).room(.7).gain(.2),
  hook.lpf(saw.slow(16).range(2400, 3800)).room(.85).mask("<1!15 [1 0]>"),
  haze.room(.85).gain("<0.065!15 0.13>").lpf("<2600!15 3600>")
)

let build = stack(
  bass.hpf(saw.slow(8).range(600, 40)).mask("<1!7 [1 0]>"),
  hats.hpf(saw.slow(8).range(2200, 500)).room("<0.14!7 0.55>").mask("<1!7 [1 0]>"),
  pad.lpf(saw.slow(8).range(1200, 1850)).hpf(saw.slow(8).range(280, 520)).room(.85).mask("<1!7 0>"),
  pulse.lpf(saw.slow(8).range(1400, 2800)).gain(.22).mask("<1!7 [1 0]>"),
  hook.lpf(saw.slow(8).range(1800, 3800)).room(.75).mask("<1!7 [1 0]>"),
  haze.hpf(saw.slow(8).range(350, 2100)).lpf(saw.slow(8).range(1700, 4200)).gain(saw.slow(8).range(.05, .19)).room(.8).mask("<1!7 [1 0]>")
)

let peakB = stack(
  kick.mask("<1!15 [1 0]>"),
  bass.mask("<1!15 [1 1 1 0]>"),
  hats.room(perlin.slow(8.1).range(.09, .17).add("<0!15 [0 0.32]>")),
  perc.postgain(1.18).hpf(240).room(perlin.slow(7.4).range(.18, .28).add("<0!15 [0 0.46]>")),
  pad.lpf(sine.slow(8).range(1150, 1650)).gain(.3),
  pulse.gain(.22),
  hook.lpf(4200).gain(.5).room("<0.3!15 0.8>"),
  haze.gain("<0.065!15 0.14>").room("<0.4!15 0.8>")
)

let outro = stack(
  kick.mask("<1!15 [1 0]>"),
  hats.hpf(saw.slow(16).range(500, 1600)).mask("<1!15 [1 1 1 0]>"),
  bass.mask("<1!7 [1 1 1 0] 0!8>"),
  pulse.lpf(saw.slow(16).range(1600, 500)).gain(saw.slow(16).range(.18, .02)).mask("<1!8 0!8>"),
  perc.room(perlin.slow(7.4).range(.16, .26).add("<0!7 [0 0.5] 0!8>")).mask("<1!8 0!8>"),
  pad.lpf(saw.slow(8).range(1050, 340)).gain(saw.slow(8).range(.24, .08)).mask("<1!8 0!8>"),
  haze.lpf(saw.slow(16).range(2600, 900)).gain(saw.slow(16).range(.07, .005)).room(.5)
)

arrange([8, intro], [16, groove], [16, peakA], [16, breakdown], [8, build], [16, peakB], [16, outro])
  .scope({ thickness: 2.5 })
