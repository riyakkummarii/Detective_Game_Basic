const baseCases = [
  {
    title: "The Midnight Glass",
    difficulty: "Easy",
    description: "At 11:40 PM, the museum’s alarm recorded a broken display case, but the diamond inside remained untouched. A wet footprint, a dropped theater program, and a trail of muddy water lead toward the staff exit.",
    suspects: ["Leo Grant — night guard", "Maya Rao — restorer", "Nina Bell — guide"],
    clues: [
      { name: "Broken display", detail: "The case was unlocked from inside. The alarm was triggered by a deliberately placed loose pane." },
      { name: "Wet footprint", detail: "The footprint is larger than Nina’s and matches Leo’s worn patrol boots." },
      { name: "Theater program", detail: "It is for Maya’s favorite play, but Maya says she has never visited the theater." },
      { name: "Exit camera", detail: "The staff exit opens twice: Nina leaves at 11:30, then Leo returns alone at 11:45." }
    ],
    culprit: "Leo Grant — night guard",
    reason: "Leo knew the alarm layout and staged the broken case. Maya’s program was planted to create a false lead.",
    insight: "Look for access, opportunity, and a clue that explains why the diamond was not taken."
  },
  {
    title: "The Empty Morning Train",
    difficulty: "Easy",
    description: "A commuter is found unconscious aboard the last train, while her briefcase is missing. The carriage was supposedly unoccupied before the train departed.",
    suspects: ["Tomas Reed — conductor", "Eli Warren — cleaner", "Iris Chen — passenger"],
    clues: [
      { name: "Cleaning log", detail: "Eli signed off at 10:20 PM, but the carriage cleaner spent six minutes in the wrong carriage." },
      { name: "Ticket scanner", detail: "Iris entered at the first stop and remained in the next carriage, as her phone records confirm." },
      { name: "Conductor’s notice", detail: "Tomas knew the victim would travel alone because he moved her reserved carriage marker." },
      { name: "Briefcase residue", detail: "A small brass fragment on the victim’s sleeve matches the spare brass key carried by Tomas." }
    ],
    culprit: "Tomas Reed — conductor",
    reason: "Tomas isolated the victim in a quiet carriage and used his route knowledge to take the briefcase.",
    insight: "Question who had both route access and advance knowledge of the victim’s seat."
  },
  {
    title: "The Greenhouse Alibi",
    difficulty: "Medium",
    description: "A rare orchid valued at two million dollars disappears during a benefit gala. The greenhouse doors were still locked, and the security system logged only the owner entering.",
    suspects: ["Dr. Soren Vale — botanist", "Priya Nair — security consultant", "Emil Cross — donor"],
    clues: [
      { name: "Greenhouse vents", detail: "The vent cover was removed from inside and replaced with a nearly identical spare." },
      { name: "Ice bucket", detail: "Melted ice in Emil’s suite is consistent with a stolen orchid being cooled, but Emil has no greenhouse key." },
      { name: "Security report", detail: "Priya disabled the camera for four minutes, claiming a software fault, but no fault was recorded." },
      { name: "Botanical sap", detail: "A sap trace on the vent matches a species sold only by Dr. Vale’s laboratory." }
    ],
    culprit: "Dr. Soren Vale — botanist",
    reason: "Vale used the vent to enter before the gala, hid the orchid in ice, and asked Priya to conceal the camera gap.",
    insight: "Separate the person who disabled security from the person who handled the evidence."
  },
  {
    title: "A Letter in the Attic",
    difficulty: "Medium",
    description: "A sealed letter containing proof of a hidden inheritance disappears from a locked attic. Dust patterns suggest it was removed without disturbing the room.",
    suspects: ["Jon Bell — estate lawyer", "Clara Bell — niece", "Harold Pike — caretaker"],
    clues: [
      { name: "Dust pattern", detail: "The file was slid out, not lifted. The underside of the desk has horizontal dust marks." },
      { name: "Lawyer’s calendar", detail: "Jon visited the estate twice: once publicly and once under a property-assessment alias." },
      { name: "Caretaker’s ladder", detail: "Harold’s ladder was recently used, but its dust is old attic dust rather than fresh from the letter box." },
      { name: "Clara’s glove", detail: "A thin layer of archival adhesive is on the glove, the same adhesive used to reseal Jon’s copied envelope." }
    ],
    culprit: "Jon Bell — estate lawyer",
    reason: "Jon replaced the original letter with a copy, then sold its contents while appearing to manage the estate impartially.",
    insight: "The replacement object is more important than the missing object."
  },
  {
    title: "The Poisoned Garden Party",
    difficulty: "Hard",
    description: "At a country estate, a host collapses after drinking from a personal silver cup. Laboratory analysis finds poison that was most likely applied hours before the party.",
    suspects: ["Ana Moore — chef", "Victor Lane — gardener", "Dr. Felix Ward — physician"],
    clues: [
      { name: "Silver cup", detail: "The poison was inside the cup’s decorative engraving, protected from food and drink." },
      { name: "Kitchen schedule", detail: "Ana handled the cups but left Victor to arrange them in the morning, contrary to normal routine." },
      { name: "Gardening gloves", detail: "Victor’s gloves contain no poison. Their labels show they were used after a recent wash." },
      { name: "Medical appointment", detail: "Felix visited the estate the previous evening and knew which cup belonged to the host." }
    ],
    culprit: "Dr. Felix Ward — physician",
    reason: "Felix had access under the pretext of an evening visit and knew the host’s exact cup. The poison was applied before the party.",
    insight: "The delay before symptoms means focus on who touched the cup before service, not who served the drink."
  },
  {
    title: "The Ledger at 3 AM",
    difficulty: "Hard",
    description: "A company’s secret acquisition ledger is altered remotely from an executive’s office at 3:00 AM. Four people can explain the transaction, but only one copied the changes to a private account.",
    suspects: ["Omar Diaz — systems engineer", "Lena Park — CFO", "Marcus Vale — auditor"],
    clues: [
      { name: "VPN record", detail: "The remote session came from the executive office network, which Marcus was auditing without a VPN." },
      { name: "Keyboard heat", detail: "Heat marks indicate the office keyboard was used, despite Lena claiming it was her own laptop." },
      { name: "Printer queue", detail: "A draft copy was printed and retrieved before 3:10 AM. No staff name appears in the audit trail." },
      { name: "Email metadata", detail: "The private account received the ledger after Marcus left, but the message was encrypted with Omar’s spare key." }
    ],
    culprit: "Omar Diaz — systems engineer",
    reason: "Omar supplied Marcus with network access, then used his spare encryption key to move the altered ledger to the private account.",
    insight: "Every clue may point to a stage of the crime. Find the person connecting the final transfer to the original intrusion."
  },
  {
    title: "The Silent Recording",
    difficulty: "Medium",
    description: "A journalist’s interview recorder goes silent for exactly ninety seconds. The missing interval contains a confession, and the recorder was never out of the journalist’s sight.",
    suspects: ["Amelia Ford — producer", "Ben Okafor — guest", "Caleb Ross — sound technician"],
    clues: [
      { name: "Cable inspection", detail: "The recorder used a modified cable, briefly creating a gap in its local buffer." },
      { name: "Producer’s bag", detail: "Amelia had no compatible cable and never approached the table during the interview." },
      { name: "Guest’s watch", detail: "Ben’s watch sends a ninety-second system alert matching the silence, but it cannot record audio." },
      { name: "Control room log", detail: "Caleb remotely muted the recorder through a technician console before restoring the feed." }
    ],
    culprit: "Caleb Ross — sound technician",
    reason: "Caleb remotely muted the recording for ninety seconds, but left a control-room log that proves the intervention.",
    insight: "The missing recording is a technical manipulation, not a stolen device."
  },
  {
    title: "The Final Act",
    difficulty: "Hard",
    description: "During a stage production, the lead actor is injured by a falling spotlight just before the climax. It was meant to remain locked in place until the curtain call.",
    suspects: ["Sofia Hart — director", "Noah Blake — electrician", "Elise Grant — understudy"],
    clues: [
      { name: "Rigging pin", detail: "The pin was replaced with a thinner one designed to fail after thirty minutes." },
      { name: "Director’s cue sheet", detail: "Sofia moved the spotlight cue forward, but the rigging had already been altered." },
      { name: "Electrical log", detail: "Noah tested the wrong spotlight at 6 PM, but records show he handled the correct rigging bay earlier." },
      { name: "Understudy’s mirror", detail: "Elise wanted the lead role, but her fingerprints are absent from every part of the rigging." }
    ],
    culprit: "Noah Blake — electrician",
    reason: "Noah replaced the pin before the performance and concealed the act in his normal rigging work.",
    insight: "An obvious motive is not enough; physical handling of the rigging is decisive."
  },
  {
    title: "The Painted Alibi",
    difficulty: "Medium",
    description: "A gallery owner is accused of stealing a canvas only hours after it was sold. The alleged thief has an alibi supported by a photograph posted online.",
    suspects: ["Ravi Sen — appraiser", "Mae Ortiz — photographer", "Theo Lane — buyer"],
    clues: [
      { name: "Photograph metadata", detail: "The photo was taken when Mae says it was, but the displayed clock is a composite from an earlier image." },
      { name: "Canvas backing", detail: "A copy was left on the wall. It contains Ravi’s catalog number beneath the fresh varnish." },
      { name: "Buyer’s receipt", detail: "Theo paid for the original, but never received a private viewing or handling permission." },
      { name: "Gallery ledgers", detail: "Mae entered the gallery twice; the second entry was deleted by Ravi’s restored audit account." }
    ],
    culprit: "Ravi Sen — appraiser",
    reason: "Ravi created a digital substitute, falsified the sale record, and used Mae’s real visit to build a misleading alibi.",
    insight: "Check the image and the identity of the transaction, not only whether a person was present."
  },
  {
    title: "The Winter Lighthouse",
    difficulty: "Hard",
    description: "A lighthouse keeper vanishes during a storm. The only usable footprints stop at a locked supply door, and the rescue boat was intentionally delayed.",
    suspects: ["Inez Cole — rescue pilot", "Hugo Vale — lighthouse engineer", "Samir Knox — radio operator"],
    clues: [
      { name: "Supply door", detail: "It was locked from the inside. A replacement key was found in Hugo’s tool pouch." },
      { name: "Radio log", detail: "Samir repeated a false storm warning, but the log proves he was in the coastal office." },
      { name: "Footprint analysis", detail: "The trail was made by the keeper’s boots. They contain a trail-marker chip placed by Inez." },
      { name: "Boat manifest", detail: "Inez logged a rescue from the lighthouse, although no person entered or left the harbor." }
    ],
    culprit: "Inez Cole — rescue pilot",
    reason: "Inez staged an invented rescue, used the keeper’s own boots to create a false trail, and delayed real aid.",
    insight: "The footprint is evidence, but the culprit needed access to stage every piece of the disappearance."
  },
  {
    title: "The Phantom Delivery",
    difficulty: "Medium",
    description: "A priceless watch is replaced by an identical fake before delivery. The package was scanned at every stage except the final secure handoff.",
    suspects: ["Pavel King — courier", "Diana Moss — jeweler", "Yara Holt — receiver"],
    clues: [
      { name: "Packaging seal", detail: "The outer seal is genuine, while the inner box was opened with Diana’s custom jeweler’s blade." },
      { name: "Courier route", detail: "Pavel stopped for twelve minutes at the jeweler before final delivery." },
      { name: "Receiver log", detail: "Yara opened the final box alone, found the fake, and immediately photographed the serial number." },
      { name: "Watch weight", detail: "The fake was heavier, but it carried the correct serial number engraved at Diana’s workshop." }
    ],
    culprit: "Diana Moss — jeweler",
    reason: "Diana opened the watch at the workshop, made the substitution, resealed it, and used Pavel’s legitimate route to avoid suspicion.",
    insight: "Find the last person with the watch and the tools needed to make the replacement exact."
  },
  {
    title: "The Double Blackout",
    difficulty: "Hard",
    description: "The city archive loses a bank contract for six minutes during a building-wide blackout. The backup server remains untouched, but the original contract folder was altered.",
    suspects: ["Nora Kim — archivist", "Damon Price — electrician", "Leah Ford — attorney"],
    clues: [
      { name: "Power log", detail: "Damon shut down the west circuit, yet the archive server had its own independent supply." },
      { name: "Archive door", detail: "Nora’s badge opened the folder room, but her shift ended fifteen minutes before the blackout." },
      { name: "Contract scan", detail: "Leah compared the contract remotely, but her session ended before the alteration timestamp." },
      { name: "Cable test", detail: "A secondary cable hidden above the server links to a portable drive, with Nora’s former keycard logged nearby." }
    ],
    culprit: "Nora Kim — archivist",
    reason: "Nora used an old keycard and hidden cable to alter the contract while Damon's blackout appeared to explain the interruption.",
    insight: "The blackout is a distraction. Match the document access window to a surviving physical credential."
  }
];

