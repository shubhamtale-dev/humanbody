export interface Organ {
  id: string;
  name: string;
  system: string;
  description: string;
  mainFunctions: string[];
  fact: string;
  location: string;
  learnMore: string;
  position3D: [number, number, number]; // [x, y, z] coordinates for the 3D model
  color: string; // Tailwind neon glow border/text color style
  emissiveColor: string; // Three.js emissive color code
  scale: [number, number, number]; // Relative scale in 3D
}

export const ORGANS_DATA: Organ[] = [
  {
    id: "brain",
    name: "Brain",
    system: "Nervous System",
    description: "The control center of the body, managing thoughts, memory, emotion, touch, motor skills, vision, breathing, and every process that regulates our body.",
    mainFunctions: [
      "Processes sensory information from the environment.",
      "Coordinates motor actions and voluntary movements.",
      "Regulates critical autonomic processes like heart rate and breathing.",
      "Controls cognitive thinking, memory storage, and emotional processing."
    ],
    fact: "The brain is about 60% fat, making it the fattest organ in the human body, and it generates enough electricity to power a small LED light bulb (about 12-25 watts) when awake!",
    location: "Inside the cranial cavity of the skull, at the top of the skeletal frame.",
    learnMore: "The brain is divided into sections including the cerebrum, cerebellum, and brainstem. Each section specializes in tasks: the cerebrum drives memory and conscious thought, the cerebellum supervises balance and movement coordination, and the brainstem maintains vital unconscious life-support links.",
    position3D: [0, 2.3, 0],
    color: "purple",
    emissiveColor: "#a855f7",
    scale: [0.35, 0.32, 0.38]
  },
  {
    id: "heart",
    name: "Heart",
    system: "Circulatory System",
    description: "A muscular pump that works continuously to circulate oxygen-rich blood, nutrients, and hormones to tissues, while helping remove metabolic waste products.",
    mainFunctions: [
      "Pumps oxygenated blood to all body systems through arteries.",
      "Receives deoxygenated blood and redirects it to the lungs.",
      "Maintains blood pressure and regulates flow rates based on demand.",
      "Coordinates cardiac rhythm via internal electrical pacemakers."
    ],
    fact: "Your heart beats about 100,000 times a day, pumping around 2,000 gallons (7,570 liters) of blood. If you connected all your blood vessels, they would stretch 60,000 miles!",
    location: "In the chest cavity (mediastinum), nestled between the lungs, and tilted slightly to the left side.",
    learnMore: "The heart contains four chambers: the left and right atria (receiving chambers) and the left and right ventricles (pumping chambers). Thick valves separate these chambers, opening and closing in a precise syncopated beat to prevent blood from flowing backward.",
    position3D: [-0.15, 1.25, 0.15],
    color: "rose",
    emissiveColor: "#f43f5e",
    scale: [0.22, 0.22, 0.2]
  },
  {
    id: "lungs",
    name: "Lungs",
    system: "Respiratory System",
    description: "The primary organs of respiration, enabling gas exchange by drawing in oxygen from the air and expelling carbon dioxide from the bloodstream.",
    mainFunctions: [
      "Inhales fresh oxygen and transports it across the alveolar barrier into the blood.",
      "Filters out carbon dioxide from cellular respiration and exhales it.",
      "Maintains the body's acid-base balance by regulating carbon dioxide levels.",
      "Protects the body from airborne infections using mucus and cilia filters."
    ],
    fact: "Your lungs are the only organs in the human body that can float on water! Also, the total surface area of your lungs is roughly equal to the size of a tennis court.",
    location: "Occupying the thoracic cavity on either side of the heart, protected by the ribcage.",
    learnMore: "The left lung is slightly smaller than the right lung to make room for the heart. Air enters through the trachea, splits into bronchi, and branches into tiny bronchioles leading to over 300 million tiny air sacs called alveoli, where gas exchange occurs.",
    position3D: [0.18, 1.2, 0.1],
    color: "cyan",
    emissiveColor: "#06b6d4",
    scale: [0.24, 0.38, 0.22]
  },
  {
    id: "liver",
    name: "Liver",
    system: "Digestive System",
    description: "A chemical processing plant that filters blood coming from the digestive tract, detoxifies chemicals, metabolizes drugs, and secretes bile.",
    mainFunctions: [
      "Produces bile, which helps break down and absorb fats.",
      "Filters out harmful toxins, alcohol, and metabolic waste from the bloodstream.",
      "Stores glycogen, iron, vitamins, and minerals, releasing energy as glucose when needed.",
      "Synthesizes key blood clotting proteins and cholesterol."
    ],
    fact: "The liver is the only visceral organ in the human body capable of complete natural regeneration! A liver can regrow to its full size from as little as 25% of its original mass.",
    location: "In the upper right quadrant of the abdominal cavity, directly underneath the diaphragm.",
    learnMore: "Weighing about 3 pounds, the liver receives blood from two sources: oxygenated blood via the hepatic artery, and nutrient-dense blood from the intestines via the portal vein. It performs over 500 vital functions to keep the body running smoothly.",
    position3D: [-0.18, 0.65, 0.12],
    color: "amber",
    emissiveColor: "#f59e0b",
    scale: [0.3, 0.18, 0.22]
  },
  {
    id: "stomach",
    name: "Stomach",
    system: "Digestive System",
    description: "A muscular, J-shaped organ that acts as a temporary food blender and acid bath, initiating the chemical breakdown of nutrients.",
    mainFunctions: [
      "Stores ingested food and liquid temporarily.",
      "Produces highly acidic gastric juices and digestive enzymes.",
      "Churns food mechanically to mix it with digestive secretions, forming chyme.",
      "Begins protein digestion and slowly releases contents to the small intestine."
    ],
    fact: "The hydrochloric acid in your stomach is strong enough to dissolve metal, including steel razor blades! To prevent digesting itself, your stomach lining regenerates a new layer of mucus every 2 weeks.",
    location: "In the upper left section of the abdominal cavity, directly next to the liver and below the esophagus.",
    learnMore: "The stomach has a volume of only 50ml when empty, but it can expand to hold up to 4 liters of food! Its muscular walls consist of three layers of fibers running in different directions, allowing it to forcefully grind and churn food.",
    position3D: [0.12, 0.55, 0.18],
    color: "yellow",
    emissiveColor: "#eab308",
    scale: [0.26, 0.22, 0.24]
  },
  {
    id: "kidneys",
    name: "Kidneys",
    system: "Urinary System",
    description: "A pair of bean-shaped organs that filter waste, excess water, and impurities from blood, producing urine and maintaining crucial chemical balance.",
    mainFunctions: [
      "Filters blood to extract metabolic waste products and urea.",
      "Regulates fluid levels, blood pressure, and electrolyte concentrations.",
      "Stimulates red blood cell production by releasing the hormone erythropoietin.",
      "Activates Vitamin D to support healthy bones."
    ],
    fact: "Your kidneys filter all the blood in your body about 40 times a day, processing roughly 190 liters of liquid. While we are born with two kidneys, we can survive and live a healthy life with just one!",
    location: "Located against the back muscles of the abdomen (retroperitoneal), on either side of the spine, just below the rib cage.",
    learnMore: "Each kidney contains about one million microscopic filtering units called nephrons. Nephrons filter blood passing through tiny capillaries (glomeruli) and selectively reabsorb water and minerals, leaving excess wastes behind as urine.",
    position3D: [0, 0.35, -0.15],
    color: "emerald",
    emissiveColor: "#10b981",
    scale: [0.28, 0.2, 0.18]
  },
  {
    id: "pancreas",
    name: "Pancreas",
    system: "Digestive System",
    description: "A dual-function gland that secretes digestive enzymes into the intestines and releases vital hormones like insulin into the bloodstream.",
    mainFunctions: [
      "Produces sodium bicarbonate and enzymes to neutralize stomach acid in the intestine.",
      "Secretes insulin to lower blood glucose levels when food is absorbed.",
      "Secretes glucagon to raise blood glucose levels when fasting.",
      "Assists in fat, protein, and carbohydrate breakdown."
    ],
    fact: "The pancreas is essential for regulating blood sugar. When it fails to produce sufficient insulin, it leads to diabetes. It's often called the 'hidden organ' because it lies deeply tucked behind the stomach.",
    location: "Stretched horizontally behind the stomach, crossing the middle abdomen, connected to the small intestine.",
    learnMore: "The pancreas serves two systems: the exocrine system (excreting digestive juices via ducts into the duodenum) and the endocrine system (releasing insulin and glucagon directly into blood capillaries from specialized cell clusters called Islets of Langerhans).",
    position3D: [-0.02, 0.42, 0.05],
    color: "orange",
    emissiveColor: "#f97316",
    scale: [0.25, 0.08, 0.1]
  },
  {
    id: "small_intestine",
    name: "Small Intestine",
    system: "Digestive System",
    description: "A long, highly folded tube where 90% of chemical digestion and nutrient absorption takes place, converting food into usable energy.",
    mainFunctions: [
      "Breaks down complex carbohydrates, fats, and proteins using pancreatic juice and bile.",
      "Absorbs vitamins, minerals, water, and organic compounds via microscopic villi.",
      "Transfers absorbed nutrients into the capillary bloodstream.",
      "Pushes undigested waste forward to the large intestine via rhythmic peristalsis."
    ],
    fact: "Despite being called 'small' due to its narrow width (about 1 inch), the small intestine is actually about 20 feet (6 meters) long, making it the longest part of your digestive tract!",
    location: "Coiled in the center-to-lower abdomen, encircled by the thicker large intestine.",
    learnMore: "The small intestine is divided into three sections: the duodenum (main chemical mixing zone), the jejunum (main nutrient absorption zone), and the ileum (final absorption of Vitamin B12 and bile salts). Its inner lining is covered in billions of microscopic folds called villi and microvilli, which expand its absorption surface area to match the size of a standard studio apartment.",
    position3D: [0, 0.02, 0.12],
    color: "teal",
    emissiveColor: "#14b8a6",
    scale: [0.28, 0.24, 0.2]
  },
  {
    id: "large_intestine",
    name: "Large Intestine",
    system: "Digestive System",
    description: "The final section of the gastrointestinal tract, responsible for absorbing remaining water, synthesizing vitamins, and processing waste.",
    mainFunctions: [
      "Reabsorbs water, salts, and essential electrolytes from undigested food residue.",
      "Houses billions of beneficial bacteria (gut microbiome) that ferment fiber and synthesize Vitamin K.",
      "Compacts and stores indigestible waste materials.",
      "Eliminates stool from the body."
    ],
    fact: "The large intestine contains more living bacteria than there are stars in the Milky Way galaxy! This gut microbiome is vital for digestion, immunity, and even your mental mood.",
    location: "Framing the small intestine in a u-shape inside the lower abdomen, starting at the right hip and ending at the anus.",
    learnMore: "Also known as the colon, it is about 5 feet (1.5 meters) long but much wider than the small intestine. It consists of the cecum, colon (ascending, transverse, descending, sigmoid), and the rectum, where solid waste is stored before excretion.",
    position3D: [0, -0.32, 0.15],
    color: "blue",
    emissiveColor: "#3b82f6",
    scale: [0.34, 0.3, 0.22]
  },
  {
    id: "bladder",
    name: "Bladder",
    system: "Urinary System",
    description: "A hollow, elastic muscular organ that acts as a temporary storage reservoir for urine received from the kidneys.",
    mainFunctions: [
      "Stores urine temporarily until it is convenient to excrete.",
      "Expands in size as it fills without creating pressure spikes.",
      "Contracts under conscious control to empty urine through the urethra.",
      "Prevents urine reflux back into the kidneys using internal valves."
    ],
    fact: "The urinary bladder is incredibly stretchy; it can hold up to 2 cups (about 500 ml) of urine comfortably for several hours. When it reaches about 25% capacity, stretch receptors send signals to your brain, indicating it's time to find a bathroom!",
    location: "Positioned deep in the pelvis, behind the pubic bone.",
    learnMore: "The bladder is lined with a unique tissue called transitional epithelium, which can stretch thin like a balloon without tearing. Rhythmic signals from the parasympathetic nervous system trigger bladder wall contractions (detrusor muscle) when the brain sends the conscious signal to urinate.",
    position3D: [0, -0.75, 0.1],
    color: "sky",
    emissiveColor: "#0ea5e9",
    scale: [0.2, 0.16, 0.2]
  }
];

