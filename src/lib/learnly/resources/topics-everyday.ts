import { topics, type AgeTopics } from "./topic-model";

export const socialTopics: AgeTopics = {
  "1-2": topics(`
My familiar people | Recognise a familiar caregiver; Respond to a familiar name; Point to a family photograph | visual,match,story
Places at home | Recognise a familiar room; Match an object to its usual place; Notice a daily place change | visual,match
Daily routines | Anticipate a familiar routine; Notice mealtime cues; Join a simple greeting | visual,story
People who help me | Recognise a caregiver helping; Accept support with a familiar task; Notice helping actions in pictures | visual,story
Sharing spaces | Notice another person's turn; Play alongside a familiar person; Return a large toy with support | story
Belonging and feelings | Recognise familiar faces; Notice a happy expression; Seek a trusted adult for comfort | visual,match,story
`),
  "2-3": topics(`
My family and friends | Name familiar people; Match names to photographs; Describe a familiar shared activity | visual,match,story
Home and neighbourhood | Recognise nearby places; Match a place to a daily activity; Name a familiar route landmark | visual,match
Community helpers | Identify a familiar helper; Match a helper to a safe tool picture; Explain who to ask for help | visual,match,story
Daily sequence | Order two routine pictures; Recognise before and after; Describe a familiar part of the day | visual,match
Celebrations around me | Notice a family celebration; Describe music or clothes in pictures; Recognise that families celebrate differently | visual,story
Taking turns together | Notice whose turn it is; Ask for a turn with support; Return shared materials | story
`),
  "3-5": topics(`
Families and communities | Describe different family roles; Recognise varied family structures; Identify people who provide care | visual,match,story
Neighbourhood places | Match places to their uses; Describe a familiar journey; Identify safe places to seek help | visual,match
Maps of familiar spaces | Locate a room on a picture map; Follow a simple route; Use beside and near | visual,match
Past and present routines | Compare baby and current photographs; Order familiar events; Use yesterday and today | visual,story
Needs and wants | Identify basic needs; Sort familiar needs and wants with support; Explain a simple choice | visual,match
Shared rules and fairness | Describe a turn-taking rule; Recognise an unfair example; Suggest a kind response | story
`),
  "5-8": topics(`
Local community roles | Explain public-service roles; Compare goods and services; Describe how helpers work together | match,story
Maps and directions | Use basic map symbols; Follow compass directions; Draw a map with a key | visual,match
Local history | Order events on a simple timeline; Compare old and new photographs; Ask questions about a source | visual,story,project
Culture and traditions | Compare everyday traditions respectfully; Distinguish shared and different customs; Describe a family story | visual,story
Rights and responsibilities | Identify classroom responsibilities; Explain why rules protect people; Suggest a fair shared rule | story,project
Resources and environment | Identify local natural resources; Describe reducing waste; Link a resource to its use | visual,investigate,project
`),
  "8-10": topics(`
Regions and landscapes | Locate major landforms on maps; Compare coastal and inland regions; Explain how landscape affects daily life | visual,match
Historical evidence | Distinguish primary and secondary sources; Order events chronologically; Compare accounts of an event | story,project
Local government | Describe local public services; Identify civic responsibilities; Explain community decision-making | story,project
Trade and livelihoods | Trace a product from source to buyer; Compare occupations; Distinguish goods and services | visual,match,story
Migration and communities | Describe reasons people move; Read a simple migration map; Discuss belonging respectfully | visual,story
Water and shared resources | Map local water uses; Compare needs of different users; Propose a conservation action | investigate,project
`),
  "10-12": topics(`
Civilisations and change | Compare settlement features; Interpret artefact evidence; Explain continuity and change | visual,story,project
Geography and climate | Read climate graphs; Link climate to livelihoods; Compare physical and human geography | visual,investigate
Democracy and institutions | Explain representation; Distinguish roles of institutions; Evaluate a simple civic decision | story,project
Economy and exchange | Describe supply chains; Distinguish needs from scarce resources; Explain opportunity cost with examples | story,project
Source reliability | Identify an author's viewpoint; Corroborate a historical claim; Separate evidence from interpretation | story,project
Population and settlement | Read population maps; Explain settlement factors; Compare urban and rural challenges | visual,investigate
`),
  "12-15": topics(`
Historical causation | Distinguish short- and long-term causes; Compare interpretations; Support a causal argument with sources | story,project
Constitution and citizenship | Explain rights and duties; Analyse institutional checks; Evaluate participation in civic life | story,project
Economic systems | Compare market and public provision; Interpret inflation data; Explain trade-offs in economic policy | investigate,project
Human geography | Analyse population pyramids; Explain urbanisation patterns; Evaluate migration evidence | visual,investigate
Colonialism and resistance | Compare perspectives in sources; Explain economic and social effects; Analyse forms of resistance | story,project
Sustainability and development | Compare development indicators; Evaluate environmental trade-offs; Assess a local policy proposal | investigate,project
`),
  "15+": topics(`
Historiography | Compare historical schools of interpretation; Critique source selection; Build a qualified historical argument | story,project
Political institutions | Compare governance systems; Evaluate accountability mechanisms; Analyse a policy using evidence | project
Development economics | Interpret inequality indicators; Assess policy trade-offs; Distinguish correlation from causation in development data | investigate,project
Geopolitics | Analyse competing interests; Interpret territorial and resource maps; Evaluate multiple perspectives | visual,project
Social research methods | Design an ethical survey; Recognise sampling bias; Evaluate qualitative and quantitative evidence | investigate,project
Global sustainability | Compare climate-policy instruments; Evaluate intergenerational trade-offs; Synthesize evidence for a policy brief | investigate,project
`),
};