const extraCases = [
  { title:"The Museum Map", difficulty:"Easy", description:"A priceless medieval map vanishes from a glass case during a quiet Sunday tour. The security seal is intact, while the guard who first reported it has changed the time of his patrol twice.", suspects:["Luca Hale — guard","Mina Park — curator","Oscar Wynn — visitor"], clues:[{name:"Glass seal",detail:"The seal was opened with a hidden museum key kept only by staff."},{name:"Patrol log",detail:"Luca’s second entry says he checked the gallery after the map vanished."},{name:"Visitor ticket",detail:"Oscar’s ticket was scanned before Mina arrived, and he never entered the map room."},{name:"Curator desk",detail:"Mina cataloged an identical frame key found under a false map drawer."}], culprit:"Mina Park — curator", reason:"Mina used the staff key and her catalog work to create the impression of an untouched display.", insight:"The person who knew the seal layout had the cleanest opportunity."},
  { title:"The Orchard Ledger", difficulty:"Easy", description:"An orchard owner’s harvest ledger is burned in a furnace the morning a land contract is signed. The ashes reveal a page from the real account was hidden outside the furnace room.", suspects:["Nell Foster — bookkeeper","Pete Rowan — tenant","June Avery — broker"], clues:[{name:"Ash residue",detail:"The burned ledger contains Nell’s old page numbers, but a later page was removed."},{name:"Furnace grate",detail:"Fresh soil from Pete’s orchard is in the grate."},{name:"Broker phone",detail:"June called the owner twice but arrived after the contract was signed."},{name:"Hidden envelope",detail:"Pete hid the missing page inside a seed sack to prove the contract was fraudulent."}], culprit:"Pete Rowan — tenant", reason:"Pete stole the missing page but attempted to use it as evidence, leaving soil in the furnace.", insight:"A clue planted for evidence may still reveal the access route."},
  { title:"The Library Whisper", difficulty:"Medium", description:"A rare first edition disappears during a storm blackout. The outer reading room is filmed, but the rare-books stairwell is not.", suspects:["Eva Linden — librarian","Theo Mars — student","Gideon Pike — conservator"], clues:[{name:"Power log",detail:"The blackout affected the gallery, not the rare-books stairwell."},{name:"Wet coat",detail:"Gideon’s coat is dry, but Eva’s is damp from an emergency exit."},{name:"Borrowing slip",detail:"Theo requested the edition two weeks earlier and never withdrew it."},{name:"Spine glue",detail:"Fresh glue on Eva’s desk matches a substitute volume placed in the case."}], culprit:"Eva Linden — librarian", reason:"Eva substituted a damaged copy and used the rare-book stairwell during the blackout.", insight:"The building’s cameras do not cover every route."},
  { title:"The Clockmaker’s Debt", difficulty:"Medium", description:"A clockmaker is robbed hours after announcing a wealthy client’s payment. A broken regulator hand and a receipt from a closed shop point to an inside job.", suspects:["Ada Morrow — apprentice","Felix Crow — client","Ivor Reed — supplier"], clues:[{name:"Broken hand",detail:"The regulator hand was snapped after the safe was opened."},{name:"Closed-shop receipt",detail:"Ada recovered a receipt with a duplicate order code."},{name:"Client visit",detail:"Felix was seen at the payment counter, not in the workshop."},{name:"Supplier box",detail:"Ivor delivered a clock case with a false bottom matching the break-in dust."}], culprit:"Ada Morrow — apprentice", reason:"Ada knew the safe position and used a duplicate supplier box to hide the payment.", insight:"Look for the person who knew the workshop layout and transaction."},
  { title:"The Red Umbrella", difficulty:"Hard", description:"A diplomatic courier is followed through a rainstorm, then loses a sealed dispatch while still in a secured hotel. Three people handled the umbrella stand where the courier rested.", suspects:["Rhea Shaw — interpreter","Malik Stone — porter","Victor Sloane — adviser"], clues:[{name:"Umbrella tag",detail:"The stand held Rhea’s umbrella, but the rain was dry on the handle."},{name:"Hotel key",detail:"Malik had an emergency key and the corridor video confirms him waiting outside."},{name:"Document fold",detail:"The dispatch envelope was folded with Victor’s personal security mark."},{name:"Rainwater",detail:"Rhea’s umbrella carried mineral water, not hotel rain, showing it was planted."}], culprit:"Victor Sloane — adviser", reason:"Victor used Rhea’s planted umbrella and Malik’s corridor access to divert the courier.", insight:"A staged rain clue can reveal who needed to control the scene."},
  { title:"The Bakery Alibi", difficulty:"Easy", description:"The owner of a neighborhood bakery receives a threatening note and returns to find her delivery safe opened. Flour, orange peel, and bicycle tracks are the only traces.", suspects:["Owen Pike — delivery rider","Sarah Bell — baker","Milo Gray — neighbor"], clues:[{name:"Flour marks",detail:"The flour on the safe matches a premium grade stored in Sarah’s delivery room."},{name:"Orange peel",detail:"The peel is from Milo’s garden and appears in his compost."},{name:"Bicycle track",detail:"Owen’s narrow tires match a second set outside."},{name:"Safe order",detail:"Sarah knew the combination and the delivery schedule."}], culprit:"Sarah Bell — baker", reason:"Sarah opened the safe herself and staged the rider and neighbor clues to direct suspicion elsewhere.", insight:"The combination can identify access without needing forced entry."},
  { title:"The Desert Radio", difficulty:"Hard", description:"A research base loses contact for 20 minutes. A false distress call reroutes its supplies, while the original frequency log is missing.", suspects:["Nico Ames — radio engineer","Zara Cole — pilot","Hadi Noor — medic"], clues:[{name:"Frequency copy",detail:"The false call used Nico’s service frequency and a copied voice packet."},{name:"Pilot schedule",detail:"Zara was airborne and her plane log is radio-independent."},{name:"Medical cabinet",detail:"Hadi received a supply message but never sent it."},{name:"Server trace",detail:"The deleted log was restored from Nico’s maintenance account."}], culprit:"Nico Ames — radio engineer", reason:"Nico deleted the service log and used a copied voice packet to reroute the supplies.", insight:"Restore the missing record instead of trusting the live distress call."},
  { title:"The Silent Violin", difficulty:"Medium", description:"A famous violin is replaced at a concert by a convincing copy. The real instrument is discovered in a locked practice room after the performance.", suspects:["June Holt — performer","Martin Dale — tuner","Celia Frost — manager"], clues:[{name:"Bridge wear",detail:"The copy has new bridge marks inconsistent with June’s touring style."},{name:"Practice-room key",detail:"Martin’s key opened the room, but Celia was authorized to enter."},{name:"Manager invoice",detail:"Celia invoiced the copy as a restoration expense."},{name:"Tuning peg",detail:"A rare peg bearing Martin’s workshop stamp was removed from the real violin."}], culprit:"Martin Dale — tuner", reason:"Martin removed the distinctive peg and concealed the real violin while tuning it for the performance.", insight:"The instrument’s small custom parts expose the swap."},
  { title:"The Frozen Orchard", difficulty:"Medium", description:"A greenhouse heater is sabotaged during a frost warning, killing every experimental apple tree. The maintenance key appears to have been copied.", suspects:["Beck Larson — engineer","Anya Ross — student","Tom Vale — owner"], clues:[{name:"Heater sensor",detail:"The sensor was covered after the frost warning, creating a false safe reading."},{name:"Copy mark",detail:"Beck’s copied key has a fresh wear mark."},{name:"Student samples",detail:"Anya took cuttings, but the greenhouse alarm shows she left before sabotage."},{name:"Owner receipts",detail:"Tom ordered replacement trees with an unapproved grant."}], culprit:"Tom Vale — owner", reason:"Tom sabotaged the heater to replace experimental trees and claim the grant insurance.", insight:"Follow the motive for replacement, not only the tool used."},
  { title:"The Stolen Compass", difficulty:"Easy", description:"A captain’s antique compass disappears from a locked yacht cabin. The cabin window is too narrow for an adult, and a deck of cards is found under the bunk.", suspects:["Iris Wynn — deckhand","Cole Drake — mechanic","Mara Bell — guest"], clues:[{name:"Window latch",detail:"The window latch was opened from inside by the cabin key."},{name:"Card deck",detail:"The deck belongs to Mara, but Iris borrowed it during lunch."},{name:"Mechanical grease",detail:"Cole has grease on his gloves, none in the cabin."},{name:"Cabin log",detail:"Iris entered alone after lunch and reset the cabin lock."}], culprit:"Iris Wynn — deckhand", reason:"Iris used the cabin key, then hid her entry behind the borrowed card deck.", insight:"A key and an exact entry time are stronger than a suspicious object."},
  { title:"The Hidden Broadcast", difficulty:"Hard", description:"A city mayor hears a private broadcast revealing a confidential meeting. The recording appears to come from the council studio, which was closed for repairs.", suspects:["Seth Rowan — engineer","Vivian Cole — producer","Aaron Pike — council clerk"], clues:[{name:"Studio relay",detail:"The broadcast used a relay that Seth isolated during repairs."},{name:"Voice isolation",detail:"Vivian’s voice file contains the mayor’s opening phrase."},{name:"Council calendar",detail:"Aaron knew the meeting time and shared it with no outsider."},{name:"Relay account",detail:"Seth’s maintenance account sent a one-minute clip to a private phone."}], culprit:"Seth Rowan — engineer", reason:"Seth used the isolated relay and maintenance account to broadcast the private meeting.", insight:"The broken studio did not prevent transmission through a backup relay."},
  { title:"The Butterfly Case", difficulty:"Medium", description:"A rare butterfly specimen is stolen from a natural-history exhibit. The frame is still intact, and a small label on the new stand belongs to a delivery service.", suspects:["Felix Hart — guard","June Mira — entomologist","Caleb Or — courier"], clues:[{name:"Frame pin",detail:"The butterfly was removed with a pin designed for lab transport."},{name:"Courier label",detail:"Caleb left the label as part of a normal delivery."},{name:"Entomologist bag",detail:"June’s bag contains preservation envelopes, not the missing specimen."},{name:"Guard camera",detail:"Felix looked away for 30 seconds while his radio was tampered with."}], culprit:"June Mira — entomologist", reason:"June used proper transport tools while Felix’s camera was briefly disabled.", insight:"The person with specimen knowledge may leave the cleanest trace."},
  { title:"The Last Lantern", difficulty:"Medium", description:"A lighthouse keeper’s lantern is found extinguished on a deserted pier. The keeper insists it was set by hand, but the timer was activated through the control room.", suspects:["Marta Lowe — attendant","Dean Cole — fisherman","Owen Pike — engineer"], clues:[{name:"Timer log",detail:"The timer changed at 4:12 AM from the control room."},{name:"Attendant report",detail:"Marta arrived after the pier was discovered."},{name:"Fisherman net",detail:"Dean’s net is tangled where the pier begins, not near the lantern."},{name:"Engineer key",detail:"Owen’s key opened the control room and an external maintenance panel."}], culprit:"Owen Pike — engineer", reason:"Owen remotely disabled the pier lantern from the control room and used his key to cover the act.", insight:"A manual-looking accident can be programmed electronically."},
  { title:"The Missing Recipe", difficulty:"Easy", description:"A chef’s award-winning recipe disappears on the eve of a competition. The original binder is in the safe, but pages copied from a notebook appear in the competitor’s kitchen.", suspects:["Amy Soto — assistant","Leo Grant — rival chef","Nora Vale — critic"], clues:[{name:"Paper fiber",detail:"The copied pages match Amy’s personal notebook, not the restaurant binder."},{name:"Rival kitchen",detail:"Leo received a recipe packet but never opened it before noon."},{name:"Critic calendar",detail:"Nora was in a separate tasting and has a timestamped receipt."},{name:"Safe dust",detail:"A faint green residue shows the binder was moved with Amy’s herb-cleaning cloth."}], culprit:"Amy Soto — assistant", reason:"Amy photographed the recipe and left copies to frame Leo while retaining the original.", insight:"Follow the source of the copy, not the person who received it."},
  { title:"The Locked Conservatory", difficulty:"Hard", description:"A rare gemstone is stolen from a conservatory locked by a timed glass door. The thief appears to have passed through an empty fountain chamber.", suspects:["Rina Shaw — florist","Edgar Moss — guard","Lena Hart — designer"], clues:[{name:"Fountain pump",detail:"The chamber opened when Lena’s restoration pump cycled on."},{name:"Glass door",detail:"The timed door remained locked, but Edgar held a service override."},{name:"Florist pollen",detail:"Rina’s pollen is abundant in the conservatory and on the gemstone box."},{name:"Restoration plan",detail:"Lena knew the fountain route but lacked the override needed for the outer door."}], culprit:"Edgar Moss — guard", reason:"Edgar supplied the door override and used Lena’s restoration route to frame the conservatory workers.", insight:"Two access methods may belong to two different stages of the plan."},
  { title:"The Auction Fax", difficulty:"Medium", description:"Minutes before a sealed auction, a fax reveals the highest bidder’s limit. The bid is immediately eclipsed by a bidder whose documents have no network history.", suspects:["Maya Quinn — auctioneer","Jon Bell — bidder","Priya Nair — fax clerk"], clues:[{name:"Fax header",detail:"The leaked page was scanned through Priya’s office machine."},{name:"Bidder phone",detail:"Jon’s phone has no fax access and was in airplane mode."},{name:"Auctioneer log",detail:"Maya typed a new limit after receiving a physical copy."},{name:"Printer cache",detail:"The cache connects Priya’s office to Jon’s private account."}], culprit:"Priya Nair — fax clerk", reason:"Priya sent the bidder limit to Jon and then claimed the fax was a public auction update.", insight:"The fax source and the bidder’s device are linked through the printer cache."},
  { title:"The Empty Trophy Box", difficulty:"Easy", description:"A championship trophy is removed from a locked school cabinet before graduation rehearsal. The only box left is marked with a sports-club stamp.", suspects:["Ben Shaw — student","Dora Lee — coach","Max Hart — custodian"], clues:[{name:"Cabinet lock",detail:"The lock was opened with Dora’s master key."},{name:"Sports stamp",detail:"The box came from Ben’s team supply closet."},{name:"Custodian log",detail:"Max cleaned near the cabinet but left before rehearsal began."},{name:"Coach schedule",detail:"Dora moved the trophy to her office after the rehearsal was delayed."}], culprit:"Dora Lee — coach", reason:"Dora used her master key and concealed the trophy during a delayed rehearsal.", insight:"The sports stamp identifies a decoy, not necessarily the thief."},
  { title:"The Phantom Flight", difficulty:"Hard", description:"A private jet is reported airborne but never leaves the runway. The aircraft maintenance log claims a wing inspection occurred without the aircraft moving.", suspects:["Omar Diaz — mechanic","Kelly North — pilot","Vera Moss — dispatcher"], clues:[{name:"Engine sensors",detail:"The engines powered on while the plane remained stationary."},{name:"Pilot manifest",detail:"Kelly was not aboard and her badge was used remotely."},{name:"Dispatcher text",detail:"Vera sent a false departure message from her locked office."},{name:"Maintenance cable",detail:"Omar connected a simulator cable to mimic a flight."}], culprit:"Omar Diaz — mechanic", reason:"Omar created a false airborne record with a simulator cable and used Kelly’s badge to validate it.", insight:"Sensor data and physical movement must agree."},
  { title:"The Glasshouse Promise", difficulty:"Medium", description:"A donor’s signed pledge is altered to release a scholarship account. The pen mark appears fresh, and the ledger copy was never opened by the donor.", suspects:["Ivy Lane — treasurer","Ross Kent — donor","Ada Vale — clerk"], clues:[{name:"Pen mark",detail:"The fresh mark matches Ada’s blue security pen."},{name:"Ledger copy",detail:"Ivy accessed the copy but did not alter the original."},{name:"Donor signature",detail:"Ross signed in the morning, before the alteration was added."},{name:"Clerk login",detail:"Ada used her account at 6 PM to revise the release amount."}], culprit:"Ada Vale — clerk", reason:"Ada altered the pledge after the donor signed and used her ledger login to conceal the revision.", insight:"Compare the signature date with the ledger modification time."},
  { title:"The Midnight Fountain", difficulty:"Medium", description:"A coin fountain is drained overnight, and a rare wedding token is taken. The maintenance camera is fogged exactly where a bag crosses the frame.", suspects:["Samir Knox — attendant","Lola Gray — cleaner","Hugo Vale — plumber"], clues:[{name:"Coin stain",detail:"The fountain held silver polish from Samir’s kiosk."},{name:"Cleaner cart",detail:"Lola’s cart has no token and is still sealed."},{name:"Plumber tool",detail:"Hugo opened the drain valve with a master wrench."},{name:"Fogged camera",detail:"The lens was deliberately misted by a heat pack carried by Hugo."}], culprit:"Hugo Vale — plumber", reason:"Hugo drained the fountain as maintenance and used a heat pack to disable the camera.", insight:"The cleaning cart and kiosk are red herrings around the drain access."},
  { title:"The Disappearing Chef", difficulty:"Hard", description:"A celebrity chef vanishes during a live broadcast, leaving a locked kitchen and a pot still simmering. The contestant timer continues even after the kitchen lock engages.", suspects:["Nico Ames — producer","Dina Ross — sous chef","Paul Webb — presenter"], clues:[{name:"Kitchen lock",detail:"The lock activated through a hidden producer control."},{name:"Sous-chef apron",detail:"Dina’s apron was found in the freezer, but its frost pattern is old."},{name:"Presenter script",detail:"Paul improvised only after Nico ended the broadcast."},{name:"Timer signal",detail:"The timer was restarted by a service tablet in Nico’s control booth."}], culprit:"Nico Ames — producer", reason:"Nico staged the locked-room disappearance and restarted the timer to keep the broadcast on schedule.", insight:"A live broadcast may hide an absence through a remotely controlled set."},
  { title:"The Train Window", difficulty:"Medium", description:"A campaign laptop disappears from a locked sleeper compartment between stations. The compartment has no outer marks, but a breakfast tray remains at the door.", suspects:["Owen Reed — conductor","Lena Park — aide","Tom Ives — waiter"], clues:[{name:"Breakfast tray",detail:"The tray was prepared for Lena and delivered by Tom."},{name:"Conductor key",detail:"Owen entered at the first stop, after the laptop was reported missing."},{name:"Aide bag",detail:"Lena’s bag contains cables matching the laptop but no laptop."},{name:"Window dust",detail:"Fresh dust on the window frame matches maintenance work by Tom."}], culprit:"Tom Ives — waiter", reason:"Tom used the breakfast tray to approach the compartment and opened the window maintenance latch.", insight:"The unlocked compartment and tray route reveal the likely mover."},
  { title:"The Iron Key", difficulty:"Easy", description:"A medieval key is stolen from a reenactment museum. The display is closed, but the thief leaves a modern magnetic strip in the chest.", suspects:["Gabe Cole — reenactor","Helen Ward — curator","Rory Pike — electrician"], clues:[{name:"Magnetic strip",detail:"The strip is used to hold metal tools in Rory’s workshop."},{name:"Chest lock",detail:"The lock has no damage and was opened with a modern service key."},{name:"Curator log",detail:"Helen moved the key for cataloging hours earlier."},{name:"Reenactor costume",detail:"Gabe’s iron rings are period props and cannot open the lock."}], culprit:"Rory Pike — electrician", reason:"Rory used a modern magnetic strip and service key to remove the medieval key.", insight:"Period objects do not explain modern access tools."},
  { title:"The Winter Portrait", difficulty:"Hard", description:"A portrait is altered in a gallery overnight. The painted face is newly covered, and a restorer’s notes vanish from the archive.", suspects:["Sofia Hart — curator","Ravi Sen — restorer","Mae Ortiz — photographer"], clues:[{name:"Paint sample",detail:"The new paint was purchased by Ravi for a different restoration."},{name:"Photography flash",detail:"Mae photographed the original and her unedited file is intact."},{name:"Archive notes",detail:"Sofia removed the notes but not the hidden pigment sample."},{name:"Scaffold ladder",detail:"Ravi used the ladder before the gallery alarm was reset."}], culprit:"Ravi Sen — restorer", reason:"Ravi altered the portrait while using his legitimate restoration access, then removed evidence.", insight:"An archivist can remove notes without physically altering the art."},
  { title:"The Last Post", difficulty:"Medium", description:"A journalist’s final column is deleted from a newsroom server moments before publication. The editor’s account shows no login, but a support session ran remotely.", suspects:["Nora Kim — editor","Caleb Ross — IT support","Amelia Ford — reporter"], clues:[{name:"Support session",detail:"Caleb took remote control for four minutes during the deletion."},{name:"Reporter draft",detail:"Amelia’s draft was complete and timestamped before deletion."},{name:"Editor account",detail:"Nora’s account was locked out by an expired password."},{name:"Server recycle bin",detail:"The deleted file was restored from Caleb’s support account."}], culprit:"Caleb Ross — IT support", reason:"Caleb used the remote support session to delete the column and alter the recovery record.", insight:"Remote support access can explain activity under another account."},
  { title:"The Silent Elevator", difficulty:"Medium", description:"A hotel executive’s room key disappears after she enters an elevator. The elevator reports only one stop, while the lobby camera captures a second floor’s maintenance door.", suspects:["Mina Park — operator","Victor Sloane — executive","Damon Price — technician"], clues:[{name:"Elevator log",detail:"The lift made an unrecorded stop at the maintenance level."},{name:"Maintenance door",detail:"Damon used a door card to reach the elevator shaft."},{name:"Executive bag",detail:"Victor’s bag contains no key and remained in the lobby."},{name:"Operator call",detail:"Mina called a service reset but did not travel upward."}], culprit:"Damon Price — technician", reason:"Damon used the maintenance level to access the elevator and take the room key.", insight:"The elevator log omits a service stop that physical doors reveal."},
  { title:"The Orchard Fire", difficulty:"Hard", description:"A storage barn burns after a harvest dispute. The fire started near a stack of crates, but accelerant appears to have been carried in a weatherproof case.", suspects:["June Avery — broker","Pete Rowan — tenant","Beck Larson — engineer"], clues:[{name:"Accelerant trace",detail:"The accelerant is stored only in Beck’s utility vehicle."},{name:"Broker contract",detail:"June’s contract gives Pete access to the barn but not Beck."},{name:"Weatherproof case",detail:"The case contains a burned lock matching Beck’s equipment key."},{name:"Crate labels",detail:"Pete’s crates were moved days earlier and are separate from the ignition point."}], culprit:"Beck Larson — engineer", reason:"Beck carried accelerant in his utility case and used the disputed barn for insurance leverage.", insight:"The contract can establish access but not physical possession."},
  { title:"The Hidden Baseline", difficulty:"Hard", description:"A tennis trophy is stolen during a match. The thief enters from the players’ tunnel, though all gate badges show legitimate staff movements.", suspects:["Ben Shaw — coach","Leah Ford — ball girl","Felix Crow — commentator"], clues:[{name:"Player tunnel",detail:"The alarm was disabled for 90 seconds from Ben’s courtside account."},{name:"Ball-girl route",detail:"Leah passed the trophy case but had no opportunity to open it."},{name:"Commentator cable",detail:"Felix’s cable kit contains no tools capable of opening the case."},{name:"Badge audit",detail:"Ben’s badge accessed the case, but Ben claims it was left at the desk."}], culprit:"Ben Shaw — coach", reason:"Ben used the team badge window to open the trophy case while a match occupied the staff.", insight:"A legitimate badge can still reveal an illegitimate moment."},
  { title:"The Brass Ticket", difficulty:"Easy", description:"A theater’s most valuable brass pass is missing after a matinee. The prop case is untouched, and a ticket stub is found in the conductor’s coat.", suspects:["Oscar Wynn — guest","Marta Lowe — conductor","Eva Linden — usher"], clues:[{name:"Ticket stub",detail:"The stub belongs to a seat Eva checked but Oscar used."},{name:"Prop case",detail:"The key is held by Marta, who opened the case for rehearsal."},{name:"Conductor coat",detail:"The coat belongs to Marta, but Oscar borrowed it for a costume scene."},{name:"Usher log",detail:"Eva saw Oscar leave with Marta’s coat and the brass pass."}], culprit:"Oscar Wynn — guest", reason:"Oscar borrowed Marta’s coat and used the opportunity to remove the pass during a costume scene.", insight:"Costume props can explain otherwise suspicious access."},
  { title:"The Rooftop Clock", difficulty:"Hard", description:"A rooftop clock begins chiming 13 times on a quiet night. A distress flare is fired from the adjacent building, distracting the police as a rooftop cache is stolen.", suspects:["Ivor Reed — maintenance chief","Mara Bell — rooftop tenant","Gideon Pike — conservator"], clues:[{name:"Clock relay",detail:"The extra chime was triggered from Ivor’s maintenance relay."},{name:"Flare residue",detail:"Mara’s balcony has no flare residue, but Gideon’s sample kit does."},{name:"Cache lock",detail:"The lock was opened with Gideon’s conservation tool."},{name:"Maintenance log",detail:"Ivor reported the clock fault 20 minutes after the cache vanished."}], culprit:"Gideon Pike — conservator", reason:"Gideon used his conservation tool and staged the flare to distract from the cache theft.", insight:"The clock and flare are separate distractions supporting one careful plan."},
  { title:"The Sapphire Receipt", difficulty:"Medium", description:"A sapphire is sold twice and only one receipt is genuine. The jeweler’s duplicate invoice contains a hidden batch number from a different country.", suspects:["Diana Moss — jeweler","Jon Bell — buyer","Ravi Sen — appraiser"], clues:[{name:"Batch number",detail:"The number belongs to Diana’s private stock ledger."},{name:"Buyer account",detail:"Jon paid for the sapphire but never received the batch number."},{name:"Appraiser stamp",detail:"Ravi authenticated the stone after Diana created the duplicate."},{name:"Ledger entry",detail:"Diana inserted both receipts under a sale correction."}], culprit:"Diana Moss — jeweler", reason:"Diana sold the sapphire twice and used her private ledger to create conflicting receipts.", insight:"Batch numbers are more reliable than signatures or sales totals."},
  { title:"The Rainy Courier", difficulty:"Easy", description:"A parcel containing a lost will is opened in transit. The lock seal is fake, and rainwater in the package is fresh while the courier never encountered rain.", suspects:["Pavel King — courier","Rina Shaw — beneficiary","Malik Stone — porter"], clues:[{name:"Seal fiber",detail:"The fake seal fiber matches Rina’s craft-paper stock."},{name:"Courier route",detail:"Pavel stayed dry and checked the parcel twice."},{name:"Rainwater",detail:"The water was poured into the parcel after the courier departed."},{name:"Porter log",detail:"Malik moved the parcel once and returned it to the route desk."}], culprit:"Rina Shaw — beneficiary", reason:"Rina opened the parcel and replaced the seal to alter the expected inheritance.", insight:"Water that could not occur during transit points to a staged interior scene."},
  { title:"The Coral Photograph", difficulty:"Medium", description:"A marine photograph is deleted after winning a conservation award. The original negative is found with a label from a closed darkroom.", suspects:["Mae Ortiz — photographer","Theo Lane — curator","Caleb Ross — editor"], clues:[{name:"Negative label",detail:"The label belongs to Mae’s old darkroom, not Theo’s gallery."},{name:"Editor queue",detail:"Caleb deleted all copies after the award process ended."},{name:"Curator backup",detail:"Theo kept a backup and did not remove Mae’s original."},{name:"Metadata",detail:"Mae’s original timestamp predates Caleb’s claimed publication date."}], culprit:"Mae Ortiz — photographer", reason:"Mae staged a deletion to claim the photograph was censored, preserving the original for resale.", insight:"An original timestamp can disprove a claim of recent censorship."},
  { title:"The Paper Airlock", difficulty:"Hard", description:"A laboratory’s confidential strain sample is removed through a negative-pressure airlock. The electronic log says the door stayed closed, but a paper sample bag is found outside.", suspects:["Anya Ross — scientist","Omar Diaz — technician","Hadi Noor — safety officer"], clues:[{name:"Airlock sensor",detail:"The door cycled once with a maintenance override."},{name:"Technician account",detail:"Omar used the override to test pressure, not to open the lock."},{name:"Sample bag",detail:"The bag was issued to Anya for disposal."},{name:"Safety log",detail:"Hadi canceled the disposal alert and then signed the empty freezer."}], culprit:"Hadi Noor — safety officer", reason:"Hadi canceled the disposal alert and used Anya’s issued bag to remove the strain sample.", insight:"An administrative cancellation can enable a physical theft."},
  { title:"The Empty Theater Chest", difficulty:"Medium", description:"A prop chest is replaced before a historical play. The original swords are missing, while the replacement weapons have modern leather handles.", suspects:["Sofia Hart — director","Elise Grant — actor","Martin Dale — prop master"], clues:[{name:"Sword handles",detail:"The replacements came from Martin’s prop supply."},{name:"Actor dressing",detail:"Elise used her own costume and never entered storage."},{name:"Director order",detail:"Sofia asked for a larger chest but did not request replacement swords."},{name:"Storage log",detail:"Martin moved the original swords to a locked workshop during rehearsal."}], culprit:"Martin Dale — prop master", reason:"Martin replaced the chest contents and hid the originals in his workshop for an unauthorized sale.", insight:"The prop master had both tools and access."},
  { title:"The Silver Tide", difficulty:"Medium", description:"A marina pays a docking deposit, but the marina office is robbed after the deposit account is closed. The deposit envelope was never opened by the office staff.", suspects:["Inez Cole — marina manager","Dean Cole — sailor","Malik Stone — security guard"], clues:[{name:"Envelope seal",detail:"The seal was broken with a blade matching Malik’s keychain."},{name:"Closed account",detail:"Inez closed the account after the robbery was reported."},{name:"Sailor receipt",detail:"Dean paid with cash and received a timestamped copy."},{name:"Security log",detail:"Malik left the office for seven minutes during the robbery."}], culprit:"Malik Stone — security guard", reason:"Malik broke the seal and used the security gap to take the docking deposit.", insight:"The security guard’s own gap can expose the theft."},
  { title:"The Final Bookmark", difficulty:"Easy", description:"A signed bookmark disappears from a rare-book fair. It was enclosed in a catalog sleeve, and a similar sleeve appears in a second-hand booth.", suspects:["Eva Linden — bookseller","Jon Bell — collector","Celia Frost — fair organizer"], clues:[{name:"Catalog sleeve",detail:"The sleeve has Eva’s handwritten inventory code."},{name:"Collector bag",detail:"Jon’s bag contains ordinary bookmarks but none signed."},{name:"Organizer list",detail:"Celia moved a box of sleeves, not a signed copy."},{name:"Inventory photo",detail:"The photo proves Eva’s booth held the bookmark after opening."}], culprit:"Eva Linden — bookseller", reason:"Eva removed the bookmark from her booth inventory and replaced it with a sleeve of lower value.", insight:"An inventory photo narrows the last known position."},
  { title:"The Borrowed Orbit", difficulty:"Hard", description:"A university’s telescope is used to photograph a private satellite. The access log is genuine, but the observatory dome appears to have been opened manually.", suspects:["Zara Cole — astronomer","Noah Blake — technician","Nico Ames — network engineer"], clues:[{name:"Dome motor",detail:"The dome moved without a network command."},{name:"Technician ladder",detail:"Noah used the ladder but left the dome controls untouched."},{name:"Network packet",detail:"Nico sent a private satellite request through the observatory server."},{name:"Astronomer journal",detail:"Zara logged the movement and later canceled the public observation."}], culprit:"Zara Cole — astronomer", reason:"Zara manually moved the dome and then canceled the public observation to conceal the private shot.", insight:"A valid network log can coexist with manual physical control."},
  { title:"The Copper Invoice", difficulty:"Medium", description:"A foundry invoice is changed after a shipment is loaded. The scale ticket shows a lower weight, but the dock photo shows the original cargo.", suspects:["Owen Reed — dock clerk","Beck Larson — foundry manager","Pavel King — carrier"], clues:[{name:"Scale ticket",detail:"Beck changed the ticket after the shipment was weighed."},{name:"Dock photo",detail:"Pavel loaded the full shipment and his seal matches the photo."},{name:"Clerk terminal",detail:"Owen entered the final weight after the cargo departed."},{name:"Foundry stamp",detail:"Beck’s stamp corrected the invoice in the same weight as the dock photo."}], culprit:"Beck Larson — foundry manager", reason:"Beck altered the invoice after loading and used the dock clerk terminal to make it appear normal.", insight:"Physical cargo photos can prove invoice figures are false."},
  { title:"The Lost Beacon", difficulty:"Hard", description:"A rescue beacon is disabled during a storm, causing a missing hiker to remain unlocated. The beacon’s battery was removed, though the emergency log is intact.", suspects:["Samir Knox — ranger","Inez Cole — rescue pilot","Victor Sloane — official"], clues:[{name:"Battery terminal",detail:"The battery was removed with Samir’s access wrench."},{name:"Pilot manifest",detail:"Inez was grounded and never reached the trail."},{name:"Official memo",detail:"Victor ordered no rescue but was not near the beacon."},{name:"Emergency log",detail:"Samir signed a battery check 10 minutes before the storm."}], culprit:"Samir Knox — ranger", reason:"Samir removed the beacon battery and signed a false check to prevent the rescue from being launched.", insight:"A signed inspection does not prove the equipment remained intact."},
  { title:"The Velvet Password", difficulty:"Medium", description:"A theater costume archive is unlocked with a digital password that belongs to no staff member. The password is printed on a velvet ribbon inside a prop box.", suspects:["Elise Grant — actor","Marta Lowe — technician","Celia Frost — archivist"], clues:[{name:"Velvet ribbon",detail:"The ribbon came from Elise’s costume, not the archive."},{name:"Technician console",detail:"Marta’s console remains in maintenance mode."},{name:"Archivist key",detail:"Celia entered the password but did not create it."},{name:"Prop box",detail:"Elise hid the password ribbon in the box after a wardrobe change."}], culprit:"Elise Grant — actor", reason:"Elise placed the password ribbon in the archive and used her costume access to retrieve the login.", insight:"A login is only trustworthy if the person creating it is identified."},
  { title:"The Frozen Archive", difficulty:"Hard", description:"A historical cold-storage archive warms enough to damage 40 film reels. The thermostat setting is reverted, but a maintenance tablet records the change.", suspects:["Damon Price — engineer","Lena Hart — conservator","Nora Kim — archivist"], clues:[{name:"Thermostat change",detail:"The temperature was raised from Lena’s tablet account."},{name:"Conservator schedule",detail:"Lena was preparing a shipment and never entered the archive."},{name:"Maintenance tablet",detail:"Damon left the tablet unlocked near the archive door."},{name:"Archivist entry",detail:"Nora entered after Lena’s account and reopened the door manually."}], culprit:"Damon Price — engineer", reason:"Damon left the maintenance tablet unlocked and then restored the thermostat to hide its use.", insight:"A shared device can make a person’s account look responsible."},
  { title:"The Last Encore", difficulty:"Medium", description:"A concert master’s instrument is damaged before an encore. The case is secured, and a piece of rosin on the stage floor belongs to no performer.", suspects:["June Holt — performer","Martin Dale — tuner","Noah Blake — electrician"], clues:[{name:"Rosin sample",detail:"The rosin matches Noah’s stage lighting kit, not June’s instrument."},{name:"Tuner tools",detail:"Martin opened the case normally before the show."},{name:"Lighting cable",detail:"Noah moved near the instrument while reconnecting a spotlight."},{name:"Encore cue",detail:"June’s cue was unchanged and she never saw the damage."}], culprit:"Noah Blake — electrician", reason:"Noah used stage access to damage the instrument while reconnecting the lighting cable.", insight:"A back-stage technician may have access without a musician motive."},
  { title:"The Blue Marina", difficulty:"Easy", description:"A marina office safe is opened during a sailing race. The only key copy is found in a blue tackle box, while the official key remains in the manager’s drawer.", suspects:["Inez Cole — manager","Dean Cole — sailor","Lola Gray — cleaner"], clues:[{name:"Blue tackle box",detail:"The box belongs to Dean and contains a copied safe key."},{name:"Cleaner schedule",detail:"Lola cleaned after the race and found the office already open."},{name:"Manager drawer",detail:"Inez’s official key was never removed."},{name:"Race log",detail:"Dean left the race early and returned to the marina office."}], culprit:"Dean Cole — sailor", reason:"Dean copied the safe key and used the race distraction to open the office.", insight:"The official key remaining in place makes a copy decisive."},
  { title:"The Black Envelope", difficulty:"Hard", description:"A sealed election envelope is substituted before a recount. The envelope’s outer mark is authentic, but the inner ballot seal has the wrong color ribbon.", suspects:["Aaron Pike — clerk","Leah Ford — observer","Nora Kim — supervisor"], clues:[{name:"Ribbon stock",detail:"The wrong ribbon came from Nora’s archive supplies."},{name:"Observer log",detail:"Leah touched the outer envelope but not the inner seal."},{name:"Clerk receipt",detail:"Aaron signed for the original and maintained the chain of custody."},{name:"Supervisor access",detail:"Nora reopened the sealed case with an audit key."}], culprit:"Nora Kim — supervisor", reason:"Nora used her audit key and archive ribbon to substitute the envelope during the recount.", insight:"A true outer seal does not guarantee the inner packet is unchanged."},
  { title:"The Greenhouse Glass", difficulty:"Medium", description:"A greenhouse window is broken and a rare seed packet removed. Rain enters the room, but the soil remains dry around a hidden vent.", suspects:["Anya Ross — botanist","Beck Larson — caretaker","Tom Vale — owner"], clues:[{name:"Broken glass",detail:"The glass was cracked from inside and opened with a palm-sized tool."},{name:"Hidden vent",detail:"The vent leads to Beck’s repair tunnel."},{name:"Seed packet",detail:"Anya knew the packet location but her gloves are clean."},{name:"Owner ledger",detail:"Tom sold a seed copy and used Beck’s tunnel access."}], culprit:"Beck Larson — caretaker", reason:"Beck opened the vent, cracked the glass, and removed the packet for Tom’s sale.", insight:"Interior glass damage can indicate an arranged exterior break-in."},
  { title:"The Silent Lighthouse", difficulty:"Hard", description:"The lighthouse beam fails during a storm search. The bulb is intact, and the rotating mechanism stops exactly after a remote maintenance command.", suspects:["Owen Pike — engineer","Inez Cole — coast guard","Samir Knox — keeper"], clues:[{name:"Maintenance command",detail:"Owen sent a remote shutdown seconds before the beam failed."},{name:"Coast-guard radio",detail:"Inez received no command and remained offshore."},{name:"Keeper log",detail:"Samir reported the bulb failure but did not access controls."},{name:"Rotating mechanism",detail:"A manual brake matches Owen’s maintenance key."}], culprit:"Owen Pike — engineer", reason:"Owen sent the shutdown command and used the brake to prevent the lighthouse beam from returning.", insight:"The bulb is not the cause if the mechanism receives a valid stop command."},
  { title:"The Final Measure", difficulty:"Easy", description:"A tailoring shop loses a royal ceremonial sash after fitting. The workshop log shows the sash was measured, but a spare sash is found at the cleaner.", suspects:["Nell Foster — tailor","Amy Soto — apprentice","Rhea Shaw — attendant"], clues:[{name:"Measurement card",detail:"The card is signed by Nell and shows the sash was delivered."},{name:"Apprentice ribbon",detail:"Amy’s ribbon matches the spare sash, not the royal fabric."},{name:"Attendant bag",detail:"Rhea collected the sash but returned it to Nell’s bench."},{name:"Cleaner receipt",detail:"The spare sash was cleaned for Nell by Amy after the fitting."}], culprit:"Amy Soto — apprentice", reason:"Amy substituted a spare sash and hid the real one during the cleaning run.", insight:"A simple substitution can occur before the ceremonial item leaves the fitting room."},
  { title:"The Vanishing Briefcase", difficulty:"Medium", description:"A minister’s briefcase disappears from a guarded conference room. The room is empty except for a gift box and a maintenance ladder.", suspects:["Malik Stone — guard","Lena Park — aide","Damon Price — technician"], clues:[{name:"Gift box",detail:"The box contains Lena’s campaign material and no compartment."},{name:"Maintenance ladder",detail:"Damon used it in the adjacent ceiling crawlspace."},{name:"Guard camera",detail:"Malik watched the entrance and never left his post."},{name:"Ceiling mark",detail:"A briefcase handle left dust in the crawlspace used by Damon."}], culprit:"Damon Price — technician", reason:"Damon entered through the crawlspace and used the ladder to remove the briefcase unseen.", insight:"Guarded entrances do not cover ceiling routes."},
  { title:"The Copy in the Vault", difficulty:"Hard", description:"A vault owner discovers her legal deed is a copy. The original was replaced before a routine appraisal, and the vault seal was never broken.", suspects:["Jon Bell — appraiser","Ada Morrow — vault clerk","Seth Rowan — locksmith"], clues:[{name:"Vault seal",detail:"The seal is authentic and cannot be opened without Seth’s tool."},{name:"Appraisal copy",detail:"Jon saw the copy but did not create it."},{name:"Vault clerk log",detail:"Ada logged a replacement sheet and omitted the original entry."},{name:"Locksmith tool",detail:"Seth opened the seal for Ada but left no copy in his records."}], culprit:"Ada Morrow — vault clerk", reason:"Ada replaced the original deed and used the locksmith’s legitimate visit to conceal the swap.", insight:"Legitimate work can mask a private substitution."},
  { title:"The Moonlit Postcard", difficulty:"Easy", description:"A rare postcard is stolen from a seaside hotel desk. The desk lock is fine, and a wet postcard album is left in the lobby.", suspects:["Mara Bell — guest","Cole Drake — bartender","Iris Wynn — receptionist"], clues:[{name:"Wet album",detail:"The album contains Mara’s travel postcards but no rare card."},{name:"Lobby lock",detail:"Iris used her desk key after the theft was reported."},{name:"Bartender tray",detail:"Cole delivered drinks but was never near the desk."},{name:"Postcard case",detail:"Iris removed the rare card for cleaning and did not log it."}], culprit:"Iris Wynn — receptionist", reason:"Iris removed the postcard for cleaning and secretly kept it instead of logging it.", insight:"An unlogged custody action is stronger than a locked door."},
  { title:"The Clocktower Cipher", difficulty:"Easy", description:"On Bellhaven’s centennial morning, the original donor’s coded message vanishes from the locked clocktower archive. The town clock strikes at 9:17 instead of 9:00, and someone insists it was only a mechanical fault.", suspects:["Ada Morrow — archivist","Ivor Reed — clockmaker","June Holt — bell ringer"], clues:[{name:"Altered schedule",detail:"The clock schedule was changed in the archive ledger after Ada signed the morning inspection."},{name:"Brass key",detail:"Blue archive wax on the key matches the wax seal used at Ada’s desk."},{name:"Clockwork panel",detail:"The mechanism is working correctly; its hands were deliberately reset to 9:17."},{name:"Bell-ringer route",detail:"June stayed on the public platform throughout the time the archive was opened."}], culprit:"Ada Morrow — archivist", reason:"Ada used her archive access to remove the message and altered the clock time to create a mechanical-fault explanation.", insight:"A timing mistake can be a deliberate distraction when the mechanism itself is working."},
  { title:"The Tidal Teacup", difficulty:"Easy", description:"A porcelain teacup presented to the harbor’s first lighthouse keeper vanishes during a museum tea. The display cabinet remains locked, but a damp ring appears on the serving tray.", suspects:["Nell Foster — tea host","Dean Cole — harbor guide","Mara Bell — museum guest"], clues:[{name:"Display key",detail:"The cabinet key stayed with Nell throughout the event."},{name:"Damp ring",detail:"The ring contains sea salt from the model harbor basin, not tea."},{name:"Guest sketch",detail:"Mara’s sketch shows the cup still inside the cabinet after Dean left."},{name:"Host’s cloth",detail:"A thread from Nell’s serving cloth is caught under the cabinet latch."}], culprit:"Nell Foster — tea host", reason:"Nell used her key to take the cup and staged the damp ring to suggest the harbor guide had handled it.", insight:"Use a time-stamped observation to narrow down when the item disappeared."},
  { title:"The Unsent Telegram", difficulty:"Medium", description:"A telegram announcing the winner of a regional invention prize never reaches its recipient. The original form remains at the station, but its delivery stamp is genuine and the message has been replaced.", suspects:["Pavel King — courier","Owen Reed — station clerk","Lena Park — train conductor"], clues:[{name:"Delivery stamp",detail:"The stamp is authentic, but its ink was applied before the message was rewritten."},{name:"Clerk’s ledger",detail:"Owen entered the correct message and sealed it before courier pickup."},{name:"Train manifest",detail:"Lena’s train departed before the telegram was collected."},{name:"Courier satchel",detail:"Pavel’s satchel contains the removed original and a replacement written in his hand."}], culprit:"Pavel King — courier", reason:"Pavel intercepted the sealed telegram on his route, replaced its message, and kept the original in his satchel.", insight:"A genuine stamp can still disguise a message changed later."},
  { title:"The Ashen Costume", difficulty:"Medium", description:"The lead costume for opening night is found scorched in a dressing room. The theater stove was cold, and a narrow ash trail ends at the costume cupboard.", suspects:["Elise Grant — understudy","Martin Dale — dresser","Sofia Hart — director"], clues:[{name:"Ash sample",detail:"The ash contains charcoal used to darken costume seams, not fuel from the stove."},{name:"Dressing-room key",detail:"Martin signed the key out to repair a loose cuff, then returned it after the costume was damaged."},{name:"Understudy notes",detail:"Elise expected to perform, but she was on stage when the cupboard was opened."},{name:"Repair kit",detail:"A scorched thread matching the costume is caught in Martin’s portable seam press."}], culprit:"Martin Dale — dresser", reason:"Martin used costume charcoal to stage the scorch and damaged the outfit while it was in his care.", insight:"The ash’s source and the repair timeline matter more than the obvious understudy motive."},
  { title:"The Glass Tide", difficulty:"Hard", description:"During an aquarium’s simulated moon tide, a rare glass pearl disappears from a sealed tank. The water level never changes, yet the tank’s reflection shows a second light moving beneath the surface.", suspects:["Rina Shaw — marine biologist","Owen Pike — systems engineer","Celia Frost — exhibit curator"], clues:[{name:"Tide controller",detail:"The tide program ran normally, but the maintenance bypass was activated for 42 seconds."},{name:"Reflection footage",detail:"The moving light came from a service hatch below the viewing glass."},{name:"Specimen gloves",detail:"Rina’s gloves are dry and contain no glass dust from the display cradle."},{name:"Bypass tool",detail:"The bypass requires a calibrated wrench issued only to Owen, and its mark matches the hatch."}], culprit:"Owen Pike — systems engineer", reason:"Owen used the maintenance bypass and service hatch to remove the pearl while the programmed tide distracted visitors.", insight:"The unchanged water level rules out a normal opening; follow the service access."},
  { title:"The Copper Crown", difficulty:"Hard", description:"A copper crown disappears from a city archive on the night of its restoration reveal. The display copy is convincing, but the original has a maker’s mark hidden under its rim.", suspects:["Ravi Sen — restorer","Mina Park — curator","Gabe Cole — event guard"], clues:[{name:"Display copy",detail:"The copy’s maker’s mark is painted on; the original mark is stamped inside the rim."},{name:"Restoration notes",detail:"Ravi recorded the hidden mark and the crown’s weight before the reveal."},{name:"Guard route",detail:"Gabe’s patrol passed the display continuously, with no unexplained gap."},{name:"Workshop scale",detail:"A copper casting with the original crown’s weight is logged in Ravi’s workshop after the reveal."}], culprit:"Ravi Sen — restorer", reason:"Ravi made a convincing copy using his restoration access and kept the original in his workshop.", insight:"Compare the hidden maker’s mark and weight; surface appearance alone is misleading."},
  { title:"The Snowbound Signal", difficulty:"Medium", description:"A mountain lodge receives a distress call from a closed trail, sending the rescue team into a whiteout. The missing hiker is later found safe near the lodge, while the radio log shows the call came from inside the building.", suspects:["Samir Knox — radio operator","Inez Cole — rescue pilot","Hugo Vale — lodge manager"], clues:[{name:"Radio log",detail:"The distress call was sent through the lodge’s handheld radio, not the mountain repeater."},{name:"Pilot record",detail:"Inez was grounded before the call and could not have sent it from the search plane."},{name:"Trail map",detail:"The caller described a marker removed from the closed trail the previous week."},{name:"Radio charging dock",detail:"Samir’s radio was warm after the call and had been returned to the rescue channel."}], culprit:"Samir Knox — radio operator", reason:"Samir staged the distress call from the lodge and used the rescue frequency to clear the building during a private search.", insight:"A convincing distress message can still come from the wrong transmitter."}
];

