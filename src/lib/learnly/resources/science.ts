import type { AgeBandId } from "../ages";
import type { ActivityPage } from "./types";
export const scienceActivities: Record<AgeBandId, ActivityPage[]> = {
  "1-2": [
    {
      title: "Nature Picture Journal",
      kind: "drawing",
      instruction: "Point with a grown-up. Make a big mark in the box for the picture you notice.",
      pictures: ["bird"],
      prompts: ["A bird I noticed", "My sky marks"],
    },
    {
      title: "Sun and Shade",
      kind: "vocabulary",
      instruction:
        "With a grown-up indoors, point to the sun picture. Point to a shaded place through the window.",
      pictures: ["sun", "leaf"],
      prompts: ["Sun", "Leaf in shade"],
    },
  ],
  "2-3": [
    {
      title: "Leaf Shape Detective",
      kind: "paste",
      instruction:
        "A grown-up prepares large paper shapes. Put a round shape in one box and a long shape in the other.",
      pictures: ["leaf"],
      prompts: ["Round shapes", "Long shapes"],
    },
    {
      title: "Rain Watch",
      kind: "drawing",
      instruction: "Look through a window with a grown-up. Make marks for rain or draw a dry sky.",
      prompts: ["Today’s sky", "What changed later?"],
    },
  ],
  "3-5": [
    {
      title: "Shadow Journal",
      kind: "drawing",
      instruction:
        "An adult holds a large toy near a lamp. Draw its shadow before and after the adult moves the lamp.",
      prompts: [
        "Lamp nearby: my shadow drawing",
        "Lamp farther away: my shadow drawing",
        "Circle the larger shadow",
      ],
    },
    {
      title: "Water on Paper",
      kind: "science",
      instruction:
        "With a grown-up, add one drop of water to paper and a washable cloth. Look and record. No tasting.",
      prompts: [
        "Draw where the water spread on paper.",
        "Draw where it spread on cloth.",
        "Which became wet over a larger area?",
      ],
    },
  ],
  "5-8": [
    {
      title: "Plant Growth Journal",
      kind: "science",
      instruction:
        "Observe an adult-planted seed. Record days 1, 4 and 7 with drawings and measurements.",
      prompts: [
        "Day 1: height in centimetres and drawing",
        "Day 4: height and changes",
        "Day 7: height and a prediction for day 10",
      ],
    },
    {
      title: "Material Absorbency",
      kind: "science",
      instruction:
        "An adult prepares equal paper and cloth squares. Add five water drops to each and compare.",
      prompts: [
        "Predict which will absorb more.",
        "Record wet area and water remaining for each.",
        "Explain how keeping size and drops equal makes the comparison fair.",
      ],
    },
  ],
  "8-10": [
    {
      title: "Evaporation Evidence",
      kind: "science",
      instruction: "Interpret the supplied data; no heating is required.",
      passage:
        "Two identical open cups begin with 100 mL water. After 48 hours, a shaded cup has 96 mL and a sunny cup has 89 mL. Neither was spilled.",
      prompts: [
        "Calculate water lost from each cup.",
        "Suggest a reason for the difference and one competing explanation.",
        "Plan a repeated comparison with two controlled variables.",
      ],
      answers: [
        "4 mL and 11 mL",
        "Temperature or airflow may differ",
        "Control cup, start volume and duration; repeat trials",
      ],
    },
    {
      title: "Habitat Survey",
      kind: "science",
      instruction: "Observe safely from a path with an adult. Do not collect or touch organisms.",
      prompts: [
        "Record living things seen in shade and in sun during equal five-minute periods.",
        "Organise your counts in a table.",
        "Suggest one habitat difference and a limitation of your sample.",
      ],
    },
  ],
  "10-12": [
    {
      title: "Density and Buoyancy",
      kind: "science",
      instruction: "Use density = mass ÷ volume. Water has density 1 g/cm³.",
      passage:
        "Solid objects: A mass 50 g, volume 40 cm³; B mass 20 g, volume 25 cm³; C mass 100 g, volume 120 cm³.",
      prompts: [
        "Calculate the density of each object, showing units.",
        "Predict which float in water and justify your prediction.",
        "Explain the effect of doubling mass at constant volume.",
      ],
      answers: [
        "A 1.25; B 0.80; C about 0.83 g/cm³",
        "B and C, because their average density is lower than water",
        "Density doubles",
      ],
    },
    {
      title: "Insulation Investigation",
      kind: "science",
      instruction: "Analyse supplied cooling data instead of handling hot water.",
      passage:
        "At minute 0 both cups are 60°C. At minute 5: unwrapped 49°C, wrapped 54°C. At minute 10: unwrapped 42°C, wrapped 50°C.",
      prompts: [
        "Find each temperature drop over 10 minutes.",
        "Compare mean cooling rates in °C per minute.",
        "Design three repeats and identify two variables to control.",
      ],
      answers: [
        "18°C and 10°C",
        "1.8 and 1.0 °C/min",
        "Control cup, starting temperature and surroundings",
      ],
    },
  ],
  "12-15": [
    {
      title: "Enzyme Rate Evidence",
      kind: "science",
      instruction:
        "Interpret a model data set. It cannot establish an exact denaturation temperature.",
      passage:
        "Rates in arbitrary units at constant pH: 20°C 0.5; 30°C 0.9; 40°C 1.2; 50°C 0.4; 60°C 0.0.",
      prompts: [
        "Graph rate against temperature and identify the highest sampled rate.",
        "Explain the rising and falling trends using collision frequency and active-site shape.",
        "Propose finer temperature intervals and controls to test your explanation.",
      ],
      answers: [
        "40°C has highest sampled rate",
        "Warming initially increases collisions; high heat can denature enzyme",
        "Repeat with finer intervals; control pH, concentrations and time",
      ],
    },
    {
      title: "Ecology Sampling Bias",
      kind: "science",
      instruction: "Compare samples and evaluate whether the evidence supports a claim.",
      passage:
        "Five equal quadrats beside a path contain 4, 5, 3, 6, 2 plants. Five randomly placed quadrats across a field contain 8, 12, 9, 11, 10 plants. Each quadrat is 1 m².",
      prompts: [
        "Calculate mean plant density for each sampling method.",
        "Explain why the path samples may be biased.",
        "Estimate plants in a 200 m² field using random samples, and state an assumption.",
      ],
      answers: [
        "4 and 10 plants/m²",
        "Trampling near path may lower plant counts",
        "2000 plants; assumes samples represent the field",
      ],
    },
  ],
  "15+": [
    {
      title: "Spectral Redshift",
      kind: "science",
      instruction: "Use v/c ≈ (observed − rest wavelength) ÷ rest wavelength for small speeds.",
      passage:
        "Hydrogen H-alpha rest wavelength is 656.3 nm. A galaxy line is observed at 660.0 nm. Use c = 3.00 × 10⁸ m/s.",
      prompts: [
        "Calculate fractional redshift and recession speed.",
        "Explain why identifying several lines is stronger evidence than one.",
        "Discuss one limitation of the low-speed approximation.",
      ],
      answers: [
        "z ≈ 0.00564; v ≈ 1.69 × 10⁶ m/s",
        "Several lines reduce misidentification",
        "Relativistic effects matter at larger redshift",
      ],
    },
    {
      title: "Research Claims Audit",
      kind: "project",
      instruction: "Evaluate a fictional study before accepting its conclusion.",
      passage:
        "A company tests its fertiliser on 12 plants in bright light and compares them to 12 untreated plants in shade. Mean heights are 28 cm and 18 cm. It claims fertiliser causes 56% more growth.",
      prompts: [
        "Identify confounding variables and distinguish height from growth.",
        "Design a randomised controlled test with baseline measurements and replication.",
        "Explain what uncertainty information should accompany a reported effect.",
      ],
    },
  ],
};
