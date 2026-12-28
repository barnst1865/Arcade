/* The list of games in the Arcade.

   To add a game, copy one { ... } block, change the details, and put the
   pictures in the shots folder. Nothing else needs to change.

   id           short name, no spaces. It becomes the link to the card: /#deadweight
   name         what people see
   tagline      a few words for the game list
   description  two or three sentences for the card
   url          where the game is played (its own website)
   phone        "yes", "partly" or "no"
   phoneNote    one sentence that explains the phone answer
   shots        pictures, best one first. 16:9 shape, about 1120 x 630.
                alt says what is in the picture, for people who can't see it.
*/
const GAMES = [
  {
    id: "extreme-biking",
    name: "Extreme Biking",
    tagline: "Stunts on 13 vehicles",
    description:
      "Race bikes, buggies, snowboards and hoverboards over ramps, rails and loop-the-loops. Pull off tricks in the air and land them close together to build a combo. There are 13 vehicles and 43 courses, from desert canyons to a moon base.",
    url: "https://snufflytiger2017.github.io/ExtremeBiking/",
    phone: "yes",
    phoneNote: "Works on a phone, with buttons on the screen.",
    shots: [
      { src: "shots/extreme-biking-1.jpg", alt: "A dirt bike in mid-air over a desert at sunset" },
      { src: "shots/extreme-biking-2.jpg", alt: "A hoverboard rider grinding a rail in a neon city" },
      { src: "shots/extreme-biking-3.jpg", alt: "A dune buggy jumping over golden sand" },
    ],
  },
  {
    id: "hedgerow-defense",
    name: "Hedgerow Defense",
    tagline: "22 battles of World War II",
    description:
      "Fight through 22 real battles of World War II, from 1937 to 1945, on foot, in tanks and in planes. Play as soldiers from eight Allied nations, each with their own uniforms and weapons.",
    url: "https://snufflytiger2017.github.io/hedgerow-defense/",
    phone: "partly",
    phoneNote: "Has touch controls, but it's a tight fit on a phone. Best on a computer.",
    shots: [
      { src: "shots/hedgerow-defense-1.jpg", alt: "A squad of soldiers crossing a ruined square in Stalingrad" },
      { src: "shots/hedgerow-defense-2.jpg", alt: "A tank driving across the desert at El Alamein" },
      { src: "shots/hedgerow-defense-3.jpg", alt: "A Spitfire flying over the sea in the Battle of Britain" },
    ],
  },
  {
    id: "deadweight",
    name: "Deadweight",
    tagline: "Horror on a cargo ship",
    description:
      "A horror game set on cargo ships at night. A coin flip decides whether you are the monster hunting the crew, or one of the crew trying to last until dawn. It's scary, and there is blood.",
    url: "https://snufflytiger2017.github.io/Deadweight/",
    phone: "no",
    phoneNote: "Doesn't work on a phone. You need a keyboard and mouse.",
    shots: [
      { src: "shots/deadweight-1.jpg", alt: "Two monsters with glowing red eyes on the deck of a ship at night" },
      { src: "shots/deadweight-2.jpg", alt: "A monster caught in a flashlight beam in a narrow corridor" },
      { src: "shots/deadweight-3.jpg", alt: "A monster stepping out from behind a barrel on deck" },
    ],
  },
  {
    id: "wingwright",
    name: "Wingwright",
    tagline: "Build a plane, then fly it",
    description:
      "Design your own plane, check that it will fly, then take it up from the cockpit. You can also fly real aircraft, from a Cessna to a Spitfire to an A380, in missions, dogfights, emergencies and stunt shows.",
    url: "https://wingwright.dckoiks.com/",
    phone: "yes",
    phoneNote: "Works on a phone, with a joystick on the screen. Turn it sideways.",
    shots: [
      { src: "shots/wingwright-1.jpg", alt: "Two stunt planes flying in formation, trailing smoke" },
      { src: "shots/wingwright-2.jpg", alt: "The view from an airliner cockpit over green fields" },
      { src: "shots/wingwright-3.jpg", alt: "The hangar, where you design a plane with sliders" },
      { src: "shots/wingwright-4.jpg", alt: "A Spitfire flying towards a group of enemy planes" },
    ],
  },
];