let cases = [...baseCases, ...extraCases];

let currentCaseIndex = -1;
let foundClues = {};
let totalScore = 0;
let sessionScore = 0;
let sessionStartScore = 0;
let sessionActive = false;
let caseFinished = false;
let caseResults = {};
let soundEnabled = true;
let audioContext = null;
let activeIndices = cases.map((_, index) => index);
let detectiveName = "";
let pendingSessionSize = 5;
let caseFilter = "all";
let sidebarCollapseTimer = null;
let selectedLanguage = "en";
let speechUtterance = null;
let speechReading = false;
let speechText = "";
let speechRequestId = 0;
let speechPauseTimer = null;
let speechVoices = [];
const APP_BASE_URL = new URL("./", document.currentScript.src);
if ("speechSynthesis" in window) {
  speechVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    speechVoices = window.speechSynthesis.getVoices();
  });
}

const STORAGE_KEY = "detectiveDeskProgressV2";
let hindiLocale = { text: {}, templates: {}, attributes: {}, ranks: {} };
let hindiLocaleLoadError = null;
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
let translationObserver = null;
let translationTimer = null;

async function loadHindiLocale() {
  try {
    const [localeResponse, casesResponse] = await Promise.all([
      fetch("translations/interface-hi.json", { cache: "no-store" }),
      fetch("translations/cases-hi.json", { cache: "no-store" })
    ]);
    if (!localeResponse.ok) throw new Error(`Could not load translations/interface-hi.json (${localeResponse.status})`);
    if (!casesResponse.ok) throw new Error(`Could not load translations/cases-hi.json (${casesResponse.status})`);
    const [locale, cases] = await Promise.all([localeResponse.json(), casesResponse.json()]);
    if (!locale.notice || !locale.pageTitle || !locale.text || !locale.templates || !locale.ranks || !locale.attributes) {
      throw new Error("translations/interface-hi.json is missing required sections");
    }
    if (!cases || typeof cases !== "object" || Array.isArray(cases) || !Object.keys(cases).length) {
      throw new Error("translations/cases-hi.json contains no translated cases");
    }
    hindiLocale = { ...locale, cases };
  } catch (error) {
    hindiLocaleLoadError = error;
    console.error("Could not load the reviewed Hindi translations and cases:", error);
  }
}

