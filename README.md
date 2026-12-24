# Dark themes

A mod for Claude Code that adds 324 dark themes to the Code tab of the Claude desktop app, with a searchable picker pane and a `/dark-theme` command. Changing colors needs Claude Code 2.1.324 or later.

## Install

At the prompt of a terminal session:

```
/plugin install dark-themes --marketplace coluracetam/dark-themes
```

Answer `y` to add the marketplace, then choose a scope. The user scope turns the mod on in every session.

From a shell:

```
claude plugin install dark-themes --marketplace coluracetam/dark-themes
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `coluracetam/dark-themes`, then **Add plugin**.

## Use

| Type | What it does |
| --- | --- |
| `/dark-theme` | Opens the picker, where you can search and browse by collection |
| `/dark-theme lull` | Turns on a theme by name; the start of a name is enough |
| `/dark-theme next` | Steps to the next theme |
| `/dark-theme black`, `darker` or `original` | Sets how dark every theme is; `darker` is the default |
| `/dark-theme off` | Brings back the app's own look |

The first run turns on Tokyo Night and opens the picker. The theme and depth you choose are remembered.

## Themes

There are 21 collections. Many themes also draw a quiet pattern behind the conversation, set messages in a serif or monospaced font, or reshape your message bubbles.

### Classics

| Theme | Name to type | Look |
| --- | --- | --- |
| Lull | `lull` | Soft, warm and low glare |
| Lull Blue | `lull-blue` | Soft, cool blue and low glare |
| Lull Green | `lull-green` | Soft, mossy green and low glare |
| Green Terminal | `terminal` | Phosphor green, monospaced |
| Blue Terminal | `blue-terminal` | Phosphor blue, monospaced |
| Night Sky | `night-sky` | Light blue on starry navy, monospaced |
| Tokyo Night | `tokyo-night` | Indigo and neon blue |
| Catppuccin Mocha | `catppuccin` | Soft pastels |
| Dracula | `dracula` | Purple and pink |
| Nord | `nord` | Arctic blue-gray |
| Gruvbox | `gruvbox` | Retro and warm |
| One Dark | `one-dark` | The Atom classic |
| Rosé Pine | `rose-pine` | Muted rose and gold |
| Kanagawa | `kanagawa` | Ink and old paper |
| Everforest | `everforest` | Quiet woodland |
| Solarized Dark | `solarized` | Deep teal |
| Monokai | `monokai` | Bright on olive |
| Synthwave | `synthwave` | Neon at night |
| Ayu Dark | `ayu` | Near-black and amber |
| Midnight | `midnight` | True black for OLED |
| Carbon | `carbon` | Neutral gray, no tint |
| Ember | `ember` | Coals and brown |
| Abyss | `abyss` | Deep-sea blue |
| Moss | `moss` | Dark green and cream |

Those named after well-known editor themes are adaptations, with some shades adjusted for readability. The three Lull themes, Green Terminal, Blue Terminal, Night Sky, Midnight, Carbon, Ember, Abyss and Moss were made for this mod.

### More collections

The 300 themes below were all made for this mod.

<details>
<summary><b>Deep Space</b>: planets, stars and the dark between them (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Nebula | `nebula` | Magenta gas clouds on violet |
| Pulsar | `pulsar` | Icy blue flashes on near-black |
| Event Horizon | `event-horizon` | A thin orange ring around nothing |
| Andromeda | `andromeda` | Lilac spiral on deep indigo |
| Red Dwarf | `red-dwarf` | A small red sun, burning low |
| Saturn Rings | `saturn-rings` | Pale gold bands on brown-gray |
| Europa | `europa` | Cracked ice with rusty lines |
| Titan Haze | `titan-haze` | Thick orange smog |
| Comet Tail | `comet-tail` | Green-white streak on blue-black |
| Solar Flare | `solar-flare` | Yellow-white heat on maroon |
| Dark Matter | `dark-matter` | Barely there violet-gray |
| Lunar Dust | `lunar-dust` | Gray regolith and earthlight |
| Mars Dusk | `mars-dusk` | Butterscotch ground, blue sunset |
| Neptune | `neptune` | Saturated storm blue |
| Supernova | `supernova` | White-hot core, pink and teal shell |

</details>

<details>
<summary><b>Ocean</b>: from tide pools down to the trench (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Kelp Forest | `kelp-forest` | Olive fronds in green water |
| Coral Reef | `coral-reef` | Coral pink on warm teal |
| Bioluminescence | `bioluminescence` | Glowing cyan in black water |
| Abyssal Vent | `abyssal-vent` | Sulfur yellow over black smoke |
| Manta | `manta` | Slate gray with a white belly |
| Tide Pool | `tide-pool` | Anemone green and urchin purple |
| Lagoon | `lagoon` | Turquoise shallows at night |
| Shipwreck | `shipwreck` | Verdigris on waterlogged timber |
| Pearl Diver | `pearl-diver` | Pearl sheen on ink blue |
| Anglerfish | `anglerfish` | One lure in total darkness |
| Arctic Water | `arctic-water` | Glacier blue and white |
| Storm Surge | `storm-surge` | Green-gray swell and foam |
| Sea Glass | `sea-glass` | Frosted aqua and bottle green |
| Octopus Ink | `octopus-ink` | Purple-black with a rust sucker |
| Lighthouse | `lighthouse` | A warm beam over cold navy |

</details>

<details>
<summary><b>Forest Floor</b>: moss, bark and things that grow in shade (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Pine Needle | `pine-needle` | Resin and dark evergreen |
| Fern Gully | `fern-gully` | Bright fronds in wet shade |
| Mushroom Cap | `mushroom-cap` | Beige gills and brown velvet |
| Bluebell Wood | `bluebell-wood` | Violet-blue carpet under green |
| Redwood | `redwood` | Cinnamon bark and fog |
| Birch Night | `birch-night` | White bark with black marks |
| Firefly | `firefly` | Yellow-green sparks at dusk |
| Lichen | `lichen` | Orange-gold crust on gray-green stone |
| Blackberry | `blackberry` | Purple juice on thorny green |
| Foxglove | `foxglove` | Pink bells in dim woodland |
| Ivy Wall | `ivy-wall` | Glossy green on old brick |
| Cedar Smoke | `cedar-smoke` | Blue smoke over red wood |
| Wild Mint | `wild-mint` | Cool leaf and white flower |
| Truffle | `truffle` | Earthy black-brown |
| Bamboo Grove | `bamboo-grove` | Straw yellow stalks on green |

</details>

<details>
<summary><b>Weather</b>: skies with something happening in them (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Aurora | `aurora` | Green curtains, violet edges |
| Thunderhead | `thunderhead` | Bruised purple-gray cloud |
| Monsoon | `monsoon` | Warm rain on green-gray |
| First Snow | `first-snow` | Quiet blue-white flakes |
| Fog Bank | `fog-bank` | No edges, only gray |
| Heat Lightning | `heat-lightning` | Pink flicker on warm violet |
| Blue Hour | `blue-hour` | The last light, all one blue |
| Harvest Moon | `harvest-moon` | Low orange moon, dark field |
| Hailstorm | `hailstorm` | Hard white on steel green |
| Rain on Glass | `rain-on-glass` | City lights through droplets |
| Eclipse | `eclipse` | Corona around a black disc |
| Frostbite | `frostbite` | Painfully cold cyan |
| Sirocco | `sirocco` | Hot wind, dust and rose |
| Petrichor | `petrichor` | Wet earth after rain |
| Red Sky | `red-sky` | Sailor's warning at dawn |

</details>

<details>
<summary><b>Gemstones</b>: cut, polished and lit from inside (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Amethyst | `amethyst` | Clear purple crystal |
| Emerald Cut | `emerald-cut` | Deep green with a cold flash |
| Ruby Vault | `ruby-vault` | Blood red and gold settings |
| Sapphire | `sapphire` | Royal blue, sharp facets |
| Topaz | `topaz` | Honey amber on smoke |
| Black Opal | `black-opal` | Every color, on black |
| Garnet | `garnet` | Dark wine red |
| Malachite | `malachite` | Banded green stone |
| Lapis Lazuli | `lapis-lazuli` | Ultramarine flecked with pyrite |
| Obsidian | `obsidian` | Volcanic glass, hard edges |
| Jade | `jade` | Milky green, carved smooth |
| Rose Quartz | `rose-quartz` | Pale pink haze |
| Tiger Eye | `tiger-eye` | Gold bands in brown silk |
| Citrine | `citrine` | Lemon light on gray-olive |
| Labradorite | `labradorite` | Gray until it flashes blue |

</details>

<details>
<summary><b>Metalwork</b>: alloys, forges and workbenches (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Gunmetal | `gunmetal` | Blue-gray and all business |
| Copper Patina | `copper-patina` | Verdigris over bright copper |
| Brass Lamp | `brass-lamp` | Warm yellow metal, green shade |
| Rust Belt | `rust-belt` | Oxide orange on steel |
| Tungsten | `tungsten` | Filament glow in a gray bulb |
| Gold Leaf | `gold-leaf` | Gilding on black lacquer |
| Pewter | `pewter` | Soft gray tableware |
| Blue Steel | `blue-steel` | Tempered blade, straw to blue |
| Forge | `forge` | Orange heat, black iron |
| Mercury | `mercury` | Liquid silver on violet-gray |
| Bronze Age | `bronze-age` | Brown-gold and old green |
| Cast Iron | `cast-iron` | Seasoned black pan |
| Titanium | `titanium` | Cool white-gray, thin lines |
| Solder | `solder` | Green board, silver joints |
| Anodized | `anodized` | Purple-to-teal metal film |

</details>

<details>
<summary><b>Kitchen</b>: roasted, steeped, salted and spiced (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Espresso | `espresso` | Crema on black coffee |
| Dark Chocolate | `dark-chocolate` | Eighty-five percent |
| Matcha | `matcha` | Whisked green and cream |
| Cinnamon | `cinnamon` | Red-brown bark and sugar |
| Black Sesame | `black-sesame` | Speckled gray-black |
| Earl Grey | `earl-grey` | Bergamot in blue-gray tea |
| Salted Caramel | `salted-caramel` | Burnt sugar, white flakes |
| Blueberry Jam | `blueberry-jam` | Purple-blue and sticky |
| Chili Oil | `chili-oil` | Red slick, green scallion |
| Black Garlic | `black-garlic` | Sweet, dark and sticky |
| Pistachio | `pistachio` | Pale green nut, pink skin |
| Honeycomb | `honeycomb` | Gold cells, brown wax |
| Saffron | `saffron` | Red threads, yellow stain |
| Fig | `fig` | Green skin, crimson inside |
| Miso | `miso` | Tan paste and seaweed |

</details>

<details>
<summary><b>Bar Cart</b>: low light and something in a glass (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Old Fashioned | `old-fashioned` | Whiskey, orange peel, bitters |
| Merlot | `merlot` | Soft red wine in the dark |
| Absinthe | `absinthe` | Green fairy, sugar cube |
| Negroni | `negroni` | Bitter red-orange over ice |
| Stout | `stout` | Black body, tan head |
| Plum Wine | `plum-wine` | Sweet purple-pink |
| Sake Bar | `sake-bar` | Paper lanterns, pale wood |
| Mojito | `mojito` | Lime, mint and crushed ice |
| Sloe Gin | `sloe-gin` | Hedgerow purple, clear spirit |
| Mulled Wine | `mulled-wine` | Clove, orange and red |
| Cherry Cola | `cherry-cola` | Fizzy brown-red |
| Ginger Beer | `ginger-beer` | Cloudy gold with a bite |
| Smoked Whiskey | `smoked-whiskey` | Peat smoke and amber |
| Limoncello | `limoncello` | Sun yellow, cold glass |
| Elderflower | `elderflower` | Cream blossom, soft green |

</details>

<details>
<summary><b>Night Cities</b>: streetlight, stone and water (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Kyoto Lantern | `kyoto-lantern` | Red paper light on dark cedar |
| Havana Night | `havana-night` | Faded turquoise and mango |
| Lisbon Tile | `lisbon-tile` | Cobalt glaze on white |
| Marrakesh | `marrakesh` | Terracotta walls, teal doors |
| Reykjavik | `reykjavik` | Basalt, steam and red roofs |
| Istanbul Dusk | `istanbul-dusk` | Rose sky behind blue domes |
| Berlin Concrete | `berlin-concrete` | Raw gray and U-Bahn yellow |
| New Orleans | `new-orleans` | Purple, green and gold |
| Seoul Neon | `seoul-neon` | Pink signs over wet asphalt |
| Venice Canal | `venice-canal` | Green water, faded rose plaster |
| Oslo Winter | `oslo-winter` | Blue snow and lit windows |
| Cairo Night | `cairo-night` | Sandstone under deep blue |
| Shanghai Fog | `shanghai-fog` | Magenta towers in gray haze |
| Buenos Aires | `buenos-aires` | Tango red and worn gold |
| Prague | `prague` | Green copper, cobbles, gaslight |

</details>

<details>
<summary><b>Neon</b>: loud color on a quiet page (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Arcade | `arcade` | Cabinet glow and tokens |
| Vaporwave | `vaporwave` | Pink and aqua marble mall |
| Laser Grid | `laser-grid` | Red beams in a black room |
| Cyber Lime | `cyber-lime` | Highlighter green on carbon |
| Hot Pink | `hot-pink` | Exactly what it says |
| Electric Violet | `electric-violet` | Ultraviolet, straight up |
| Glowstick | `glowstick` | Lime and orange in the dark |
| Neon Noir | `neon-noir` | One pink sign, blue shadows |
| Plasma | `plasma` | Violet arcs with a white core |
| Acid Rain | `acid-rain` | Toxic yellow-green drizzle |
| Blacklight | `blacklight` | White cotton gone blue |
| Night Drive | `night-drive` | Dashboard red and highway teal |
| Pixel Rave | `pixel-rave` | Four loud colors at once |
| Voltage | `voltage` | Blue-white arc, yellow warning |
| Hologram | `hologram` | Cyan and lilac interference |

</details>

<details>
<summary><b>Old Machines</b>: phosphor, paper tape and beige plastic (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Amber Monitor | `amber-monitor` | Orange phosphor on brown-black |
| Blueprint | `blueprint` | White lines on drafting blue |
| Mainframe | `mainframe` | Pale green, cold cabinets |
| Punch Card | `punch-card` | Manila card, dark holes |
| Floppy | `floppy` | Matte black, one blue label |
| Dial-Up | `dial-up` | Teal desktop, gray windows |
| White Phosphor | `white-phosphor` | Gray-white glow, no color |
| Boot Screen | `boot-screen` | Setup blue with yellow keys |
| Oscilloscope | `oscilloscope` | A green trace on a graticule |
| Teletype | `teletype` | Purple ribbon on roll paper |
| Cassette | `cassette` | Brown tape, orange stripe |
| Modem | `modem` | Red LEDs on putty gray |
| Pager | `pager` | Black on olive, reversed |
| Pocket Console | `pocket-console` | Four shades of pea green |
| Sonar | `sonar` | Green sweep on black glass |

</details>

<details>
<summary><b>Studio</b>: ink, paint, paper and glass (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Sumi Ink | `sumi-ink` | Wet black on rice paper |
| Cyanotype | `cyanotype` | Prussian blue sun print |
| Linocut | `linocut` | One red block, one black |
| Charcoal Sketch | `charcoal-sketch` | Smudged gray, no ink |
| Gouache | `gouache` | Flat chalky pastels |
| Stained Glass | `stained-glass` | Leaded color, lit behind |
| Woodblock | `woodblock` | Indigo wave, cream foam |
| Chalkboard | `chalkboard` | Dusty white on school green |
| Oil Paint | `oil-paint` | Umber ground, thick ochre |
| Pastel Night | `pastel-night` | Soft chalk on violet paper |
| Bauhaus | `bauhaus` | Red, blue, yellow, no fuss |
| Art Deco | `art-deco` | Gold fans on black-green |
| Halftone | `halftone` | Magenta and cyan dots |
| Fresco | `fresco` | Faded plaster pinks |
| Kintsugi | `kintsugi` | Gold seams in smoky clay |

</details>

<details>
<summary><b>Library</b>: serif type and a good lamp (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Old Library | `old-library` | Green lamps and oak shelves |
| Leather Bound | `leather-bound` | Oxblood spine, gilt title |
| Candlelight | `candlelight` | One flame, long shadows |
| Gothic Novel | `gothic-novel` | Violet dusk over black stone |
| Detective Noir | `detective-noir` | Venetian blinds and smoke |
| Ghost Story | `ghost-story` | Pale green shapes in fog |
| Sea Shanty | `sea-shanty` | Tarred rope and faded flag |
| Fairy Tale | `fairy-tale` | Gold thread on forest violet |
| Love Letter | `love-letter` | Rose ink on warm paper |
| Field Notes | `field-notes` | Pencil, kraft cover, moss |
| Dusty Atlas | `dusty-atlas` | Faded seas and pink empires |
| Manuscript | `manuscript` | Red initials, brown ink |
| Typewriter | `typewriter` | Black ribbon, red ribbon |
| Midnight Reader | `midnight-reader` | Blue-black page, cream type |
| Raven | `raven` | Black feather, blue sheen |

</details>

<details>
<summary><b>Textiles</b>: woven, dyed and stitched (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Denim | `denim` | Indigo twill, orange thread |
| Velvet | `velvet` | Crushed burgundy pile |
| Tartan | `tartan` | Hunter green, red and navy |
| Corduroy | `corduroy` | Brown ridges, seventies orange |
| Black Silk | `black-silk` | Sheen and shadow |
| Tweed | `tweed` | Heather, peat and moss |
| Burlap | `burlap` | Coarse tan sacking |
| Flannel | `flannel` | Red check, soft gray |
| Indigo Dye | `indigo-dye` | Vat-dark blue, white resist |
| Lace | `lace` | White thread on dark plum |
| Herringbone | `herringbone` | Gray on gray, tightly set |
| Suede | `suede` | Sand and soft shadow |
| Wool Felt | `wool-felt` | Boiled gray-green |
| Satin | `satin` | Champagne on dark taupe |
| Batik | `batik` | Wax-crackled brown and blue |

</details>

<details>
<summary><b>Seasons</b>: a year of evenings (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| October | `october` | Orange leaves, gray sky |
| Jack-o'-Lantern | `jack-o-lantern` | Carved grin, purple night |
| Winter Solstice | `winter-solstice` | The longest, bluest night |
| Midsummer Night | `midsummer-night` | Green dusk that never ends |
| Cherry Blossom | `cherry-blossom` | Pink petals, dark branches |
| Fallen Leaves | `fallen-leaves` | Rust, gold and wet bark |
| Hearth | `hearth` | Brick, soot and embers |
| Evergreen | `evergreen` | Pine, berry and frost |
| Spring Rain | `spring-rain` | New leaves in soft gray |
| Candy Cane | `candy-cane` | Red and white twist |
| Harvest | `harvest` | Wheat gold and barn red |
| Lantern Festival | `lantern-festival` | Red silk, gold tassels |
| Carnival | `carnival` | Feathers in every color |
| New Year | `new-year` | Silver, midnight and sparks |
| April Fog | `april-fog` | Lilac buds in white mist |

</details>

<details>
<summary><b>Desert and Stone</b>: dry heat, cold rock (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Sandstorm | `sandstorm` | Airborne tan, no horizon |
| Red Canyon | `red-canyon` | Layered rust and shadow |
| Painted Desert | `painted-desert` | Lavender, rose and ochre bands |
| Oasis | `oasis` | One pool in the sand |
| Sagebrush | `sagebrush` | Silver-green scrub |
| Adobe | `adobe` | Sun-baked pink-brown |
| Cactus Flower | `cactus-flower` | Hot magenta on spiny green |
| Dune Shadow | `dune-shadow` | Violet hollows, gold crests |
| Salt Flat | `salt-flat` | Blinding white at night |
| Clay | `clay` | Wet terracotta slip |
| Volcanic Ash | `volcanic-ash` | Soft gray, one red crack |
| Basalt | `basalt` | Six-sided black columns |
| Petrified Wood | `petrified-wood` | Agate rings in brown |
| Mesa | `mesa` | Flat purple shadow at noon |
| Mirage | `mirage` | Blue water that isn't there |

</details>

<details>
<summary><b>Quiet</b>: low contrast glare, gentle color (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Weighted Blanket | `weighted-blanket` | Heavy, soft blue |
| Slow Morning | `slow-morning` | Oat, honey and no hurry |
| Rainy Window | `rainy-window` | Gray-green glass, nowhere to be |
| Reading Nook | `reading-nook` | Lamp, wool and brown paper |
| Low Tide | `low-tide` | Wet sand and pale sky |
| Quiet Hours | `quiet-hours` | Dim plum and dust |
| Soft Focus | `soft-focus` | Blurred rose and gray |
| Warm Milk | `warm-milk` | Cream on brown shadow |
| Hush | `hush` | Near-black with a breath of green |
| Cloud Cover | `cloud-cover` | Even gray, faintly violet |
| Nightstand | `nightstand` | Clock glow and dark wood |
| Lavender Sachet | `lavender-sachet` | Dried purple in linen |
| Driftwood | `driftwood` | Salted gray-brown |
| Moth | `moth` | Dusty wings by a porch light |
| Afterglow | `afterglow` | The minute after sunset |

</details>

<details>
<summary><b>Once Upon</b>: spells, beasts and old keeps (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Dragon Scale | `dragon-scale` | Iridescent green, hot throat |
| Elven Glade | `elven-glade` | Silver leaf, soft green light |
| Witch's Brew | `witchs-brew` | Bubbling green, purple steam |
| Necromancer | `necromancer` | Sick teal over bone |
| Phoenix | `phoenix` | Gold to scarlet, feather by feather |
| Moonlit Keep | `moonlit-keep` | Silver stone, blue banners |
| Frost Giant | `frost-giant` | Blue skin, white breath |
| Goblin Market | `goblin-market` | Lamps, brass and odd fruit |
| Enchanted Rose | `enchanted-rose` | One red bloom under glass |
| Alchemist | `alchemist` | Sulfur, salt and quicksilver |
| Vampire | `vampire` | Velvet black and arterial red |
| Mermaid Cove | `mermaid-cove` | Scales in teal and lilac |
| Wizard Tower | `wizard-tower` | Star charts on midnight blue |
| Crystal Cave | `crystal-cave` | Cold light in pink quartz |
| Shadow Realm | `shadow-realm` | Purple you can hardly see |

</details>

<details>
<summary><b>Wild Things</b>: fur, feather and shell (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| Panther | `panther` | Black coat, green eyes |
| Peacock | `peacock` | Teal, cobalt and bronze |
| Red Fox | `red-fox` | Rust fur, white bib |
| Barn Owl | `barn-owl` | Buff feathers in the rafters |
| Dart Frog | `dart-frog` | Warning blue on black |
| Kingfisher | `kingfisher` | Blue flash, orange breast |
| Flamingo | `flamingo` | Salmon pink on lagoon gray |
| Black Swan | `black-swan` | Ink plumage, red bill |
| Monarch | `monarch` | Orange panes, black veins |
| Jellyfish | `jellyfish` | Pink bells in deep blue |
| Snow Leopard | `snow-leopard` | Smoky rosettes on ice gray |
| Chameleon | `chameleon` | Shifting green to blue |
| Beetle Shell | `beetle-shell` | Green-violet metal sheen |
| Koi Pond | `koi-pond` | Orange and white under lilies |
| Wolf | `wolf` | Gray ruff, amber eyes |

</details>

<details>
<summary><b>One Color</b>: page, text and accent in a single hue (15)</summary>

| Theme | Name to type | Look |
| --- | --- | --- |
| All Red | `all-red` | Red from page to type |
| All Orange | `all-orange` | Orange from page to type |
| All Gold | `all-gold` | Gold from page to type |
| All Lime | `all-lime` | Lime from page to type |
| All Green | `all-green` | Green from page to type |
| All Teal | `all-teal` | Teal from page to type |
| All Cyan | `all-cyan` | Cyan from page to type |
| All Blue | `all-blue` | Blue from page to type |
| All Indigo | `all-indigo` | Indigo from page to type |
| All Violet | `all-violet` | Violet from page to type |
| All Magenta | `all-magenta` | Magenta from page to type |
| All Pink | `all-pink` | Pink from page to type |
| All Brown | `all-brown` | Brown from page to type |
| All Gray | `all-gray` | Gray from page to type |
| All White | `all-white` | White type on plain black |

</details>

## Add a theme

Add an entry to a file in `hooks/collections/`, with surfaces from darkest to lightest and every color as six-digit hex. A theme can also name a `ground` from `hooks/grounds.ts`, a `font` and a `bubble`; `DarkTheme` in `hooks/themes.ts` describes every field. Update the theme count in `tests/themes.test.tsx`, then run `claude plugin test .`, which checks that the text is readable and that the desktop app will paint the theme at every depth.

`hooks/make-colors.js` and `hooks/make-colors.d.ts` are copied from Claude Code's plugin-authoring skill. Leave them as they are.

## Credits

Some of the Classics are adapted from other people's color palettes. This mod is not affiliated with or endorsed by any of them:

Tokyo Night (enkia), Catppuccin, Dracula (Zeno Rocha), Nord (Arctic Ice Studio), Gruvbox (Pavel Pertsev), One Dark (Atom), Rosé Pine, Kanagawa (rebelot), Everforest (sainnhe), Solarized (Ethan Schoonover), Monokai (Wimer Hazenberg), SynthWave '84 (Robb Owen) and Ayu (dempfi).

This is a community mod, not an Anthropic product.

## License

[MIT](LICENSE), except `hooks/make-colors.js` and `hooks/make-colors.d.ts`. Those come with Claude Code and are not covered by this license.
