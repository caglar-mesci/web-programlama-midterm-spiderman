const heroText = {
  tobey: {
    intro: 'A story about responsibility that takes Peter from the streets of Queens to the rooftops of Manhattan.',
    life: 'Peter lives with Aunt May and Uncle Ben in Queens. On a school science trip, a spider bite gives him new abilities. Deciding how to use them proves harder than learning what they can do.',
    journey: 'Peter tries to grow closer to Mary Jane, stay friends with Harry, and keep up with the demands of New York. An alien symbiote changes his suit and makes his choices more aggressive.',
    spoiler: 'Uncle Ben’s death teaches Peter that doing what he can to help is a personal responsibility.',
  },
  andrew: {
    intro: 'A curious, stubborn Spider-Man who digs into Oscorp’s secrets.',
    life: 'Peter is a high school student interested in science and photography. A clue about his parents takes him to Oscorp and Curt Connors, his father’s former colleague.',
    journey: 'He shares his love of science with Gwen Stacy. As Spider-Man takes up more of his life, he struggles to keep his promises while taking responsibility for the city.',
    spoiler: 'Failing to save Gwen leaves Peter with guilt that shapes how he sees heroism for years.',
  },
  tom: {
    intro: 'A young hero from Queens who finds his own way while looking out for his neighborhood.',
    life: 'Peter lives with Aunt May in Queens and is still in school. Tony Stark’s support opens doors for him. Peter also takes time to help his neighbors with everyday problems.',
    journey: 'His friendship with Ned and MJ helps him balance school and being a hero. Over time he takes greater responsibility for his own decisions.',
    spoiler: 'In No Way Home, Peter agrees to let everyone forget Peter Parker to protect the people he loves.',
  },
  miles: {
    intro: 'A hero from Brooklyn who ventures into the multiverse and decides for himself what the mask means.',
    life: 'Miles tries to balance his family’s expectations with his own interests. A spider bite upends his school life and gives him abilities of his own, including camouflage.',
    journey: 'Peter B. Parker helps him learn the ropes, he grows close to Gwen, and he meets Spider-People from other universes. Each encounter shows him a different way to be a hero.',
    spoiler: 'The Spider Society presents Miles with a decision about the future of his universe that he refuses to let others make for him.',
  },
};