function getHindiText(source) {
  const direct = hindiLocale.text[source];
  if (direct) return direct;
  for (const [template, translation] of Object.entries(hindiLocale.templates)) {
    const variables = [];
    const pattern = template.split(/(\{\w+\})/g).map((part) => {
      const variable = part.match(/^\{(\w+)\}$/);
      if (variable) {
        variables.push(variable[1]);
        return "(.+?)";
      }
      return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("");
    if (!variables.length) continue;
    const match = source.match(new RegExp(`^${pattern}$`));
    if (!match) continue;
    return variables.reduce(
      (result, variable, index) => result.replaceAll(`{${variable}}`, match[index + 1]),
      translation
    );
  }
  return null;
}

function getLocalizedText(source) {
  return selectedLanguage === "hi" ? getHindiText(source) || source : source;
}

function getLocalizedCase(gameCase) {
  const translation = selectedLanguage === "hi" ? hindiLocale.cases?.[gameCase.title] : null;
  if (!translation) return gameCase;
  return {
    ...gameCase,
    ...translation,
    difficulty: gameCase.difficulty,
    suspects: gameCase.suspects.map((suspect, index) => translation.suspects?.[index] || suspect),
    clues: gameCase.clues.map((clue, index) => ({
      ...clue,
      ...translation.clues?.[index]
    }))
  };
}

function updateLanguageShareUrl(language) {
  if (window.location.protocol === "file:") return;
  const sharePath = language === "hi" ? "share/hindi.html" : "index.html?lang=en";
  const shareUrl = new URL(sharePath, APP_BASE_URL);
  shareUrl.hash = window.location.hash;
  if (shareUrl.href !== window.location.href) {
    window.history.replaceState(window.history.state, "", `${shareUrl.pathname}${shareUrl.search}${shareUrl.hash}`);
  }
}

function localizeAttribute(element, attribute, source) {
  let attributes = originalAttributes.get(element);
  if (!attributes) {
    attributes = new Map();
    originalAttributes.set(element, attributes);
  }
  const translation = selectedLanguage === "hi"
    ? hindiLocale.attributes[attribute]?.[source] || getHindiText(source) || source
    : source;
  attributes.set(attribute, { source, translation });
  element.setAttribute(attribute, translation);
}

function translateAttributes(root) {
  const elements = [];
  if (root.nodeType === Node.ELEMENT_NODE) {
    elements.push(root, ...root.querySelectorAll("*"));
  }
  for (const element of elements) {
    if (element.closest(".notranslate, [translate='no']")) continue;
    for (const attribute of ["aria-label", "title", "placeholder"]) {
      const current = element.getAttribute(attribute);
      if (!current) continue;
      const previous = originalAttributes.get(element)?.get(attribute);
      const source = previous && current === previous.translation ? previous.source : current;
      localizeAttribute(element, attribute, source);
    }
  }
}

function setLanguagePreference(language) {
  selectedLanguage = language === "hi" ? "hi" : "en";
  updateLanguageShareUrl(selectedLanguage);
  document.documentElement.lang = selectedLanguage;
  document.title = selectedLanguage === "hi" ? hindiLocale.pageTitle || "Detective Mystery Game" : "Detective Mystery Game";
  const translationNotice = document.getElementById("translationNotice");
  const showTranslationError = selectedLanguage === "hi" && Boolean(hindiLocaleLoadError);
  translationNotice.classList.toggle("hidden", !showTranslationError);
  document.getElementById("languageSelect").value = selectedLanguage;
  translateAttributes(document.body);
  updateRankLanguage();
  if (selectedLanguage === "hi") {
    translatePage();
    if (showTranslationError) {
      translationNotice.textContent = window.location.protocol === "file:"
        ? "यह पेज सीधे फ़ाइल से खुला है। हिंदी अनुवाद लोड करने के लिए VS Code Live Server या किसी HTTP/HTTPS सर्वर से खोलें।"
        : "हिंदी अनुवाद फ़ाइलें लोड नहीं हुईं। जाँचें कि translations/interface-hi.json और translations/cases-hi.json सर्वर पर मौजूद हैं, फिर पेज रीफ़्रेश करें।"
    }
  } else {
    restoreEnglish();
  }
  if (currentCaseIndex >= 0 && !document.getElementById("caseView").classList.contains("hidden")) {
    openCase(currentCaseIndex, { preserveClueProgress: true, quiet: true });
  } else {
    renderCaseList();
  }
}

function getTranslatableTextNodes(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    const parent = root.parentElement;
    return parent && !parent.closest("script, style, svg, #languageSelect, .notranslate, [translate='no']")
      ? [root]
      : [];
  }
  const nodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, svg, #languageSelect, .notranslate, [translate='no']")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function preserveTextWhitespace(original, translated) {
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  return `${leading}${translated.trim()}${trailing}`;
}

function translatePage(root = document.body) {
  const nodes = getTranslatableTextNodes(root);
  for (const node of nodes) {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const source = original.trim();
    const translation = selectedLanguage === "hi" ? getHindiText(source) : null;
    node.nodeValue = preserveTextWhitespace(original, translation || source);
  }
  translateAttributes(root);
}

function restoreEnglish() {
  for (const node of getTranslatableTextNodes(document.body)) {
    if (originalTextNodes.has(node)) node.nodeValue = originalTextNodes.get(node);
  }
  translateAttributes(document.body);
}

function updateWelcomeGreeting() {
  const greeting = document.getElementById("welcomeGreeting");
  const name = document.getElementById("detectiveGreeting");
  if (detectiveName) {
    greeting.textContent = "Welcome, Detective ";
    name.textContent = `${detectiveName}.`;
  } else {
    greeting.textContent = "Every detail matters.";
    name.textContent = "";
  }
  if (selectedLanguage === "hi") translatePage(greeting);
}

function updateRankLanguage() {
  const rankName = document.getElementById("rankName");
  if (rankName?.dataset.rankKey) {
    const rank = rankName.dataset.rankKey;
    rankName.textContent = selectedLanguage === "hi" ? (hindiLocale.ranks?.[rank] || rank) : rank;
  }
  document.querySelectorAll("[data-rank-label]").forEach((label) => {
    const rank = label.dataset.rankLabel;
    label.textContent = selectedLanguage === "hi" ? (hindiLocale.ranks?.[rank] || rank) : rank;
  });
}

function observeDynamicText() {
  translationObserver?.disconnect();
  translationObserver = new MutationObserver((mutations) => {
    if (selectedLanguage !== "hi") return;
    const addedNodes = mutations.flatMap((mutation) => [...mutation.addedNodes])
      .filter((node) => node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE);
    if (!addedNodes.length) return;
    window.clearTimeout(translationTimer);
    translationTimer = window.setTimeout(() => {
      addedNodes.forEach((node) => {
        if (node.isConnected) translatePage(node);
      });
    }, 60);
  });
  translationObserver.observe(document.body, { childList: true, subtree: true });
}

function stopReading() {
  speechRequestId += 1;
  window.clearTimeout(speechPauseTimer);
  speechPauseTimer = null;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.getElementById("speechWordMarker")?.classList.remove("visible");
  speechReading = false;
  speechUtterance = null;
  speechText = "";
  document.querySelectorAll(".clue-option-read-btn, .clue-read-btn, .suspect-read-btn, .result-read-btn").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });
  const button = document.getElementById("caseReadAloudBtn");
  if (button) {
    button.setAttribute("aria-pressed", "false");
    localizeAttribute(button, "title", "Read this case aloud");
  }
}

