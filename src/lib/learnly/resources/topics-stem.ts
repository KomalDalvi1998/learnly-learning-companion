import { topics, type AgeTopics } from "./topic-model";

export const mathTopics: AgeTopics = {
  "1-2": topics(`
One and many | Notice one object; Point to a group; Share one large toy | visual,match
Big and small | Compare two large objects; Point to the bigger item; Match similar sizes | visual,match
Shapes around me | Notice round objects; Match large shapes; Explore shape outlines with an adult | visual,match
In and out | Put a large toy in a box; Take a toy out; Follow an in-or-out gesture | visual,match
More and all gone | Notice a group growing; Use a gesture for more; Notice an empty container | visual,story
Same and different | Pair identical large toys; Notice a different object; Group familiar objects | visual,match
`),
  "2-3": topics(`
Counting to three | Say number words with an adult; Touch one object per count; Give one or two objects | visual,match
Sorting by one feature | Group by colour; Group by size; Explain a group by pointing | visual,match
Simple repeating patterns | Copy an AB pattern; Choose the next object; Notice repeated movements | visual,match
Everyday shapes | Match circles and squares; Find a shape in a room; Sort large shape cards | visual,match
Position and direction | Follow up and down; Place a toy beside another; Recognise inside and outside | visual,match
Full and empty | Identify an empty container; Compare full and partly full; Describe more and less with an adult | visual,investigate
`),
  "3-5": topics(`
Counting to ten | Count with one-to-one correspondence; Match numerals to quantities; Compare two small sets | visual,match
Number order | Order numbers to ten; Find a missing number; Name the number before or after | match
Shape and space | Name common 2D shapes; Sort by sides or curves; Describe positions | visual,match
Patterns and sequences | Extend AB and AAB patterns; Find a missing element; Create a repeating pattern | visual,match
Adding and taking away | Combine small sets; Remove objects and count; Tell an addition story | visual,story
Measuring by comparison | Order by length; Compare capacity safely; Use repeated informal units | visual,investigate
`),
  "5-8": topics(`
Place value to hundreds | Partition tens and ones; Compare three-digit numbers; Regroup with representations | visual,match
Addition and subtraction | Add with regrouping; Subtract using place value; Check with inverse operations | match
Equal groups | Make equal groups; Use repeated addition; Share quantities equally | visual,match
Fractions of shapes | Identify halves and quarters; Compare equal parts; Find fractions of small sets | visual,match
Time and money | Read hour and half-hour clocks; Combine coin values; Solve simple change problems | visual,story
Measurement and data | Measure in centimetres; Read a pictograph; Compare lengths and totals | visual,investigate
`),
  "8-10": topics(`
Multiplication and division | Use factor pairs; Divide with remainders; Check division by multiplication | match
Fractions and equivalence | Generate equivalent fractions; Compare fractions on a number line; Add fractions with like denominators | visual,match
Decimals and money | Read tenths and hundredths; Compare decimal amounts; Calculate totals and change | story
Angles and polygons | Classify angles; Identify polygon properties; Draw lines of symmetry | visual,match
Area and perimeter | Measure perimeter; Calculate rectangle area; Distinguish area from perimeter | visual,investigate
Data and graphs | Read bar charts; Construct a frequency table; Compare values and explain trends | visual,investigate
`),
  "10-12": topics(`
Integers and operations | Order signed integers; Add and subtract integers; Apply order of operations | match
Fractions, decimals and percentages | Convert between forms; Calculate a percentage of a quantity; Compare proportional amounts | match
Ratio and proportion | Simplify ratios; Scale a recipe or map; Solve direct proportion problems | story
Expressions and equations | Substitute into expressions; Collect like terms; Solve one-step and two-step equations | match
Geometry and measurement | Calculate triangle area; Use angle sums; Convert metric units | visual,investigate
Statistics and probability | Calculate mean and range; Interpret line graphs; Describe equally likely outcomes | visual,investigate
`),
  "12-15": topics(`
Algebra in Action | Linear equations; Rearrange formulae; Solve simultaneous linear equations | match
Geometry Challenge | Apply Pythagoras' theorem; Use similarity and scale factors; Justify angle relationships | visual,investigate
Graphs and functions | Plot linear relationships; Interpret gradient and intercept; Compare rates of change | visual,investigate
Powers and standard form | Apply index laws; Calculate with standard form; Estimate orders of magnitude | match
Probability models | Construct sample spaces; Calculate combined-event probabilities; Compare experimental and theoretical probability | investigate
Statistics and sampling | Compare distributions; Identify sampling bias; Interpret scatter plots without assuming causation | visual,investigate,project
`),
  "15+": topics(`
Functions and transformations | Analyse domain and range; Compose and invert functions; Describe graph transformations | visual,investigate
Calculus foundations | Interpret a derivative as a rate; Differentiate polynomial functions; Estimate area using numerical integration | visual,investigate
Trigonometry and vectors | Use radians; Resolve vector components; Apply trigonometric identities | visual,investigate
Probability distributions | Model binomial outcomes; Interpret a normal distribution; Evaluate modelling assumptions | investigate
Statistical inference | Interpret confidence intervals; Formulate a null hypothesis; Distinguish significance from effect size | investigate,project
Mathematical proof | Build a deductive argument; Use proof by contradiction; Test and disprove a conjecture | project
`),
};