export interface SystemInfo {
  id: string;
  name: string;
  description: string;
  color: string;
}

export const SYSTEMS_DATA: SystemInfo[] = [
  {
    id: "nervous",
    name: "Nervous System",
    description: "The network of nerve cells and fibers that transmits electrical impulses throughout the body, acting as the primary communication highway.",
    color: "#a855f7" // Purple
  },
  {
    id: "circulatory",
    name: "Circulatory System",
    description: "Responsible for transporting blood, oxygen, carbon dioxide, nutrients, and hormones to and from all cells in the body.",
    color: "#f43f5e" // Rose
  },
  {
    id: "respiratory",
    name: "Respiratory System",
    description: "Governs breathing, taking in essential oxygen from the atmosphere and releasing carbon dioxide, a cellular waste product.",
    color: "#06b6d4" // Cyan
  },
  {
    id: "digestive",
    name: "Digestive System",
    description: "Processes food, breaks it down chemically and mechanically into nutrients, absorbs those nutrients into the bloodstream, and eliminates waste.",
    color: "#f59e0b" // Amber/Yellow
  },
  {
    id: "urinary",
    name: "Urinary System",
    description: "Filters toxins and wastes from blood, maintains chemical and fluid balance, and produces, stores, and eliminates urine.",
    color: "#10b981" // Emerald
  },
  {
    id: "skeletal",
    name: "Skeletal System",
    description: "The internal structural framework of bones and joints, protecting vital organs and providing anchoring points for muscles.",
    color: "#64748b" // Slate
  },
  {
    id: "muscular",
    name: "Muscular System",
    description: "Consists of skeletal, smooth, and cardiac muscles, enabling body movement, posture maintenance, and blood circulation.",
    color: "#ec4899" // Pink
  }
];