function prepareSpeechText(text) {
  text = text
    .replace(/डॉ(?=\.|\s|$|[,!?।])\.?/g, "डॉक्टर")
    .replace(/[→←]/g, " ");
  if (selectedLanguage === "hi") {
    text = text.replace(/\p{P}/gu, " ");
  } else {
    text = text.replace(/\s*[—–]\s*/g, ", ");
  }
  return text.replace(/\s+/g, " ").trim();
}

function prepareSpeechSegments(text) {
  if (selectedLanguage !== "hi") {
    const preparedText = prepareSpeechText(text);
    return preparedText ? [{ text: preparedText, pauseAfterMs: 0 }] : [];
  }

  const expandedText = text.replace(/डॉ(?=\.|\s|$|[,!?।])\.?/g, "डॉक्टर");
  const parts = expandedText.split(/([,，،;；:：.!?।॥]+)/u);
  const segments = [];
  for (let index = 0; index < parts.length; index += 2) {
    const segmentText = prepareSpeechText(parts[index]);
    const punctuation = parts[index + 1] || "";
    if (segmentText) {
      segments.push({
        text: segmentText,
        pauseAfterMs: /[,，،;；:：]/u.test(punctuation) ? 110 : punctuation ? 220 : 0,
      });
    } else if (punctuation && segments.length) {
      segments[segments.length - 1].pauseAfterMs = /[,，،;；:：]/u.test(punctuation) ? 110 : 220;
    }
  }
  return segments;
}

function findSpeechVoice(languagePrefix) {
  const voices = [...speechVoices, ...window.speechSynthesis.getVoices()];
  return voices.find((voice) =>
    voice.lang?.toLowerCase().replace("_", "-").startsWith(languagePrefix)
  ) || null;
}

function collectSpeechTextNodes(elements) {
  const textNodes = [];
  elements.filter(Boolean).forEach((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) textNodes.push(node);
  });
  return textNodes;
}