const profiles = {
  'spider-man-2099': [
    'Miguel is a Spider-Man from a future New York and the leader of the Spider Society.',
    'The rules he follows to protect the multiverse clash with Miles’s decision to protect his family.',
  ],
  'spider-gwen': [
    'Gwen Stacy protects her city as Spider-Woman. She plays drums and keeps her identity secret from her father, a police officer.',
    'She meets Miles in another universe, and they bond over how lonely wearing the mask can be.',
  ],
  'spider-man-noir': [
    'This Peter Parker comes from a black-and-white universe and looks straight out of a detective movie.',
    'When their dimensions collide, he joins Miles and the other Spider-People in trying to find a way home.',
  ],
  'peter-b-parker': [
    'Peter B. Parker has worn the mask for years and is going through a difficult time in his personal life.',
    'He teaches Miles to use his webs and trust his instincts. Miles’s determination inspires him in return.',
  ],
  'spider-punk': [
    'Hobie Brown brings punk music and a belief in solidarity to the way he dresses and acts as Spider-Man.',
    'Wary of Miguel’s authority, Hobie supports Miles in making his own choice.',
  ],
  'spider-man-india': [
    'Pavitr is an energetic, confident Spider-Man who lives in bustling Mumbattan.',
    'When Miles and Gwen arrive in his city, he works with them to stop a threat.',
  ],
  'spider-ham': [
    'Peter Porker is a web-slinger from a cartoon universe where the laws of physics can bend.',
    'When the dimensions open up, he joins the other heroes in taking on Kingpin at his facility.',
  ],
  'peni-parker': [
    'Peni pilots the SP//dr suit through a bond with her radioactive spider.',
    'She brings her technical skills, her suit, and a very different kind of heroism to Miles’s team.',
  ],
  'gwen-stacy': [
    'Gwen is passionate about science, works at Oscorp, and goes to school with Peter Parker.',
    'After learning Peter’s identity, she uses her knowledge and initiative to help him in dangerous situations.',
  ],
  'mary-jane-watson': [
    'Mary Jane dreams of becoming an actor and lives next door to Peter in Queens.',
    'Their relationship is shaped by Peter’s secret identity and by their efforts to build lives of their own.',
  ],
  'michelle-mj': [
    'MJ is a perceptive, outspoken student at Midtown.',
    'She and Peter first get to know each other at school. Their trust becomes more important as Peter’s secret life puts him under pressure.',
  ],
  'black-cat': [
    'Felicia Hardy is a skilled thief and a masked adventurer who enjoys taking risks.',
    'She and Peter are drawn to each other even when they end up on opposite sides of a case.',
  ],
  'liz-toomes': [
    'Liz is a standout member of Midtown’s academic decathlon team.',
    'She is one of the people Peter grows close to at school. Her father, Adrian Toomes, has a connection to Peter’s life as Spider-Man.',
  ],
  venom: [
    'Eddie Brock is a photographer who competes with Peter. An alien symbiote bonds with Eddie, and together they become Venom.',
    'Peter was the symbiote’s previous host. Eddie’s resentment and the symbiote’s history with Peter bring them together against Spider-Man.',
  ],
  'green-goblin': [
    'Norman Osborn, the head of Oscorp, is transformed by an experimental performance enhancer.',
    'As the Green Goblin, he forces Peter to make difficult choices by threatening the people Peter loves.',
  ],
  'doctor-octopus': [
    'Otto is a scientist who uses four mechanical arms in his energy research.',
    'When his experiment goes wrong, the arms begin to influence his decisions. Peter must face a scientist he once looked up to.',
  ],
  sandman: [
    'Flint Marko gains the ability to turn into sand after falling into an experimental site.',
    'Desperation over his family and a revelation about the past shape his conflict with Peter.',
  ],
  lizard: [
    'Connors is a geneticist who wants to give humans the regenerative abilities of reptiles.',
    'An experiment based on his research with Peter transforms Connors and puts other people in danger.',
  ],
  electro: [
    'An accident gives Oscorp employee Max Dillon the ability to control electricity.',
    'Max initially admires Spider-Man, but their relationship breaks down after Max is met with fear and anger in public.',
  ],
  vulture: [
    'After losing his salvage contract, Adrian uses alien technology to build an arms trafficking operation.',
    'Peter investigates the smuggling in his neighborhood, which leads him to the Vulture and an unexpected connection to school.',
  ],
  mysterio: [
    'Quentin Beck appears to be an impressive fighter when Peter encounters him on a trip to Europe.',
    'Their growing bond makes Peter question what he can believe and whom he should look up to as a hero.',
  ],
  kingpin: [
    'Wilson Fisk is a businessman with influence in New York’s criminal underworld.',
    'Miles and his team try to stop Fisk when a particle collider he runs for his own ends threatens other universes.',
  ],
  scorpion: [
    'Mac Gargan is a Spider-Man rival who fights in scorpion armor with a venomous mechanical tail.',
    'After escaping the Raft, he renews his rivalry with Peter. The venom from his tail interferes with Peter’s perception of his surroundings.',
  ],
};

const universes = {
  'Raimi Üçlemesi': 'Raimi Trilogy',
  'Marvel Sinematik Evreni': 'Marvel Cinematic Universe',
  'Çizgi Roman': 'Comics',
  'Insomniac evreni': 'Insomniac universe',
};

const aliases = {
  'SP//dr pilotu': 'SP//dr pilot',
  'Eddie Brock ve simbiyot': 'Eddie Brock and the symbiote',
};

export function localizeHero(hero, language) {
  if (language !== 'en') return hero;
  return { ...hero, ...heroText[hero.id], universe: universes[hero.universe] ?? hero.universe };
}

export function localizeCharacter(person, language) {
  if (!person || language !== 'en') return person;
  const story = person.hero ? heroText[person.hero] : null;
  const [bio, history] = story ? [story.life, story.journey] : profiles[person.slug] ?? [person.bio, person.history];
  return { ...person, bio, history, alias: aliases[person.alias] ?? person.alias, universe: universes[person.universe] ?? person.universe };
}