export const creativeTopics: AgeTopics = {
  "1-2": topics(`
Exploring marks | Make broad marks with adult-safe tools; Notice a mark's direction; Repeat a favourite movement | visual
Colour noticing | Point to a familiar colour; Match two colour pictures; Notice colour in surroundings | visual,match
Texture pictures | Look at textured images; Feel adult-checked large materials; Notice smooth and rough surfaces | visual,match
Music and rhythm | Move to a slow beat; Join a clapping turn; Notice music starting and stopping | story
Movement expression | Copy a simple gesture; Move arms to a song; Express excitement through movement | story
Picture play | Point to a favourite picture; Notice a pictured face; Choose between two large images | visual,match,story
`),
  "2-3": topics(`
Lines and marks | Make vertical and curved marks; Try broad safe tools; Describe a favourite mark by pointing | visual
Colour exploration | Name familiar colours; Match colour cards; Notice colours combining in adult-guided painting | visual,match
Large-paper collage | Choose large adult-prepared paper shapes; Arrange shapes on a page; Notice overlapping pieces | visual
Beat and sound | Clap a repeated beat; Compare two safe sounds; Start and stop with a musical cue | story
Pretend characters | Copy a familiar character action; Use a gesture in pretend play; Take a short dramatic turn | story
Patterned movement | Repeat a two-action sequence; Move at two speeds; Copy a simple dance gesture | story,match
`),
  "3-5": topics(`
Shape pictures | Combine basic shapes in a drawing; Describe the shape choices; Add details to a picture | visual,match
Colour mixing | Predict a simple colour mixture; Observe adult-guided mixing; Compare warm and cool colour examples | visual,investigate
Lines and textures | Draw different line types; Make safe texture rubbings with support; Choose marks for a surface | visual
Collage composition | Arrange large paper pieces; Explore overlap and spacing; Explain a picture choice | visual
Rhythm patterns | Clap a repeated pattern; Copy a short rhythm; Create a simple sound sequence | match,story
Story drama | Act a familiar story moment; Use voice for a character; Take turns in a short scene | story
`),
  "5-8": topics(`
Observational drawing | Notice outlines and proportions; Add observed details; Compare a drawing to its subject | visual
Colour and mood | Mix secondary colours; Choose a palette for a feeling; Explain a colour choice | visual,investigate
Pattern and print | Design a repeating motif; Predict a repeated print layout; Compare positive and negative shapes | visual,match
Composition and collage | Arrange a focal point; Balance shapes on a page; Revise spacing and overlap | visual,project
Music and notation | Recognise beat and rhythm; Read simple rhythm symbols; Compose a short rhythm pattern | match,story
Character and performance | Use gesture and expression; Sequence a short scene; Respond to another performer's cue | story,project
`),
  "8-10": topics(`
Form and shading | Identify a light source; Use tonal steps; Suggest volume with shading | visual
Colour relationships | Compare complementary colours; Create a limited palette; Explain contrast in an artwork | visual,match
Design and symbols | Design a symbol for a purpose; Simplify a visual message; Compare clarity of alternatives | visual,project
Art and context | Describe materials and techniques; Connect an artwork to its context; Compare two artistic choices | visual,story
Melody and structure | Notice repeated melodic phrases; Identify a simple musical form; Compose a short pattern | match,story
Drama and dialogue | Develop a character's intention; Use dialogue to advance a scene; Reflect on performance choices | story,project
`),
  "10-12": topics(`
Perspective and space | Use a horizon line; Draw one-point perspective; Compare foreground and background | visual
Visual storytelling | Sequence a storyboard; Select framing for a scene; Explain how images guide attention | visual,story,project
Typography and layout | Compare type hierarchy; Align elements consistently; Design a readable poster | visual,project
Art interpretation | Support an interpretation with visual evidence; Compare technique and meaning; Relate work to context | visual,story
Musical composition | Build repeated and contrasting sections; Plan rhythm and dynamics; Explain a compositional choice | story,project
Theatre techniques | Use space purposefully; Shape a scene's pacing; Evaluate voice and movement choices | story,project
`),
  "12-15": topics(`
Visual analysis | Analyse composition and symbolism; Evaluate material choices; Compare contrasting interpretations | visual,story
Design process | Research an audience's needs; Develop and compare concepts; Revise using specific feedback | visual,project
Photography and framing | Analyse angle and perspective; Plan a photo sequence; Evaluate ethical representation | visual,story,project
Art movements | Compare stylistic features; Connect art to historical context; Critique claims about artistic influence | visual,story
Music arrangement | Compare texture and instrumentation; Develop a motif; Justify structural choices | story,project
Script and performance | Develop dramatic conflict; Revise dialogue for subtext; Evaluate rehearsal feedback | story,project
`),
  "15+": topics(`
Creative portfolio | Curate work for a purpose; Document creative development; Evaluate work against stated intentions | visual,project
Critical art practice | Analyse representation and power; Evaluate cultural appropriation concerns; Support a contextual critique | visual,story,project
Design research | Formulate a design brief; Test prototypes with users ethically; Justify revisions with evidence | visual,investigate,project
Film and visual narrative | Analyse editing and montage; Develop a shot plan; Evaluate how framing constructs meaning | visual,story,project
Music analysis and composition | Analyse harmonic and rhythmic structure; Develop a coherent composition; Explain stylistic influences | story,project
Performance and direction | Interpret a script's ambiguity; Plan blocking and pacing; Critique audience impact with evidence | story,project
`),
};