function isSpeechWordCharacter(character) {
  return character !== undefined && /[\p{L}\p{M}\p{N}]/u.test(character);
}

function findSpeechWordRange(textNodes, word, cursor) {
  for (let nodeIndex = cursor.nodeIndex; nodeIndex < textNodes.length; nodeIndex += 1) {
    const node = textNodes[nodeIndex];
    const text = node.nodeValue || "";
    let start = nodeIndex === cursor.nodeIndex ? cursor.offset : 0;
    let index = text.indexOf(word, start);
    while (index !== -1) {
      const end = index + word.length;
      if (!isSpeechWordCharacter(text[index - 1]) && !isSpeechWordCharacter(text[end])) {
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, end);
        cursor.nodeIndex = nodeIndex;
        cursor.offset = end;
        return range;
      }
      index = text.indexOf(word, index + 1);
    }
  }
  return null;
}

function moveSpeechWordMarker(range) {
  const rect = range.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  let marker = document.getElementById("speechWordMarker");
  const isNewMarker = !marker;
  if (!marker) {
    marker = document.createElement("span");
    marker.id = "speechWordMarker";
    marker.className = "speech-word-marker";
    marker.setAttribute("aria-hidden", "true");
    document.body.appendChild(marker);
  }
  marker.style.width = `${rect.width}px`;
  marker.style.height = `${rect.height}px`;
  marker.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
  if (isNewMarker) {
    window.requestAnimationFrame(() => marker.classList.add("visible"));
  } else {
    marker.classList.add("visible");
  }
}

function highlightSpokenWord(utterance, event, textNodes, cursor) {
  if (event.name && event.name !== "word") return;
  const text = utterance.text;
  let start = Math.max(0, event.charIndex || 0);
  while (start < text.length && !isSpeechWordCharacter(text[start])) start += 1;
  let end = start;
  while (end < text.length && isSpeechWordCharacter(text[end])) end += 1;
  if (end === start) return;

  const range = findSpeechWordRange(textNodes, text.slice(start, end), cursor);
  if (range) moveSpeechWordMarker(range);
}

function startReading(segments, button, isCase = false, highlightElements = []) {
  stopReading();
  if (!segments.length) return;

  const requestId = speechRequestId;
  const fullText = segments.map((segment) => segment.text).join(" ");
  const languagePrefix = selectedLanguage === "hi" ? "hi" : "en";
  const voice = findSpeechVoice(languagePrefix);
  const textNodes = collectSpeechTextNodes(highlightElements);
  const highlightCursor = { nodeIndex: 0, offset: 0 };
  speechText = fullText;
  speechReading = true;

  if (isCase && button) {
    button.setAttribute("aria-pressed", "true");
    localizeAttribute(button, "title", "Stop reading");
  } else if (button) {
    button.setAttribute("aria-pressed", "true");
  }

  const speakSegment = (index) => {
    if (!speechReading || requestId !== speechRequestId) return;

    const utterance = new SpeechSynthesisUtterance(segments[index].text);
    utterance.lang = selectedLanguage === "hi" ? "hi-IN" : "en-US";
    utterance.rate = selectedLanguage === "hi" ? 0.9 : 0.95;
    if (voice) utterance.voice = voice;
    speechUtterance = utterance;

    utterance.onend = () => {
      if (speechUtterance !== utterance) return;
      if (index === segments.length - 1) {
        stopReading();
        return;
      }

      document.getElementById("speechWordMarker")?.classList.remove("visible");
      speechPauseTimer = window.setTimeout(() => {
        speechPauseTimer = null;
        speakSegment(index + 1);
      }, segments[index].pauseAfterMs);
    };
    utterance.onboundary = (event) => {
      if (speechUtterance === utterance) {
        highlightSpokenWord(utterance, event, textNodes, highlightCursor);
      }
    };
    utterance.onerror = (event) => {
      if (speechUtterance !== utterance) return;
      stopReading();
      if (event.error !== "canceled" && event.error !== "interrupted") {
        console.error("Speech synthesis failed:", event.error);
        window.alert(getLocalizedText("Read-aloud failed. Check whether a voice is available for this language."));
      }
    };
    window.speechSynthesis.speak(utterance);
  };

  speakSegment(0);
}

function readCurrentCase() {
  if (!("speechSynthesis" in window)) {
    window.alert(getLocalizedText("Read-aloud is not available in this browser."));
    return;
  }
  if (speechReading) {
    stopReading();
    return;
  }

  const titleElement = document.getElementById("caseTitle");
  const storyElement = document.getElementById("storyText");
  const clueElements = [...document.querySelectorAll(".found-clue")];
  const title = titleElement?.innerText || "";
  const story = storyElement?.innerText || "";
  const clueText = clueElements
    .map((element) => element.innerText)
    .join(". ");
  const segments = prepareSpeechSegments([title, story, clueText].filter(Boolean).join(". "));
  if (!segments.length) return;

  const button = document.getElementById("caseReadAloudBtn");
  startReading(segments, button, true, [titleElement, storyElement, ...clueElements]);
}

function readText(text, button, highlightElements = []) {
  if (!("speechSynthesis" in window)) {
    window.alert(getLocalizedText("Read-aloud is not available in this browser."));
    return;
  }

  const segments = prepareSpeechSegments(text);
  const fullText = segments.map((segment) => segment.text).join(" ");
  if (!fullText) return;
  if (speechReading && speechText === fullText) {
    stopReading();
    return;
  }

  startReading(segments, button, false, highlightElements);
}

async function loadCases() {
  try {
    const response = await fetch("translations/cases-en.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load translations/cases-en.json (${response.status})`);
    const jsonCases = await response.json();
    if (!Array.isArray(jsonCases) || jsonCases.length === 0) {
      throw new Error("translations/cases-en.json contains no cases");
    }
    cases = jsonCases;
  } catch (error) {
    console.warn("Using built-in case library:", error.message);
  }
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;
    totalScore = Number(saved.totalScore) || 0;
    caseResults = saved.caseResults || {};
    soundEnabled = saved.soundEnabled !== false;
    let removedUnansweredCases = false;
    for (const [index, result] of Object.entries(caseResults)) {
      if (result?.abandoned) {
        delete caseResults[index];
        removedUnansweredCases = true;
      }
    }
    if (removedUnansweredCases) saveProgress();
  } catch (_) {
    totalScore = 0;
    sessionStartScore = 0;
    sessionActive = false;
    caseResults = {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ totalScore, caseResults, soundEnabled }));
}

async function initGame() {
  loadProgress();
  await loadCases();
  await loadHindiLocale();
  activeIndices = cases.map((_, index) => index);
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
  selectedLanguage = requestedLanguage === "hi" ? "hi" : "en";
  const languageSelect = document.getElementById("languageSelect");
  languageSelect.onchange = () => setLanguagePreference(languageSelect.value);
  observeDynamicText();
  setLanguagePreference(selectedLanguage);
  detectiveName = sessionStorage.getItem("detectiveName") || "";
  if (detectiveName) {
    document.getElementById("nameModal").classList.add("hidden");
  } else {
    document.getElementById("detectiveName").focus();
  }
  updateWelcomeGreeting();
  document.getElementById("nameForm").onsubmit = (event) => {
    event.preventDefault();
    const input = document.getElementById("detectiveName");
    detectiveName = input.value.trim();
    if (!detectiveName) return;
    sessionStorage.setItem("detectiveName", detectiveName);
    document.getElementById("nameModal").classList.add("hidden");
    updateWelcomeGreeting();
  };
  document.getElementById("summaryAgainBtn").onclick = () => {
    document.getElementById("summaryModal").classList.add("hidden");
    startSession(pendingSessionSize);
  };
  document.getElementById("shareResultsBtn").onclick = shareSessionResults;
  document.getElementById("summaryCloseBtn").onclick = () => {
    document.getElementById("summaryModal").classList.add("hidden");
    caseFilter = "all";
    document.getElementById("caseFilter").value = caseFilter;
    if (allCasesAttempted()) {
      document.getElementById("caseView").classList.add("hidden");
      document.getElementById("welcomeView").classList.remove("hidden");
      renderWelcomeState();
    } else if (activeIndices.length > 0) {
      renderCaseList();
      openCase(activeIndices[0]);
    }
  };
  document.getElementById("summaryHomeBtn").onclick = () => {
    document.getElementById("summaryModal").classList.add("hidden");
    returnHome();
  };
  const closeHelp = () => document.getElementById("helpModal").classList.add("hidden");
  document.getElementById("helpBtn").onclick = () => document.getElementById("helpModal").classList.remove("hidden");
  document.getElementById("helpCloseBtn").onclick = closeHelp;
  document.getElementById("helpDoneBtn").onclick = closeHelp;
  document.getElementById("helpModal").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeHelp();
  });
  const feedbackModal = document.getElementById("feedbackModal");
  const closeFeedback = () => {
    feedbackModal.classList.add("hidden");
    document.body.style.overflow = "";
  };
  document.getElementById("feedbackBtn").onclick = () => {
    closeMobileMenu();
    feedbackModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    document.getElementById("feedbackCloseBtn").focus();
  };
  document.getElementById("feedbackCloseBtn").onclick = closeFeedback;
  feedbackModal.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeFeedback();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  const soundButton = document.getElementById("soundBtn");
  soundButton.classList.toggle("muted", !soundEnabled);
  localizeAttribute(soundButton, "aria-label", soundEnabled ? "Mute sound" : "Enable sound");
  localizeAttribute(soundButton, "title", soundEnabled ? "Mute sound" : "Enable sound");
  document.querySelector(".sound-action-label").textContent = getLocalizedText(soundEnabled ? "Sound on" : "Sound off");
  renderCaseList();
  updateScoreboard();
  renderWelcomeState();
  if (window.matchMedia("(max-width: 720px)").matches) setSidebarToggleState(false);
  else setDesktopSidebarState(false);

  const openFirstButton = document.getElementById("openFirstCaseBtn");
  if (openFirstButton) {
    openFirstButton.onclick = () => openCase(firstUnresolvedIndex());
  }
  document.getElementById("previousBtn").onclick = () => {
    const position = activeIndices.indexOf(currentCaseIndex);
    if (position > 0) openCase(activeIndices[position - 1]);
  };
  document.getElementById("nextBtn").onclick = () => {
    const position = activeIndices.indexOf(currentCaseIndex);
    if (position >= 0 && position < activeIndices.length - 1) {
      openCase(activeIndices[position + 1]);
    }
  };
  document.getElementById("nextCaseBtn").onclick = () => {
    if (sessionComplete()) showSessionSummary();
    else openCase(nextUnresolvedIndex());
  };
  document.getElementById("menuBtn").onclick = toggleMobileMenu;
  document.getElementById("homeBtn").onclick = returnHome;
  document.getElementById("sidebarCollapseBtn").onclick = () => {
    if (window.matchMedia("(max-width: 720px)").matches) closeMobileMenu();
    else collapseDesktopSidebar();
  };
  document.getElementById("sidebarExpandBtn").onclick = expandDesktopSidebar;
  document.getElementById("sidebarOverlay").onclick = toggleMobileMenu;
  document.getElementById("resetBtn").onclick = resetProgress;
  document.getElementById("soundBtn").onclick = toggleSound;
  document.getElementById("caseReadAloudBtn").onclick = readCurrentCase;
  document.getElementById("caseFilter").addEventListener("change", (event) => {
    caseFilter = event.target.value;
    renderCaseList();
  });
  document.querySelectorAll(".session-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const requestedSize = button.dataset.session === "all" ? "all" : Number(button.dataset.session);
      startSession(requestedSize);
    });
  });
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioContext = new AudioContext();
  }
  if (audioContext?.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, volume = 0.06, type = "sine") {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + startOffset;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playCaseSound() {
  playTone(280, 0, 0.08, 0.035, "triangle");
  playTone(420, 0.08, 0.12, 0.035, "triangle");
}

function playClueSound() {
  playTone(520, 0, 0.09, 0.035, "sine");
  playTone(680, 0.07, 0.12, 0.035, "sine");
}

function playSuccessSound() {
  playTone(523, 0, 0.15, 0.055, "triangle");
  playTone(659, 0.11, 0.15, 0.055, "triangle");
  playTone(784, 0.22, 0.28, 0.055, "triangle");
  playTone(1047, 0.34, 0.32, 0.04, "sine");
}

function playWrongSound() {
  playTone(180, 0, 0.18, 0.05, "triangle");
  playTone(145, 0.16, 0.28, 0.05, "triangle");
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const button = document.getElementById("soundBtn");
  button.classList.toggle("muted", !soundEnabled);
  localizeAttribute(button, "aria-label", soundEnabled ? "Mute sound" : "Enable sound");
  localizeAttribute(button, "title", soundEnabled ? "Mute sound" : "Enable sound");
  document.querySelector(".sound-action-label").textContent = getLocalizedText(soundEnabled ? "Sound on" : "Sound off");
  saveProgress();
  if (soundEnabled) playCaseSound();
}

async function createSessionShareCard({ correct, wrong, pointsEarned, wrongPenalties, resultCount, totalCaseCount, playUrl }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create a canvas for the results card");

  const colors = {
    ink: "#172033",
    muted: "#596171",
    gold: "#b28a43",
    paper: "#f4f1e7",
    white: "#fffdf7",
    border: "#ded7c9",
  };
  const font = selectedLanguage === "hi"
    ? '"Noto Sans Devanagari", "Kohinoor Devanagari", sans-serif'
    : '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const drawText = (text, x, y, maxWidth, size, weight, color, minimumSize = 14) => {
    let fittedSize = size;
    context.font = `${weight} ${fittedSize}px ${font}`;
    while (context.measureText(text).width > maxWidth && fittedSize > minimumSize) {
      fittedSize -= 2;
      context.font = `${weight} ${fittedSize}px ${font}`;
    }
    context.fillStyle = color;
    context.fillText(text, x, y, maxWidth);
  };
  const drawRoundedRect = (x, y, width, height, radius, fill, stroke = null) => {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + width - radius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + radius);
    context.lineTo(x + width, y + height - radius);
    context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    context.lineTo(x + radius, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = 2;
      context.stroke();
    }
  };

  context.fillStyle = colors.ink;
  context.fillRect(0, 0, canvas.width, canvas.height);
  drawRoundedRect(28, 28, 1144, 574, 26, colors.paper);
  drawRoundedRect(70, 61, 70, 70, 35, colors.ink);
  context.beginPath();
  context.arc(101, 91, 17, 0, Math.PI * 2);
  context.strokeStyle = "#d1ad68";
  context.lineWidth = 5;
  context.stroke();
  context.beginPath();
  context.moveTo(114, 105);
  context.lineTo(129, 120);
  context.strokeStyle = "#d1ad68";
  context.lineWidth = 6;
  context.lineCap = "round";
  context.stroke();

  context.textBaseline = "alphabetic";
  drawText(getLocalizedText("Case Bureau").toUpperCase(), 165, 88, 470, 21, 700, colors.gold);
  drawText(getLocalizedText("Detective Desk"), 165, 133, 650, 42, 700, colors.ink, 28);
  drawRoundedRect(890, 72, 240, 46, 23, colors.white, colors.border);
  context.font = `700 20px ${font}`;
  context.fillStyle = colors.muted;
  context.textAlign = "center";
  context.fillText(getLocalizedText("Case report"), 1010, 102, 210);
  context.textAlign = "left";
  context.beginPath();
  context.moveTo(70, 166);
  context.lineTo(1130, 166);
  context.strokeStyle = colors.border;
  context.lineWidth = 2;
  context.stroke();

  drawRoundedRect(70, 196, 420, 270, 18, colors.ink);
  drawText(getLocalizedText("Set score").toUpperCase(), 104, 242, 350, 24, 700, "#e5d3ab", 18);
  drawText(String(sessionScore), 104, 356, 350, 108, 700, colors.white, 58);
  drawText(getLocalizedText("points").toUpperCase(), 106, 402, 340, 22, 600, "#e5d3ab", 17);
  if (detectiveName) drawText(`${getLocalizedText("Detective")}: ${detectiveName}`, 106, 435, 340, 19, 500, colors.white, 14);

  drawRoundedRect(516, 196, 614, 270, 18, colors.white, colors.border);
  drawText(getLocalizedText("Solved correctly"), 554, 242, 220, 25, 600, colors.muted, 18);
  drawText(`${correct}/${resultCount}`, 554, 306, 220, 56, 700, colors.ink, 34);
  drawText(getLocalizedText("Wrong"), 824, 242, 230, 25, 600, colors.muted, 18);
  drawText(String(wrong), 824, 306, 230, 56, 700, "#9a4e47", 34);
  context.beginPath();
  context.moveTo(554, 329);
  context.lineTo(1092, 329);
  context.strokeStyle = colors.border;
  context.lineWidth = 2;
  context.stroke();
  drawText(`${getLocalizedText("Cases completed")}: ${resultCount}/${totalCaseCount}`, 554, 360, 540, 20, 700, colors.ink, 15);
  drawText(`${getLocalizedText("Detective rank")}: ${document.getElementById("rankName").textContent}`, 554, 393, 520, 20, 600, colors.ink, 15);
  drawText(`${getLocalizedText("Career score")}: ${totalScore}`, 554, 424, 520, 19, 600, colors.muted, 14);
  drawText(`${getLocalizedText("Points earned")} +${pointsEarned} · ${getLocalizedText("Wrong-answer penalties")} −${wrongPenalties}`, 554, 454, 540, 17, 600, colors.muted, 12);

  drawText(getLocalizedText("Can you beat my score? Join the investigation!"), 78, 505, 1040, 27, 700, colors.ink, 18);
  drawText(playUrl, 78, 548, 1040, 20, 600, "#8c6b31", 14);
  drawText(getLocalizedText("70 cases · clues · deductions"), 78, 577, 1040, 17, 600, colors.muted, 13);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not encode the results card image");
  return new File([blob], "detective-desk-results.png", { type: "image/png" });
}

