const tarotDeck = [
  {
    id: 0,
    name: "The Fool",
    keywords: ["New Beginnings", "Spontaneity", "Faith", "Pure Potential"],
    upright: "Innocence, fresh starts, leap of faith, limitlessness, free spirit.",
    reversed: "Recklessness, risk-taking, holding back, lack of direction.",
    description: "A young traveler stands at the edge of a cliff, looking up at the sky with optimism. The Fool represents the beginning of a journey, carrying only a small pack, trusting the universe completely.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-fool" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fff9d6" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-fool)"/>
      <circle cx="50%" cy="30%" r="20" fill="none" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="2 2"/>
      <path d="M 50 10 L 50 50 M 30 30 L 70 30" stroke="#d4af37" stroke-width="0.5" stroke-opacity="0.5"/>
      <path d="M 30 90 L 50 40 L 70 90 Z" fill="none" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="50%" cy="60%" r="5" fill="#d4af37"/>
      <path d="M 50 40 L 35 25" stroke="#d4af37" stroke-width="1"/>
      <path d="M 35 25 Q 30 20 38 18 Q 42 22 35 25 Z" fill="#d4af37"/>
      <path d="M 20 120 C 40 100, 60 140, 80 120" stroke="#4a526d" stroke-width="1" fill="none"/>
      <path d="M 10 130 C 40 115, 60 145, 90 135" stroke="#2c3040" stroke-width="1" fill="none"/>
    </svg>`
  },
  {
    id: 1,
    name: "The Magician",
    keywords: ["Manifestation", "Willpower", "Resourcefulness", "Skill"],
    upright: "Harnessing creative energy, focus, turning visions into reality, mastery.",
    reversed: "Illusion, manipulation, wasted talent, latent power.",
    description: "Standing before an altar with the four suits of the tarot, the Magician raises a double-terminated wand to the heavens. Above him floats the infinity symbol, representing infinite possibilities and alignment.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-magician" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ba9bf0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-magician)"/>
      <path d="M 35 45 Q 42.5 37.5 50 45 Q 57.5 52.5 65 45 Q 72.5 37.5 65 30 Q 57.5 22.5 50 30 Q 42.5 37.5 35 45 Z" fill="none" stroke="#d4af37" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M 65 45 Q 57.5 52.5 50 45 Q 42.5 37.5 35 45 Q 27.5 52.5 35 60 Q 42.5 67.5 50 60 Q 57.5 52.5 65 45 Z" fill="none" stroke="#d4af37" stroke-width="1.2" stroke-linecap="round"/>
      <line x1="50" y1="65" x2="50" y2="105" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="50" cy="65" r="2" fill="#d4af37"/>
      <circle cx="50" cy="105" r="2" fill="#d4af37"/>
      <rect x="25" y="115" width="50" height="15" fill="none" stroke="#d4af37" stroke-width="0.75" rx="2"/>
      <circle cx="35" cy="122.5" r="3" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 47 125 L 53 120" stroke="#d4af37" stroke-width="0.75"/>
      <polygon points="65,120 62,125 68,125" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 2,
    name: "The High Priestess",
    keywords: ["Intuition", "Sacred Knowledge", "Divine Feminine", "Subconscious"],
    upright: "Trusting your gut, inner wisdom, spiritual secrets, patience, dreams.",
    reversed: "Ignoring intuition, superficiality, secrets revealed, cognitive dissonance.",
    description: "Seated between two pillars—one black (B, Boaz) and one white (J, Jachin)—the High Priestess wears a crown of the triple moon. She holds a scroll of spiritual law, guarding the threshold of the subconscious.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-priestess" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8bb7f0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-priestess)"/>
      <rect x="20" y="30" width="10" height="90" fill="#0c0d14" stroke="#d4af37" stroke-width="0.75"/>
      <rect x="70" y="30" width="10" height="90" fill="#fcfaf2" stroke="#d4af37" stroke-width="0.75"/>
      <text x="25" y="80" fill="#d4af37" font-family="'Cinzel', serif" font-size="8" text-anchor="middle">B</text>
      <text x="75" y="80" fill="#0d0e15" font-family="'Cinzel', serif" font-size="8" text-anchor="middle">J</text>
      <circle cx="50" cy="55" r="12" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 38 55 A 12 12 0 0 1 50 43 A 12 12 0 0 0 50 67 A 12 12 0 0 1 38 55 Z" fill="#d4af37"/>
      <path d="M 62 55 A 12 12 0 0 0 50 43 A 12 12 0 0 1 50 67 A 12 12 0 0 0 62 55 Z" fill="#d4af37"/>
      <path d="M 38 100 Q 50 95 62 100 Q 62 110 50 112 Q 38 110 38 100 Z" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 3,
    name: "The Empress",
    keywords: ["Abundance", "Nurturing", "Nature", "Creativity"],
    upright: "Fertility, connection with nature, maternal instincts, luxury, growth.",
    reversed: "Creative block, dependence, smothering energy, lack of self-care.",
    description: "Reclining on soft cushions in a lush forest field, the Empress wears a crown of twelve stars. She represents the divine mother, growth, and the rich abundance of the physical world.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-empress" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f9d48b" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-empress)"/>
      <circle cx="50%" cy="40%" r="18" fill="none" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="1 3"/>
      <circle cx="50%" cy="40%" r="14" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 40 45 L 60 45 L 57 60 L 43 60 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 50 60 L 50 75 M 43 68 L 57 68" stroke="#d4af37" stroke-width="1"/>
      <path d="M 25 110 Q 50 90 75 110 Q 75 130 50 135 Q 25 130 25 110 Z" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="50" cy="112.5" r="6" fill="none" stroke="#d4af37" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 4,
    name: "The Emperor",
    keywords: ["Authority", "Structure", "Control", "Solid Foundation"],
    upright: "Leadership, logic, discipline, protective father figure, stability.",
    reversed: "Tyranny, rigidity, loss of control, ineffectiveness, rebellion.",
    description: "Seated on a grand stone throne adorned with ram heads, the Emperor holds an orb and a scepter. He represents the masculine principle, structure, law, and stable authority.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-emperor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f08b8b" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-emperor)"/>
      <path d="M 25 35 L 75 35 L 70 120 L 30 120 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 25 50 Q 20 45 25 40 M 75 50 Q 80 45 75 40" stroke="#d4af37" stroke-width="1" fill="none"/>
      <line x1="50" y1="50" x2="50" y2="100" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="50" cy="70" r="10" fill="none" stroke="#d4af37" stroke-width="1"/>
      <circle cx="80" cy="70" r="3" fill="#d4af37"/>
    </svg>`
  },
  {
    id: 5,
    name: "The Hierophant",
    keywords: ["Tradition", "Spiritual Wisdom", "Conformity", "Institutions"],
    upright: "Mentorship, spiritual beliefs, education, seeking council, custom.",
    reversed: "Unconventionality, rebellion, restriction, challenging status quo.",
    description: "The Hierophant sits on a throne between two pillars of a temple, raising his hand in blessing. Two priests kneel before him, representing the passage of sacred knowledge and structure.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-hierophant" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e0bb95" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-hierophant)"/>
      <line x1="50" y1="35" x2="50" y2="95" stroke="#d4af37" stroke-width="1.5"/>
      <line x1="35" y1="50" x2="65" y2="50" stroke="#d4af37" stroke-width="1.5"/>
      <line x1="38" y1="62" x2="62" y2="62" stroke="#d4af37" stroke-width="1.5"/>
      <line x1="42" y1="74" x2="58" y2="74" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="42" cy="115" r="5" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="58" cy="115" r="5" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 42 110 L 48 105 L 52 105 L 58 110" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 6,
    name: "The Lovers",
    keywords: ["Love", "Harmony", "Relationships", "Choices"],
    upright: "Alignment of values, partnerships, mutual attraction, path selection.",
    reversed: "Disharmony, misalignment, bad choices, internal conflict.",
    description: "An angel with fiery wings stands above a man and a woman in a lush garden. The Lovers represents deep emotional connections, spiritual harmony, and critical life choices.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-lovers" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stop-color="#f9b3dd" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-lovers)"/>
      <path d="M 50 30 Q 30 10 20 35 Q 20 60 50 85 Q 80 60 80 35 Q 70 10 50 30 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 50 50 C 40 40 40 60 50 65 C 60 60 60 40 50 50 Z" fill="#d4af37"/>
      <path d="M 15 45 C 5 55 10 75 25 70" fill="none" stroke="#d4af37" stroke-width="0.5"/>
      <path d="M 85 45 C 95 55 90 75 75 70" fill="none" stroke="#d4af37" stroke-width="0.5"/>
      <circle cx="50" cy="115" r="8" fill="none" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="2 1"/>
    </svg>`
  },
  {
    id: 7,
    name: "The Chariot",
    keywords: ["Control", "Willpower", "Victory", "Determination"],
    upright: "Direction, overcoming obstacles, focus, self-discipline, ambition.",
    reversed: "Lack of control, directionless, aggression, road blocks.",
    description: "A brave warrior stands in a canopy-topped chariot, pulled by two opposing sphinxes. The Chariot represents driving forward with sheer will, mastering dual forces to achieve victory.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-chariot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#95e0e0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-chariot)"/>
      <rect x="25" y="60" width="50" height="40" fill="none" stroke="#d4af37" stroke-width="1"/>
      <circle cx="35" cy="110" r="10" fill="none" stroke="#d4af37" stroke-width="1"/>
      <circle cx="65" cy="110" r="10" fill="none" stroke="#d4af37" stroke-width="1"/>
      <polygon points="50,30 35,50 65,50" fill="none" stroke="#d4af37" stroke-width="1"/>
      <line x1="50" y1="50" x2="50" y2="60" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 8,
    name: "Strength",
    keywords: ["Courage", "Inner Strength", "Compassion", "Influence"],
    upright: "Fortitude, patience, taming the wild, quiet power, resilience.",
    reversed: "Self-doubt, raw emotion, weakness, inadequacy.",
    description: "A woman crowned with flowers gently holds closed the jaws of a powerful lion. Above her head rests the infinity sign, representing the calm mastery of base instincts through spirit.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-strength" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f5c782" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-strength)"/>
      <path d="M 35 40 Q 42.5 32.5 50 40 Q 57.5 47.5 65 40 Q 72.5 32.5 65 25 Q 57.5 17.5 50 25 Q 42.5 32.5 35 40 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 65 40 Q 57.5 47.5 50 40 Q 42.5 32.5 35 40 Q 27.5 47.5 35 55 Q 42.5 62.5 50 55 Q 57.5 47.5 65 40 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 30 110 Q 50 70 70 110" stroke="#d4af37" stroke-width="1.5" fill="none"/>
      <path d="M 25 115 C 35 95 65 95 75 115" stroke="#d4af37" stroke-width="0.75" fill="none"/>
    </svg>`
  },
  {
    id: 9,
    name: "The Hermit",
    keywords: ["Soul-Searching", "Inner Guidance", "Solitude", "Mentorship"],
    upright: "Self-reflection, introspection, seeking truth, withdrawal, wisdom.",
    reversed: "Loneliness, paranoia, isolation, withdrawal from society.",
    description: "A lone figure stands on a snowy mountain summit in the dark, raising a simple lantern containing a six-pointed star to guide seekers. The Hermit represents inner wisdom and quiet reflection.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-hermit" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#cee6ff" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-hermit)"/>
      <polygon points="50,25 53,35 63,35 55,42 58,52 50,45 42,52 45,42 37,35 47,35" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 50 55 L 50 95" stroke="#d4af37" stroke-width="1"/>
      <rect x="44" y="55" width="12" height="18" fill="none" stroke="#d4af37" stroke-width="1" rx="1"/>
      <path d="M 30 140 L 45 100 L 50 115 L 55 100 L 70 140" fill="none" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    keywords: ["Change", "Cycles", "Fate", "Good Luck"],
    upright: "A turning point, destiny, luck, karma, major transition.",
    reversed: "Bad luck, resisting change, breaking cycles, chaos.",
    description: "A large wheel covered in mystic symbols floats amidst clouds, surrounded by winged creatures. The Wheel of Fortune reminds us that life is in constant motion, and both good and bad times pass.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-wheel" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fca3b9" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-wheel)"/>
      <circle cx="50" cy="75" r="28" fill="none" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="50" cy="75" r="18" fill="none" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="3 1"/>
      <circle cx="50" cy="75" r="4" fill="#d4af37"/>
      <line x1="50" y1="47" x2="50" y2="103" stroke="#d4af37" stroke-width="0.75"/>
      <line x1="22" y1="75" x2="78" y2="75" stroke="#d4af37" stroke-width="0.75"/>
      <line x1="30.2" y1="55.2" x2="69.8" y2="94.8" stroke="#d4af37" stroke-width="0.75"/>
      <line x1="30.2" y1="94.8" x2="69.8" y2="55.2" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 11,
    name: "Justice",
    keywords: ["Justice", "Truth", "Cause & Effect", "Law"],
    upright: "Fairness, integrity, accountability, legal decisions, clarity.",
    reversed: "Dishonesty, unaccountability, unfairness, bias.",
    description: "Justice sits before a purple veil, raising a double-edged sword in one hand and balancing scales in the other. She represents karmic balance, truth, and objective assessment.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-justice" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e9a8f5" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-justice)"/>
      <line x1="50" y1="35" x2="50" y2="105" stroke="#d4af37" stroke-width="1.5"/>
      <line x1="25" y1="55" x2="75" y2="55" stroke="#d4af37" stroke-width="1.5"/>
      <line x1="25" y1="55" x2="25" y2="80" stroke="#d4af37" stroke-width="0.5"/>
      <line x1="75" y1="55" x2="75" y2="80" stroke="#d4af37" stroke-width="0.5"/>
      <path d="M 18 80 L 32 80 L 25 90 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 68 80 L 82 80 L 75 90 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 12,
    name: "The Hanged Man",
    keywords: ["Surrender", "New Perspective", "Letting Go", "Sacrifice"],
    upright: "Pause, letting go of control, breaking old patterns, patience.",
    reversed: "Stagnation, indecision, delays, wasted effort, martyrdom.",
    description: "Suspended upside down from a wooden T-cross, the Hanged Man hangs by one foot, with a bright golden halo glowing around his head. He symbolizes looking at the world with fresh eyes.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-hanged" cx="50%" cy="110%" r="50%">
          <stop offset="0%" stop-color="#fff0aa" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-hanged)"/>
      <path d="M 20 20 L 80 20 M 50 20 L 50 110" stroke="#d4af37" stroke-width="2"/>
      <line x1="50" y1="20" x2="50" y2="50" stroke="#d4af37" stroke-width="1"/>
      <circle cx="50" cy="110" r="12" fill="none" stroke="#d4af37" stroke-width="0.5" stroke-dasharray="2 2"/>
      <circle cx="50" cy="110" r="5" fill="#d4af37"/>
      <path d="M 50 50 L 35 70 L 50 90 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 13,
    name: "Death",
    keywords: ["Endings", "Transformation", "Transition", "Letting Go"],
    upright: "New cycles, closure, major changes, rebirth, clearing paths.",
    reversed: "Resistance to change, decay, stagnation, fear of endings.",
    description: "A dark knight clad in armor rides a pale horse, carrying a black flag decorated with a white rose. Death is not a physical end, but a deep spiritual transition making way for rebirth.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-death" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#606060" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-death)"/>
      <circle cx="50" cy="45" r="15" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 38 45 A 12 12 0 0 0 62 45 Z" fill="none" stroke="#d4af37" stroke-width="1"/>
      <rect x="46" y="47" width="8" height="15" fill="none" stroke="#d4af37" stroke-width="1" rx="1"/>
      <line x1="42" y1="52" x2="58" y2="52" stroke="#d4af37" stroke-width="0.75"/>
      <line x1="50" y1="62" x2="50" y2="120" stroke="#d4af37" stroke-width="1.5"/>
      <path d="M 50 70 Q 20 60 15 90 Q 35 85 50 78" fill="none" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 14,
    name: "Temperance",
    keywords: ["Balance", "Moderation", "Patience", "Alchemy"],
    upright: "Harmony, reconciliation, healing, moderation, finding middle ground.",
    reversed: "Imbalance, excess, misalignment, lack of long-term vision.",
    description: "A winged angel stands with one foot on the shore and one in the water, flowing liquid back and forth between two cups. Temperance represents inner peace, healing, and chemical balance.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-temperance" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#aff7d3" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-temperance)"/>
      <path d="M 25 35 Q 50 15 75 35 Q 85 75 50 115 Q 15 75 25 35 Z" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="35" cy="65" r="5" fill="none" stroke="#d4af37" stroke-width="1"/>
      <circle cx="65" cy="85" r="5" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 37 63 C 45 58, 55 92, 63 87" stroke="#d4af37" stroke-width="1.5" stroke-dasharray="1 1" fill="none"/>
    </svg>`
  },
  {
    id: 15,
    name: "The Devil",
    keywords: ["Shadow Self", "Attachment", "Addiction", "Illusion"],
    upright: "Materialism, codependency, healthy boundary deficits, self-limiting beliefs.",
    reversed: "Release, reclaiming control, independence, shadow work.",
    description: "A horned deity perched on a stone block rules over two chained figures. The Devil warningly represents when material attachments and illusory dependencies enslave the human spirit.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-devil" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff7f7f" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-devil)"/>
      <polygon points="50,30 35,65 65,65" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 35 45 Q 25 30 30 20 Q 40 25 42 35" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 65 45 Q 75 30 70 20 Q 60 25 58 35" fill="none" stroke="#d4af37" stroke-width="1"/>
      <circle cx="50" cy="95" r="10" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 35 115 L 42 103 M 65 115 L 58 103" stroke="#d4af37" stroke-width="1"/>
    </svg>`
  },
  {
    id: 16,
    name: "The Tower",
    keywords: ["Sudden Upheaval", "Revelation", "Broken Pride", "Chaos"],
    upright: "Deconstruction, sudden change, breakthrough, release of illusion.",
    reversed: "Avoiding disaster, fear of change, delaying the inevitable.",
    description: "A lightning bolt strikes a tall stone tower built on a mountaintop, blowing off its golden crown. The Tower signals the collapse of false structures and sudden, liberating changes.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-tower" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff8800" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-tower)"/>
      <path d="M 40 120 L 45 40 L 55 40 L 60 120 Z" fill="none" stroke="#d4af37" stroke-width="1.2"/>
      <path d="M 20 15 L 45 35 L 50 20 L 75 40" stroke="#ffeb3b" stroke-width="1.5" fill="none"/>
      <line x1="45" y1="40" x2="55" y2="40" stroke="#0d0e15" stroke-width="2"/>
      <circle cx="35" cy="70" r="2" fill="#d4af37"/>
      <circle cx="65" cy="85" r="2" fill="#d4af37"/>
    </svg>`
  },
  {
    id: 17,
    name: "The Star",
    keywords: ["Hope", "Faith", "Renewal", "Healing"],
    upright: "Serenity, inspiration, spiritual guidance, trust in the universe.",
    reversed: "Despair, lack of faith, creative block, discouragement.",
    description: "A naked maiden pours water into both the pool and the soil under a sky dominated by a massive, shining star. The Star represents hope, renewal, and divine light guiding your way.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-star" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#b6f7ff" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-star)"/>
      <polygon points="50,15 54,30 68,30 57,38 61,53 50,44 39,53 43,38 32,30 46,30" fill="none" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="25" cy="30" r="2" fill="#d4af37"/>
      <circle cx="75" cy="35" r="2" fill="#d4af37"/>
      <circle cx="30" cy="75" r="3" fill="#d4af37"/>
      <circle cx="70" cy="70" r="1.5" fill="#d4af37"/>
      <path d="M 30 110 Q 50 100 70 110 Q 50 125 30 110" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 30 110 C 20 120, 20 130, 25 140" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 70 110 C 80 120, 80 130, 75 140" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 18,
    name: "The Moon",
    keywords: ["Illusion", "Fear", "Anxiety", "Intuition"],
    upright: "Unconscious fears, wild dreams, mystery, illusion, navigating darkness.",
    reversed: "Releasing fears, truth revealed, secrets uncovered, clarity.",
    description: "A bright crescent moon containing a profile face looks down upon a landscape with a pool, two towers, a howling dog and wolf, and a crayfish crawling out of the deep waters.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#bba9f0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-moon)"/>
      <circle cx="50" cy="45" r="18" fill="none" stroke="#d4af37" stroke-width="1"/>
      <path d="M 50 27 A 18 18 0 0 1 50 63 A 14 14 0 0 0 50 27 Z" fill="#d4af37"/>
      <rect x="15" y="80" width="10" height="40" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <rect x="75" y="80" width="10" height="40" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 30 135 C 40 120, 60 120, 70 135 Z" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 19,
    name: "The Sun",
    keywords: ["Success", "Vitality", "Joy", "Truth"],
    upright: "Abundance, radiant confidence, clarity, warmth, celebration.",
    reversed: "Temporary depression, burnout, lack of enthusiasm, unrealistic expectations.",
    description: "A bright, smiling sun shines down on a child riding a white horse in front of a wall of tall sunflowers. The Sun represents joy, absolute success, and the light of truth.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-sun" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#ffe17d" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-sun)"/>
      <circle cx="50" cy="55" r="16" fill="none" stroke="#d4af37" stroke-width="1.5"/>
      <path d="M 50 18 L 50 34 M 50 76 L 50 92 M 13 55 L 29 55 M 71 55 L 87 55" stroke="#d4af37" stroke-width="1"/>
      <path d="M 24 29 L 35 40 M 65 70 L 76 81 M 24 81 L 35 70 M 65 40 L 76 29" stroke="#d4af37" stroke-width="1"/>
      <circle cx="50" cy="55" r="2" fill="#d4af37"/>
      <path d="M 20 130 Q 50 105 80 130 Z" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  },
  {
    id: 20,
    name: "Judgement",
    keywords: ["Reckoning", "Awakening", "Purpose", "Reflection"],
    upright: "A calling, decision making, absolution, inner voice, transition.",
    reversed: "Self-doubt, refusal of calling, holding back, ignoring signals.",
    description: "An archangel sounds a golden trumpet from the heavens, and figures rise from open tombs below. Judgement represents a spiritual awakening, review, and taking a new life direction.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-judgement" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="#d4af37" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-judgement)"/>
      <path d="M 50 15 L 50 65 M 40 45 L 60 45" stroke="#d4af37" stroke-width="1.5"/>
      <polygon points="50,65 40,80 60,80" fill="none" stroke="#d4af37" stroke-width="1"/>
      <rect x="25" y="115" width="14" height="20" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <rect x="61" y="115" width="14" height="20" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <path d="M 32 115 Q 32 95 32 105" stroke="#d4af37" stroke-width="1" fill="none"/>
      <path d="M 68 115 Q 68 95 68 105" stroke="#d4af37" stroke-width="1" fill="none"/>
    </svg>`
  },
  {
    id: 21,
    name: "The World",
    keywords: ["Completion", "Integration", "Travel", "Wholeness"],
    upright: "Closure, achievement, satisfaction, harmony, successful journeys.",
    reversed: "Lack of closure, incomplete tasks, short-cuts, delays.",
    description: "A dancer floats inside a large laurel wreath, carrying two wands, surrounded by four winged figures in the corners. The World signifies ultimate completion, harmony, and cosmic alignment.",
    icon: `<svg viewBox="0 0 100 150" class="card-art">
      <defs>
        <radialGradient id="grad-world" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ba9bf0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0d0e15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-world)"/>
      <ellipse cx="50" cy="75" rx="22" ry="36" fill="none" stroke="#d4af37" stroke-width="1.2"/>
      <ellipse cx="50" cy="75" rx="18" ry="32" fill="none" stroke="#d4af37" stroke-width="0.5" stroke-dasharray="2 2"/>
      <line x1="45" y1="65" x2="45" y2="85" stroke="#d4af37" stroke-width="1"/>
      <line x1="55" y1="65" x2="55" y2="85" stroke="#d4af37" stroke-width="1"/>
      <circle cx="15" cy="20" r="3" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="85" cy="20" r="3" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="15" cy="130" r="3" fill="none" stroke="#d4af37" stroke-width="0.75"/>
      <circle cx="85" cy="130" r="3" fill="none" stroke="#d4af37" stroke-width="0.75"/>
    </svg>`
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = tarotDeck;
}