export const lifeTopics: AgeTopics = {
  "1-2": topics(`
Supported mealtimes | Recognise a mealtime routine; Practise holding an age-safe cup with support; Signal more or finished | visual,story
Handwashing routine | Offer hands for washing; Notice water and drying steps; Copy a caregiver's gesture | visual,story
Getting dressed together | Offer an arm or foot; Recognise familiar clothing; Participate in one dressing step | visual,match
Putting toys away | Place a large toy in a basket; Match a toy to its storage picture; Join a tidy-up routine | visual,match
Communicating needs | Signal help; Indicate discomfort; Seek a trusted caregiver | story
Calm transitions | Notice a familiar transition cue; Join a comforting routine; Choose a familiar comfort object | story
`),
  "2-3": topics(`
Personal care routines | Sequence handwashing pictures; Practise drying hands with support; Recognise a hygiene cue | visual,match
Dressing choices | Match clothing to a body part; Choose between two suitable items; Practise a supported dressing step | visual,match
Snack routines | Recognise mealtime steps; Carry an age-safe item with support; Signal finished politely | visual,story
Tidying and sorting | Sort large toys into baskets; Match objects to storage labels; Finish a short tidy-up task | visual,match
Naming feelings | Recognise happy and sad pictures; Name a feeling with support; Ask a trusted adult for comfort | visual,story
Asking for help | Use a help word or gesture; Identify a trusted adult; Practise a simple request | story
`),
  "3-5": topics(`
Daily independence | Sequence dressing steps; Organise familiar belongings; Check a simple picture routine | visual,match
Hygiene and care | Explain handwashing steps; Identify personal care items; Follow a supported care routine | visual,match
Feelings and calming | Name common feelings; Choose a calming strategy with support; Explain when to ask for help | visual,story
Safe choices | Recognise a trusted adult; Distinguish safe and unsafe pictured situations; Practise asking before touching unknown items | visual,story
Working together | Ask for a turn; Share a simple task; Use a kind problem-solving phrase | story
Food and routines | Sort familiar food groups; Sequence adult-supported snack steps; Explain basic table routines | visual,match
`),
  "5-8": topics(`
Planning my day | Read a simple routine chart; Order tasks by time; Check completed steps | visual,match
Personal safety | Identify trusted help; Explain safe road-crossing steps with an adult; Practise saying no to unsafe requests | story
Managing belongings | Make a packing checklist; Sort items by purpose; Review what is missing | match,project
Money choices | Distinguish needs and wants; Compare small prices; Plan a simple saving goal | match,story
Healthy routines | Explain sleep and hygiene habits; Plan a varied snack with an adult; Notice how routines support wellbeing | visual,story
Resolving disagreements | Describe another person's feeling; Suggest a fair solution; Use respectful disagreement | story
`),
  "8-10": topics(`
Time management | Estimate task duration; Prioritise two tasks; Revise a daily plan | project
Budget basics | Record simple income and spending; Compare value for money; Explain a saving choice | match,project
Digital safety | Protect personal information; Recognise a suspicious request; Identify a trusted route to report concerns | story
Food and household care | Read a simple recipe with adult support; Plan safe preparation steps; Match cleaning tasks to safe routines | visual,project
Communication and empathy | Listen and paraphrase; Ask a clarifying question; Negotiate a fair shared task | story
Goals and reflection | Set an achievable goal; Track small steps; Reflect on effort and strategies | project
`),
  "10-12": topics(`
Study and organisation | Break a project into steps; Choose a revision strategy; Evaluate a plan against deadlines | project
Personal finance | Compare saving options; Interpret a basic budget; Explain trade-offs in spending | investigate,project
Online judgement | Check a message's credibility; Recognise manipulative sharing requests; Explain privacy settings conceptually | story,project
Healthy decision-making | Compare reliable health information; Plan balanced routines; Identify when professional adult help is needed | story
Teamwork and conflict | Define shared roles; Offer specific feedback; Resolve disagreement respectfully | story,project
Practical planning | Plan a safe journey with an adult; Read a timetable; Prepare a checklist for a household task | match,project
`),
  "12-15": topics(`
Financial literacy | Compare interest and fees; Build a realistic budget; Evaluate consumer advertising | investigate,project
Digital citizenship | Evaluate privacy trade-offs; Recognise misinformation tactics; Cite and share content ethically | story,project
Project management | Define milestones; Estimate resources and time; Review risks and revise a plan | project
Communication and boundaries | Express a boundary respectfully; Recognise coercive pressure; Plan trusted support routes | story
Everyday independence | Compare service information; Read bills and forms critically; Plan an adult-approved practical task | investigate,project
Career exploration | Compare role requirements; Identify interests and transferable skills; Evaluate training information | project
`),
  "15+": topics(`
Budgeting and financial risk | Model income and fixed costs; Compare borrowing terms; Evaluate financial risk without assuming returns | investigate,project
Consumer and civic literacy | Interpret contract terms; Compare credible consumer guidance; Plan a rights-based complaint | story,project
Education and career planning | Evaluate course requirements; Compare pathways and costs; Develop an evidence-based next-step plan | project
Independent living plans | Budget for household needs; Plan safe routines and support; Evaluate practical trade-offs | project
Professional collaboration | Negotiate roles and deadlines; Document decisions clearly; Give and apply constructive feedback | story,project
Ethical digital practice | Evaluate data-sharing consent; Assess algorithmic influence; Plan responsible use of digital tools | investigate,project
`),
};