async function shareSessionResults() {
  const results = activeIndices.map((index) => caseResults[index]).filter(Boolean);
  const correct = results.filter((result) => result.correct).length;
  const wrong = results.length - correct;
  const pointsEarned = results.reduce((sum, result) => sum + Math.max(0, Number(result.points) || 0), 0);
  const wrongPenalties = results.reduce((sum, result) => sum + Math.max(0, -(Number(result.points) || 0)), 0);
  const playUrl = new URL(selectedLanguage === "hi" ? "share/hindi.html" : "index.html", APP_BASE_URL).href;
  const lines = [
    `🕵️‍♀️ ${getLocalizedText("Detective Desk")}`,
    "━━━━━━━━━━━━━━━━━━",
    `📋 ${getLocalizedText("Case report")}`,
    "",
    detectiveName ? `👤 ${getLocalizedText("Detective")}: ${detectiveName}` : "",
    `⭐ ${getLocalizedText("Set score")}: ${sessionScore}`,
    `📈 ${getLocalizedText("Points earned")}: +${pointsEarned}`,
    `📉 ${getLocalizedText("Wrong-answer penalties")}: −${wrongPenalties}`,
    `✅ ${getLocalizedText("Solved correctly")}: ${correct}/${results.length}`,
    `📁 ${getLocalizedText("Cases completed")}: ${results.length}/${activeIndices.length}`,
    `❌ ${getLocalizedText("Wrong")}: ${wrong}`,
    `🏅 ${getLocalizedText("Detective rank")}: ${document.getElementById("rankName").textContent}`,
    `🌟 ${getLocalizedText("Career score")}: ${totalScore}`,
    "",
    `🔎 ${getLocalizedText("Can you beat my score? Join the investigation!")}`,
    `▶️ ${getLocalizedText("Play Detective Desk")}: ${playUrl}`,
  ].filter(Boolean);
  const shareData = {
    title: getLocalizedText("Detective Desk — Session results"),
    text: lines.join("\n"),
  };

  if (navigator.share) {
    if (navigator.canShare) {
      try {
        const shareCard = await createSessionShareCard({
          correct,
          wrong,
          pointsEarned,
          wrongPenalties,
          resultCount: results.length,
          totalCaseCount: activeIndices.length,
          playUrl,
        });
        if (navigator.canShare({ files: [shareCard] })) shareData.files = [shareCard];
      } catch (error) {
        console.warn("Could not prepare the results card; sharing text instead:", error);
      }
    }

    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.warn("Could not share the results card; falling back to text:", error);
    }
  }

  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable");
    await navigator.clipboard.writeText(shareData.text);
    window.alert(getLocalizedText("Results copied. Share them with a friend!"));
  } catch (error) {
    console.error("Could not copy session results:", error);
    window.prompt(getLocalizedText("Copy your results and share them with a friend:"), shareData.text);
  }
}