export const scienceTopics: AgeTopics = {
  "1-2": topics(`
Light and shadow | Notice a shadow; Follow a moving shadow; Compare light and shade with an adult | visual,investigate
Safe textures | Feel adult-checked large materials; Notice smooth and rough; Match familiar textures | visual,match,investigate
Everyday sounds | Turn toward a sound; Compare quiet and louder safe sounds; Match a sound to its source | match,investigate
Water observations | Watch an adult pour water; Notice wet and dry; Point to a moving stream | visual,investigate
Leaves and flowers | Look at adult-checked plants; Notice leaf shapes; Point to familiar colours | visual,match,investigate
Animals and movement | Recognise familiar animals; Copy an animal movement; Match an animal to its sound | visual,match,story
`),
  "2-3": topics(`
Weather today | Notice sunshine or clouds; Match weather pictures; Choose clothing with an adult | visual,match,investigate
Growing plants | Observe an adult-planted seed; Notice a new leaf; Compare plant photographs | visual,investigate
Floating and sinking | Predict with large safe objects; Watch an adult test objects; Group observed outcomes | visual,investigate
Body and senses | Name familiar body parts; Notice what eyes and ears do; Describe safe sensory observations | visual,match
Push and pull | Move a large toy by pushing; Compare pushing and pulling; Notice a toy stopping | visual,investigate
Animal homes | Match familiar animals to homes; Notice nests in pictures; Compare land and water animals | visual,match,story
`),
  "3-5": topics(`
Plant parts | Identify roots and leaves in pictures; Observe growth over days; Draw a plant from observation | visual,match,investigate
Weather patterns | Record daily weather symbols; Compare warm and cool days; Explain clothing choices | visual,investigate
Living and non-living | Sort familiar examples; Notice growth and needs; Explain a sorting choice | visual,match
Materials around us | Compare wood and fabric; Sort by visible properties; Choose a material for a simple use | visual,match,investigate
Magnets and movement | Test adult-approved large objects; Record attracted and not attracted; Describe push and pull | investigate
Light and shadows | Match an object to its shadow; Compare shadow lengths; Notice how a light position changes a shadow | visual,match,investigate
`),
  "5-8": topics(`
Habitats and needs | Identify food and shelter needs; Match organisms to habitats; Describe a simple food chain | visual,match,story
Plant growth | Compare growth conditions; Record height safely; Identify roots, stems and leaves | visual,investigate
States of matter | Classify solids and liquids; Describe melting from supplied observations; Compare material properties | visual,match,investigate
Forces and motion | Compare surfaces in a toy-car test; Record distances; Identify a fair comparison | investigate
Human body and health | Describe basic organ functions; Explain hygiene routines; Distinguish varied food groups | visual,match
Earth and sky | Describe day and night; Recognise seasonal changes; Record moon shapes from supplied images | visual,investigate,story
`),
  "8-10": topics(`
Food chains and ecosystems | Identify producers and consumers; Build a food chain; Predict effects of a habitat change | visual,match,investigate
Electric circuits | Interpret simple circuit symbols; Identify a complete circuit; Compare conductors using supplied results | visual,investigate
Water cycle | Sequence evaporation and condensation; Explain precipitation; Interpret a water-cycle diagram | visual,match,story
Sound and vibration | Connect vibration to sound; Compare pitch observations; Explain safe listening | investigate
Earth, Sun and Moon | Model rotation and orbit; Explain day and night; Distinguish rotation from revolution | visual,investigate
Fair tests | Identify a changed variable; Keep conditions constant; Record results in a table | investigate,project
`),
  "10-12": topics(`
Density and Buoyancy | Compare mass and volume; Calculate density from data; Explain floating using evidence | investigate
Cells and organisation | Identify basic cell structures; Compare plant and animal cells; Link cells to tissues and organs | visual,match
Particles and changes | Model particle arrangements; Distinguish physical and chemical changes; Explain diffusion qualitatively | visual,investigate
Energy transfers | Identify energy stores; Trace transfers in a system; Explain useful and wasted energy | visual,investigate
Adaptation and ecosystems | Explain structural adaptations; Interpret food webs; Predict effects of population changes | visual,investigate
Scientific measurement | Choose units and instruments; Repeat and average readings; Distinguish observation from inference | investigate,project
`),
  "12-15": topics(`
Enzymes and reaction rates | Interpret rate data; Explain temperature effects; Evaluate controlled variables | investigate
Atomic structure and bonding | Identify protons, neutrons and electrons; Compare ionic and covalent bonding; Relate structure to properties | visual,match
Motion and forces | Interpret distance-time graphs; Calculate speed and acceleration; Apply resultant-force reasoning | visual,investigate
Chemical reactions | Balance simple equations; Use conservation of mass; Interpret reaction evidence | investigate
Genetics and variation | Explain inherited and environmental variation; Interpret simple genetic crosses; Evaluate limits of a genetic model | visual,investigate
Climate and evidence | Interpret long-term temperature records; Distinguish weather from climate; Evaluate evidence and uncertainty | investigate,project
`),
  "15+": topics(`
Spectra and redshift | Interpret absorption spectra; Calculate fractional wavelength shifts; Evaluate redshift evidence | visual,investigate
Research claims and uncertainty | Evaluate study design; Identify confounding variables; Assess reproducibility and uncertainty | investigate,project
Cellular respiration | Compare aerobic and anaerobic pathways; Interpret respiration-rate data; Explain energy transfer in cells | visual,investigate
Equilibrium and kinetics | Distinguish rate from equilibrium; Predict effects of changing conditions; Interpret concentration-time data | investigate
Fields and electromagnetism | Interpret field diagrams; Apply field-strength relationships; Explain electromagnetic induction | visual,investigate
Ecology and sustainability | Model population interactions; Evaluate biodiversity sampling; Compare environmental trade-offs using evidence | investigate,project
`),
};