export const movementTopics: AgeTopics = {
  "1-2": topics(`
Reaching and grasping | Reach for a large safe toy; Release into an adult-held container; Use both hands in play | visual,match
Supported balance | Notice stable support; Shift weight with caregiver guidance; Reach while safely seated | visual
Rolling and crawling play | Follow a large rolling toy; Explore safe floor movement; Pause at a caregiver's cue | visual,story
Gestures and imitation | Copy a clap; Wave in response; Repeat a simple hand gesture | story,match
Body awareness | Point to familiar body parts; Notice hands and feet moving; Copy a simple stretch with an adult | visual,match
Movement and rhythm | Sway with a song; Start and stop with support; Notice slow movement | story
`),
  "2-3": topics(`
Balance play | Step along a wide floor line with support; Pause with steady feet; Reach without rushing | visual
Large-ball play | Roll a large ball to an adult; Stop a slow rolling ball; Take turns rolling | visual,story
Hand coordination | Place large objects in a box; Stack large safe blocks; Match hand movement to a target | visual,match
Movement directions | Follow up and down gestures; Move toward a named safe space; Pause at a stop cue | match,story
Action rhythms | Copy a clap-and-tap sequence; Move slowly to music; Repeat a simple action pattern | story,match
Body and space | Identify personal space; Notice a clear path; Ask an adult for support | visual,story
`),
  "3-5": topics(`
Balance and pathways | Follow a floor pathway; Compare wide and narrow stances safely; Describe a steady position | visual
Throwing and rolling | Roll toward a large target; Practise a gentle underarm throw; Notice direction and distance | visual,investigate
Fine-motor patterns | Copy broad hand movements; Coordinate two hands; Plan a simple safe construction | visual,match
Movement sequences | Remember a three-action sequence; Change speed at a cue; Repeat a movement pattern | match,story
Body awareness | Name moving joints; Notice stretching and relaxing; Describe comfortable movement | visual,match
Cooperative games | Follow a simple rule; Take turns; Pause when someone needs space | story
`),
  "5-8": topics(`
Coordination and targets | Describe aiming cues; Compare rolling and throwing; Track a personal practice goal | visual,investigate
Balance and control | Identify a stable stance; Sequence a controlled movement; Reflect on balance cues | visual
Movement patterns | Design a short sequence; Match movement to rhythm; Describe speed and direction changes | story,project
Game rules and fairness | Explain a simple game rule; Suggest inclusive adaptations; Resolve a turn-taking disagreement | story
Body signals | Notice breathing after activity; Describe rest and effort; Explain when to stop and seek adult help | visual,investigate
Safe practice routines | Identify a clear activity space; Plan a gentle warm-up; Check equipment with an adult | visual,project
`),
  "8-10": topics(`
Skill practice plans | Break a movement skill into cues; Record practice observations; Reflect without comparing bodies | project
Team strategies | Explain passing and spacing; Compare cooperative strategies; Adapt rules for inclusion | visual,story
Rhythm and choreography | Sequence movements to a beat; Use contrast in speed; Give specific performance feedback | story,project
Fitness observations | Record effort descriptively; Compare recovery observations; Distinguish observation from diagnosis | investigate
Movement and forces | Describe balance and centre of mass; Compare launch directions conceptually; Use diagrams to explain motion | visual,investigate
Outdoor activity safety | Read a safe route plan; Identify weather precautions; Prepare an adult-reviewed checklist | visual,project
`),
  "10-12": topics(`
Technique analysis | Identify phases of a skill; Compare technique diagrams; Offer specific improvement cues | visual,investigate
Tactics and decision-making | Analyse game-space diagrams; Explain a tactical choice; Compare alternative strategies | visual,story
Personal activity planning | Set a realistic practice goal; Balance effort and recovery; Review a plan with adult guidance | project
Anatomy for movement | Identify major muscle groups; Explain joint movement; Link posture to comfortable technique | visual,match
Participation and inclusion | Identify barriers to participation; Propose rule adaptations; Evaluate fairness in team roles | story,project
Safety and recovery | Explain gradual preparation; Recognise stop-and-seek-help signals; Distinguish safe advice from medical claims | story
`),
  "12-15": topics(`
Biomechanics foundations | Interpret force diagrams; Explain leverage in movement; Evaluate technique using supplied observations | visual,investigate
Training principles | Explain progression and recovery; Compare activity-plan trade-offs; Review a supervised practice plan | investigate,project
Performance data | Interpret practice data; Distinguish variability from trend; Avoid unsupported causal conclusions | investigate
Sport and ethics | Evaluate fair-play dilemmas; Discuss access and inclusion; Analyse pressure and decision-making | story,project
Choreography and expression | Develop a movement motif; Use spatial relationships; Evaluate expressive choices | story,project
Safe independent participation | Assess environmental risks; Plan adult-approved activity precautions; Identify credible safety guidance | project
`),
  "15+": topics(`
Movement research | Evaluate a biomechanics study; Analyse measurement limitations; Distinguish association from causation | investigate,project
Evidence-based activity planning | Compare credible activity guidance; Integrate recovery and constraints; Evaluate a plan without prescribing treatment | investigate,project
Performance analytics | Analyse variability in time-series data; Interpret effect sizes cautiously; Present findings with limitations | investigate,project
Sport policy and inclusion | Evaluate access policies; Analyse ethical trade-offs; Develop an evidence-based participation proposal | story,project
Advanced choreographic analysis | Analyse movement structure; Compare cultural contexts; Justify direction and pacing choices | story,project
Leadership and safety | Plan inclusive group roles; Evaluate a risk assessment; Define escalation to qualified support | project
`),
};