function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#c6a15b", "#47735b", "#a94a45", "#19253d", "#d9ca9d"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.className = "celebration";
    piece.style.left = `${45 + Math.random() * 10}%`;
    piece.style.top = `${42 + Math.random() * 8}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--confetti-x", `${(Math.random() - .5) * 320}px`);
    piece.style.animationDelay = `${Math.random() * .12}s`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function firstUnresolvedIndex() {
  const index = activeIndices.find((i) => !caseResults[i]);
  return index ?? activeIndices[0] ?? 0;
}

function nextUnresolvedIndex() {
  const position = activeIndices.indexOf(currentCaseIndex);
  for (let i = position + 1; i < activeIndices.length; i++) {
    const index = activeIndices[i];
    if (!caseResults[index]) return index;
  }
  for (const index of activeIndices) {
    if (!caseResults[index]) return index;
  }
  return activeIndices[0] ?? 0;
}

function allCasesAttempted() {
  return cases.length > 0 && cases.every((_, index) => Boolean(caseResults[index]));
}

function renderWelcomeState() {
  const complete = allCasesAttempted();
  document.getElementById("allCasesComplete").classList.toggle("hidden", !complete);
  document.querySelector(".session-options").classList.toggle("hidden", complete);
  document.getElementById("campaignLabel").textContent = `All ${cases.length} cases`;
}

function startSession(size) {
  if (allCasesAttempted()) {
    activeIndices = [];
    document.getElementById("welcomeView").classList.remove("hidden");
    document.getElementById("caseView").classList.add("hidden");
    renderWelcomeState();
    return;
  }

  window.clearTimeout(sidebarCollapseTimer);
  sidebarCollapseTimer = null;
  pendingSessionSize = size;
  sessionScore = 0;
  sessionStartScore = totalScore;
  sessionActive = true;
  const requestedSize = size === "all" ? cases.length : size;
  const unresolved = cases.map((_, index) => index).filter((index) => !caseResults[index]);
  const availableCases = shuffle(unresolved);
  activeIndices = availableCases.slice(0, Math.min(requestedSize, unresolved.length));
  caseFilter = "all";
  document.getElementById("caseFilter").value = caseFilter;
  renderCaseList();
  updateScoreboard();
  updateSessionScore();
  openCase(firstUnresolvedIndex());
  if (size === 5 || size === 10) {
    window.clearTimeout(sidebarCollapseTimer);
    sidebarCollapseTimer = window.setTimeout(collapseDesktopSidebar, 3000);
  }
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function renderCaseList() {
  const selector = document.getElementById("caseSelector");
  selector.innerHTML = "";
  const visibleIndices = activeIndices.filter((index) => {
    const result = caseResults[index];
    if (caseFilter === "unsolved") return !result;
    if (caseFilter === "correct") return result?.correct === true;
    if (caseFilter === "incorrect") return result?.correct === false;
    return true;
  });
  if (visibleIndices.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "case-list-empty";
    emptyMessage.textContent = caseFilter === "all"
      ? "No cases in this set."
      : "No cases match this filter.";
    selector.appendChild(emptyMessage);
    return;
  }
  visibleIndices.forEach((index) => {
    const gameCase = getLocalizedCase(cases[index]);
    const result = caseResults[index];
    const stateLabel = !result ? "Unplayed" : (result.correct ? "Solved correctly" : "Solved incorrectly");
    const localizedStateLabel = getLocalizedText(stateLabel);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "case-nav-item";
    button.classList.toggle("active", index === currentCaseIndex);
    button.setAttribute("aria-label", `${gameCase.title} — ${localizedStateLabel}`);
    button.title = `${gameCase.title} — ${localizedStateLabel}`;
    button.innerHTML = `
      <span class="case-nav-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="case-nav-title">${gameCase.title}</span>
      <span class="case-nav-state ${result ? (result.correct ? "solved" : "failed") : ""}"></span>
    `;
    button.onclick = () => openCase(index);
    selector.appendChild(button);
  });
}

function openCase(index, options = {}) {
  if (!Number.isInteger(index) || index < 0 || index >= cases.length) {
    console.warn("Cannot open invalid case:", index);
    return;
  }
  const { preserveClueProgress = false, quiet = false } = options;
  const previousClues = foundClues;
  stopReading();
  if (!quiet) playCaseSound();
  currentCaseIndex = index;
  const gameCase = cases[index];
  const displayCase = getLocalizedCase(gameCase);
  foundClues = preserveClueProgress ? previousClues : {};

  const saved = caseResults[index];
  caseFinished = Boolean(saved);

  document.getElementById("welcomeView").classList.add("hidden");
  document.getElementById("caseView").classList.remove("hidden");
  document.getElementById("caseNumber").textContent =
    getLocalizedText(`CASE ${String(index + 1).padStart(2, "0")}`);
  document.getElementById("caseTitle").textContent = displayCase.title;
  document.getElementById("storyText").textContent = displayCase.description;

  const difficulty = document.getElementById("caseDifficulty");
  difficulty.textContent = getLocalizedText(gameCase.difficulty);
  difficulty.className = `difficulty ${gameCase.difficulty.toLowerCase()}`;
  document.getElementById("caseStatus").textContent = getLocalizedText(
    saved ? (saved.correct ? "Solved" : "Closed") : "Open"
  );
  document.getElementById("caseStatus").className = `status ${saved ? (saved.correct ? "solved" : "failed") : ""}`;

  const position = activeIndices.indexOf(index);
  document.getElementById("previousBtn").disabled = position <= 0;
  document.getElementById("nextBtn").disabled = position === activeIndices.length - 1;

  renderClues(gameCase, displayCase);
  renderSuspects(gameCase, displayCase);
  renderResult(saved);
  updateCaseScore(saved);
  renderCaseList();
  closeMobileMenu();
  if (!quiet) window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderClues(gameCase, displayCase = getLocalizedCase(gameCase)) {
  const clueButtons = document.getElementById("clueButtons");
  const foundDiv = document.getElementById("foundClues");
  clueButtons.innerHTML = "";
  foundDiv.innerHTML = "";

  gameCase.clues.forEach((clue, index) => {
    const displayClue = displayCase.clues[index] || clue;
    const option = document.createElement("div");
    option.className = "clue-option";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clue-btn";
    button.textContent = displayClue.name;
    button.title = "Inspect this clue. It adds 20 bonus points if your accusation is correct.";
    button.onclick = () => revealClue(clue, button, displayClue);
    if (caseFinished || foundClues[clue.name]) {
      button.disabled = true;
      button.classList.add("examined");
    }
    const readButton = document.createElement("button");
    readButton.type = "button";
    readButton.className = "clue-option-read-btn";
    localizeAttribute(readButton, "aria-label", "Read clue aloud");
    localizeAttribute(readButton, "title", "Read clue aloud");
    readButton.setAttribute("aria-pressed", "false");
    readButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
    readButton.onclick = (event) => {
      event.stopPropagation();
      readText(displayClue.name, readButton, [button]);
    };
    option.append(button, readButton);
    clueButtons.appendChild(option);
  });
  gameCase.clues.forEach((clue, index) => {
    if (foundClues[clue.name]) appendFoundClue(displayCase.clues[index] || clue);
  });
  if (!Object.keys(foundClues).length) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = getLocalizedText("No evidence examined yet.");
    foundDiv.appendChild(emptyState);
  }
  document.getElementById("evidenceCount").textContent =
    getLocalizedText(`${Object.keys(foundClues).length} / ${gameCase.clues.length} examined`);
}

function revealClue(clue, button, displayClue = clue) {
  if (caseFinished || foundClues[clue.name]) return;
  playClueSound();
  foundClues[clue.name] = clue.detail;
  button.classList.add("examined");
  button.disabled = true;

  const foundDiv = document.getElementById("foundClues");
  if (Object.keys(foundClues).length === 1) foundDiv.innerHTML = "";
  appendFoundClue(displayClue);

  const count = Object.keys(foundClues).length;
  document.getElementById("evidenceCount").textContent =
    getLocalizedText(`${count} / ${cases[currentCaseIndex].clues.length} examined`);
  updateCaseScore();
}

function appendFoundClue(displayClue) {
  const entry = document.createElement("div");
  entry.className = "found-clue";
  const name = document.createElement("strong");
  name.textContent = displayClue.name;
  const detail = document.createElement("span");
  detail.className = "found-clue-detail";
  detail.textContent = displayClue.detail;
  const copy = document.createElement("div");
  copy.className = "found-clue-copy";
  copy.append(name, document.createElement("br"), detail);
  const readButton = document.createElement("button");
  readButton.type = "button";
  readButton.className = "clue-read-btn";
  localizeAttribute(readButton, "aria-label", `Read ${displayClue.name} clue aloud`);
  localizeAttribute(readButton, "title", "Read clue aloud");
  readButton.setAttribute("aria-pressed", "false");
  readButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  readButton.onclick = () => {
    const text = `${name.textContent}. ${detail.textContent}`;
    readText(text, readButton, [name, detail]);
  };
  entry.append(copy, readButton);
  document.getElementById("foundClues").appendChild(entry);
}

function renderSuspects(gameCase, displayCase = getLocalizedCase(gameCase)) {
  const suspectButtons = document.getElementById("suspectButtons");
  suspectButtons.innerHTML = "";
  gameCase.suspects.forEach((suspect, index) => {
    const displaySuspect = displayCase.suspects[index] || suspect;
    const row = document.createElement("div");
    row.className = "suspect-option";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suspect-btn";
    button.textContent = displaySuspect;
    button.title = "Make your one accusation for this case. A wrong accusation costs 50 points.";
    button.onclick = () => accuseSuspect(suspect);
    if (caseFinished) button.disabled = true;
    const readButton = document.createElement("button");
    readButton.type = "button";
    readButton.className = "suspect-read-btn";
    localizeAttribute(readButton, "aria-label", `Read ${displaySuspect} aloud`);
    localizeAttribute(readButton, "title", "Read suspect aloud");
    readButton.setAttribute("aria-pressed", "false");
    readButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
    readButton.onclick = (event) => {
      event.stopPropagation();
      readText(button.innerText, readButton, [button]);
    };
    row.append(button, readButton);
    suspectButtons.appendChild(row);
  });
}

function accuseSuspect(suspect) {
  if (caseFinished) return;
  const gameCase = cases[currentCaseIndex];
  const correct = suspect === gameCase.culprit;
  const clueCount = Object.keys(foundClues).length;
  const base = basePointsFor(gameCase.difficulty);
  const clueBonus = correct ? clueCount * 20 : 0;
  const points = correct ? base + clueBonus : -50;
  totalScore = Math.max(0, totalScore + points);
  sessionScore = Math.max(0, sessionScore + points);

  const result = { correct, suspect, points, basePoints: correct ? base : 0, clueBonus, clueCount };
  caseResults[currentCaseIndex] = result;
  caseFinished = true;
  updateCaseScore(result);
  updateSessionScore();
  if (correct) {
    playSuccessSound();
    celebrate();
  } else {
    playWrongSound();
  }
  saveProgress();
  renderResult(result);
  updateScoreboard();
  renderCaseList();

  const status = document.getElementById("caseStatus");
  status.textContent = correct ? "Solved" : "Closed";
  status.className = `status ${correct ? "solved" : "failed"}`;

  document.querySelectorAll(".clue-btn, .suspect-btn").forEach((button) => {
    button.disabled = true;
  });

  if (sessionComplete()) {
    document.getElementById("nextCaseBtn").textContent = "View session analysis →";
    window.setTimeout(showSessionSummary, 650);
  }
}

function sessionComplete() {
  return activeIndices.length > 0 &&
    activeIndices.every((index) => Boolean(caseResults[index]));
}

function showSessionSummary() {
  const results = activeIndices.map((index) => ({
    index,
    title: getLocalizedCase(cases[index]).title,
    ...caseResults[index]
  }));
  const correct = results.filter((result) => result.correct).length;
  const wrong = results.filter((result) => !result.correct).length;
  const allCorrect = results.length > 0 && correct === results.length;
  const allWrong = results.length > 0 && wrong === results.length;
  const completedSetScore = sessionScore;
  const completedAllCases = allCasesAttempted();

  const summaryTitle =
    completedAllCases
      ? "Every case file is closed!"
      : allCorrect
      ? "Brilliant work!"
      : allWrong
        ? "Keep investigating"
        : "Good effort!";
  const summaryTitleElement = document.getElementById("summaryTitle");
  summaryTitleElement.replaceChildren(document.createTextNode(summaryTitle));
  if (detectiveName) {
    const nameElement = document.createElement("span");
    nameElement.className = "notranslate";
    nameElement.textContent = `, ${detectiveName}`;
    summaryTitleElement.append(nameElement);
  }
  document.getElementById("summaryMessage").textContent =
    completedAllCases
      ? (correct === cases.length
        ? `You’ve solved all ${cases.length} cases! We hope you enjoyed the mysteries—please check back when we add more cases.`
        : `You’ve attempted all ${cases.length} cases. Please check back when we add more mysteries. We hope you enjoyed playing!`)
      : allCorrect
      ? "Every accusation was supported by the evidence. You solved the whole session!"
      : correct >= results.length / 2
        ? "You found the culprit in most cases. Review the missed cases and your clues will become sharper."
        : "The bureau sees progress, Detective. Re-examine motive and timeline, then try a fresh set.";
  document.getElementById("summaryIcon").textContent =
    allCorrect ? "★" : (allWrong ? "◆" : "✓");
  document.getElementById("summaryScore").textContent = completedSetScore;
  document.getElementById("summaryCorrect").textContent = correct;
  document.getElementById("summaryWrong").textContent = wrong;
  document.getElementById("summaryCases").innerHTML = results.map((result) =>
    `<div class="summary-case"><span>${result.title}</span><strong class="${result.correct ? "correct-label" : "wrong-label"}">${result.correct ? `✓ Correct · +${result.points}` : "× Wrong · −50"}</strong></div>`
  ).join("");
  document.getElementById("summaryAgainBtn").classList.toggle("hidden", completedAllCases);
  document.getElementById("summaryHomeBtn").classList.toggle("hidden", completedAllCases);
  document.getElementById("summaryCloseBtn").textContent = completedAllCases
    ? "Return to bureau"
    : "View completed cases";
  document.getElementById("summaryModal").classList.remove("hidden");
  playTone(correct === results.length ? 880 : 330, 0, .22, .055, "triangle");
}

function renderResult(saved) {
  const section = document.getElementById("resultSection");
  if (!saved) {
    section.className = "result-card hidden";
    document.getElementById("resultReadBtn").classList.add("hidden");
    return;
  }

  const gameCase = getLocalizedCase(cases[currentCaseIndex]);
  section.className = `result-card ${saved.correct ? "correct" : "wrong"}`;
  section.classList.remove("hidden");
  document.getElementById("resultIcon").textContent = saved.correct ? "✓" : "×";
  document.getElementById("resultTitle").textContent =
    getLocalizedText(saved.correct ? "Case solved" : "Incorrect accusation");
  const culpritSentence = getLocalizedText(
    `${saved.correct ? "The evidence points to" : "The real culprit is"} ${gameCase.culprit}.`
  );
  const resultDetails = saved.correct
    ? getLocalizedText(
      `You earned ${saved.points} points (${saved.basePoints ?? basePointsFor(gameCase.difficulty)} base + ${saved.clueBonus ?? saved.clueCount * 20} clue bonus; ${saved.clueCount} clues examined).`
    )
    : getLocalizedText(`You lost 50 points. ${gameCase.insight}`);
  const resultContent = document.getElementById("result");
  const culpritLine = document.createElement("strong");
  culpritLine.textContent = culpritSentence;
  const reason = document.createTextNode(` ${gameCase.reason}`);
  const details = document.createElement("em");
  details.textContent = resultDetails;
  resultContent.replaceChildren(culpritLine, reason, document.createElement("br"), details);
  const resultReadButton = document.getElementById("resultReadBtn");
  resultReadButton.classList.remove("hidden");
  resultReadButton.onclick = () => {
    const title = document.getElementById("resultTitle");
    const answer = document.getElementById("result");
    readText(`${title.innerText}. ${answer.innerText}`, resultReadButton, [title, answer]);
  };
  const nextCaseButton = document.getElementById("nextCaseBtn");
  const nextCaseLabel = sessionComplete()
    ? "View session analysis →"
    : (nextUnresolvedIndex() === currentCaseIndex ? "Review next case →" : "Next unresolved case →");
  nextCaseButton.textContent = getLocalizedText(nextCaseLabel);
  nextCaseButton.title = getLocalizedText(sessionComplete()
    ? "See your set score and case results"
    : "Continue to the next unresolved case");
}

function basePointsFor(difficulty) {
  return { Easy: 100, Medium: 200, Hard: 300 }[difficulty];
}

function updateCaseScore(result = null) {
  const gameCase = cases[currentCaseIndex];
  if (!gameCase) return;

  const basePoints = basePointsFor(gameCase.difficulty);
  const clueCount = Object.keys(foundClues).length;
  const clueBonus = clueCount * 20;
  const label = document.getElementById("caseScoreLabel");
  const total = document.getElementById("caseScoreTotal");
  const breakdown = document.getElementById("caseScoreBreakdown");

  if (result) {
    label.textContent = getLocalizedText(result.correct ? "Earned this case" : "Case result");
    total.textContent = getLocalizedText(result.correct ? `+${result.points} pts` : "−50 pts");
    breakdown.textContent = getLocalizedText(result.correct
      ? `Base ${result.basePoints ?? basePoints} · Clue bonus +${result.clueBonus ?? result.clueCount * 20}`
      : "Wrong accusation");
    return;
  }

  label.textContent = getLocalizedText("If correct");
  total.textContent = getLocalizedText(`${basePoints + clueBonus} pts`);
  breakdown.textContent = getLocalizedText(`Base ${basePoints} · Clue bonus +${clueBonus}`);
}

function updateScoreboard() {
  const attempted = activeIndices.filter((index) => Boolean(caseResults[index])).length;
  const displayedScore = sessionActive && !sessionComplete() ? sessionStartScore : totalScore;
  document.getElementById("totalScore").textContent = displayedScore;
  document.getElementById("progressText").textContent = `${attempted} / ${activeIndices.length}`;
  document.getElementById("progressBar").style.width = `${activeIndices.length ? (attempted / activeIndices.length) * 100 : 0}%`;

  let rank = "Rookie";
  if (displayedScore >= 12000) rank = "Master Detective";
  else if (displayedScore >= 8000) rank = "Senior Investigator";
  else if (displayedScore >= 5000) rank = "Lead Detective";
  else if (displayedScore >= 3000) rank = "Senior Field Agent";
  else if (displayedScore >= 1500) rank = "Detective";
  else if (displayedScore >= 500) rank = "Field Agent";
  document.getElementById("rankName").dataset.rankKey = rank;
  updateRankLanguage();
}

function updateSessionScore() {
  const scoredCases = activeIndices.filter((index) => Boolean(caseResults[index])).length;
  const sign = sessionScore > 0 ? "+" : sessionScore < 0 ? "−" : "";

  document.getElementById("sessionScoreLabel").textContent =
    sessionComplete() ? "Set total" : "Set score so far";
  document.getElementById("sessionScoreTotal").textContent = `${sign}${Math.abs(sessionScore)} pts`;
  document.getElementById("sessionScoreProgress").textContent =
    `${scoredCases} / ${activeIndices.length} cases attempted`;
}

function toggleMobileMenu() {
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const isOpen = sidebar.classList.toggle("open");
  overlay.classList.toggle("open", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
  setSidebarToggleState(isOpen);
}

function expandDesktopSidebar() {
  window.clearTimeout(sidebarCollapseTimer);
  sidebarCollapseTimer = null;
  document.querySelector(".app-shell").classList.remove("sidebar-collapsed");
  setDesktopSidebarState(false);
}

function collapseDesktopSidebar() {
  window.clearTimeout(sidebarCollapseTimer);
  sidebarCollapseTimer = null;
  if (window.matchMedia("(max-width: 720px)").matches) return;
  document.querySelector(".app-shell").classList.add("sidebar-collapsed");
  setDesktopSidebarState(true);
}

function setDesktopSidebarState(collapsed) {
  const collapseButton = document.getElementById("sidebarCollapseBtn");
  const expandButton = document.getElementById("sidebarExpandBtn");
  collapseButton.setAttribute("aria-expanded", String(!collapsed));
  const label = collapsed ? "Case sidebar collapsed" : "Collapse case sidebar";
  localizeAttribute(collapseButton, "aria-label", label);
  localizeAttribute(collapseButton, "title", label);
  expandButton.setAttribute("aria-expanded", String(collapsed));
}

function setSidebarToggleState(expanded) {
  const button = document.getElementById("menuBtn");
  const label = expanded ? "Close case menu" : "Open case menu";
  button.setAttribute("aria-expanded", String(expanded));
  localizeAttribute(button, "aria-label", label);
  localizeAttribute(button, "title", label);
  const closeButton = document.getElementById("sidebarCollapseBtn");
  closeButton.setAttribute("aria-expanded", String(expanded));
  localizeAttribute(closeButton, "aria-label", "Close case menu");
  localizeAttribute(closeButton, "title", "Close case menu");
}

function returnHome() {
  stopReading();
  const caseView = document.getElementById("caseView");
  if (!caseView.classList.contains("hidden") && currentCaseIndex >= 0 && !caseFinished) {
    const confirmation =
      "End this set and return home? You haven’t made an accusation, so this case can appear again in a future set. Cases with revealed answers won’t repeat; your clue progress will reset.";
    if (!window.confirm(getLocalizedText(confirmation))) return;
  }

  sessionActive = false;
  caseFilter = "all";
  document.getElementById("caseFilter").value = caseFilter;
  document.getElementById("summaryModal").classList.add("hidden");
  caseView.classList.add("hidden");
  document.getElementById("welcomeView").classList.remove("hidden");
  renderCaseList();
  updateScoreboard();
  renderWelcomeState();
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeMobileMenu() {
  document.querySelector(".sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");
  document.body.style.overflow = "";
  if (window.matchMedia("(max-width: 720px)").matches) setSidebarToggleState(false);
}

function resetProgress() {
  const confirmation =
    "Start a fresh session? This clears your career score and all case progress. Your detective name will stay, and future sets will use random cases.";
  if (!window.confirm(getLocalizedText(confirmation))) return;
  stopReading();
  localStorage.removeItem(STORAGE_KEY);
  totalScore = 0;
  sessionScore = 0;
  caseResults = {};
  currentCaseIndex = -1;
  foundClues = {};
  caseFinished = false;
  sessionStartScore = 0;
  sessionActive = false;
  caseFilter = "all";
  document.getElementById("caseFilter").value = caseFilter;
  window.clearTimeout(sidebarCollapseTimer);
  sidebarCollapseTimer = null;
  document.querySelector(".app-shell").classList.remove("sidebar-collapsed");
  setDesktopSidebarState(false);
  activeIndices = cases.map((_, index) => index);
  saveProgress();
  document.getElementById("caseView").classList.add("hidden");
  document.getElementById("welcomeView").classList.remove("hidden");
  renderCaseList();
  updateScoreboard();
  renderWelcomeState();
  closeMobileMenu();
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileMenu();
  if (event.key === "Escape") document.getElementById("helpModal").classList.add("hidden");
  if (event.key === "Escape") {
    document.getElementById("feedbackModal").classList.add("hidden");
    document.body.style.overflow = "";
  }
});

window.onload = initGame;
