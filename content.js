/* All project copy is based on the exhibition brief, the Mars sheet and the
   four-view forensic reference. Anchors are in Blender scene coordinates. */
const SAFETY = 'Live demonstrations require supervision, ventilation, gloves, eye protection and safe educational substitutes. Do not handle toxins or hazardous chemicals. The station descriptions explain the chemistry for visitors.';
const FORENSIC_TITLE = 'FORENSIC CHEMISTRY: The Science Behind Solving a Crime';
const MODELS = {
  mars: {
    title:'Mars Colony', subtitle:'Closed-Loop Habitat', width:17.4, center:0.54,
    intro:'How can a habitat reuse local resources? Follow carbon dioxide, water and nutrients through the colony.',
    route:'Tour the colony', label:'Colony stations',
    stations:[
      {label:'Sabatier reactor',short:'Sabatier reactor',pos:[-5.96,3.76,2.64],stage:'Atmosphere management',
       copy:`<p>Carbon dioxide from the habitat can become a resource. In the Sabatier reaction, carbon dioxide and hydrogen form methane and water.</p><div class="eq">CO₂ + 4 H₂ → CH₄ + 2 H₂O</div><p>The project sheet identifies nickel as the catalyst. Follow the water to the purification and storage station.</p>`},
      {label:'Water purification & storage',short:'Water recycling',pos:[-1.99,3.76,1.89],stage:'Water management',
       copy:`<p>Humidity, wastewater and chemical processes are sources of water in the proposed habitat. Condensation and filtration help recover it for reuse.</p><p>The project also describes UV and chemical sterilization for purification. Recycled water can support plant growth or enter the electrolysis plant.</p>`},
      {label:'Hydroponic farming',short:'Hydroponics',pos:[-5.1,.56,1.95],stage:'Food production',
       copy:`<p>Plants grow with recycled water, carbon dioxide and nutrients. Photosynthesis links the food supply to the habitat’s oxygen supply.</p><div class="eq">6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</div><p>The plants provide food, oxygen and biomass. The model also considers biomass as a source of fuel or materials.</p>`},
      {label:'Composting & waste recycling',short:'Waste recycling',pos:[2.01,3.76,1.24],stage:'Circular chemistry',
       copy:`<p>Organic waste is a source of nutrients. Recycling nitrogen, phosphorus and potassium returns them to the plants.</p><p>Alongside composting, the project describes anaerobic digestion, which converts organic waste into biogas containing methane and carbon dioxide.</p>`},
      {label:'Solar power',short:'Solar power',pos:[-4.99,-3.05,.76],stage:'Energy system',
       copy:`<p>The proposed colony uses solar panels as its primary power source. The panels convert sunlight into electricity through photovoltaic conversion.</p><p>The project sheet also describes energy storage in batteries, methane and hydrogen to help maintain a steady supply.</p>`},
      {label:'Residential & administration hub',short:'Habitat hub',pos:[-.25,.1,2.59],stage:'Life support',
       copy:`<p>This hub represents the colony’s residential and administration space. The habitat concept links breathable air, purified water and temperature control.</p><p>Oxygen comes from photosynthesis and electrolysis. The design also calls for monitoring carbon dioxide, oxygen and humidity.</p><p class="aside">The hub’s internal layout was not provided.</p>`},
      {label:'Shuttle pad & rover network',short:'Pad & rovers',pos:[5.27,-1.44,.74],stage:'Colony layout',
       copy:`<p>Find the circular shuttle pad and the rover beside it. Together they represent the space shuttle pad and rover network in the colony concept.</p><p class="aside">The routes shown are illustrative. Vehicle specifications and operating details were not provided.</p>`},
      {label:'Electrolysis plant',short:'Electrolysis',pos:[5.94,3.73,2.21],stage:'Closing the loop',
       copy:`<p>Electrolysis splits water into hydrogen and oxygen.</p><div class="eq">2 H₂O → 2 H₂ + O₂</div><p>The oxygen contributes to the habitat’s air supply. Hydrogen can return to the Sabatier reaction, which produces water again.</p><p>Open the colony guide to follow the full cycle and explore In-Situ Resource Utilization (ISRU).</p>`}
    ]
  },
  forensic: {
    title:'FORENSIC CHEMISTRY:',subtitle:'The Science Behind Solving a Crime',width:20.4,center:1.818,
    label:'Guided case route', route:'Start case route',
    intro:'Start at the raised crime scene. Follow the evidence through the lab and see how the findings are compared.',
    stations:[
      {label:'Crime scene',short:'Crime scene',stage:'Document the scene',pos:[.13,.99,1.32],panel:0,
       copy:`<p>Before anything moves, record where each clue lies. Preserving the scene helps prevent contamination and keeps possible evidence in context.</p><p>Look for markers 1, 2, 3 and 8 beside the floor outline and stains. Railings and yellow tape surround the grey pedestal. The desk, chair and computer sit at the back.</p><p class="aside">Model label<br><b>3D CRIME SCENE (ZONE 3) / 5 INC PEDESTAL</b></p>`},
      {label:'Key evidence',short:'Key evidence',stage:'Document the scene',pos:[-6.68,4.25,2.75],panel:1,
       copy:`<p>What belongs with each marker? A possible stain, a fiber, a document, ink or a container may all matter. The model does not assign a specific clue to each number.</p><p>On the left, the KEY EVIDENCE board, diagram cards, jars, magnifying glass and fingerprint station show how clues can be documented before chemical testing.</p>`},
      {label:'Superglue fuming',short:'Fingerprint fuming',stage:'Reveal impressions',pos:[-7.12,-.24,2.61],panel:1,
       copy:`<p>A hidden fingerprint on a non-porous surface can become visible when cyanoacrylate vapor reacts at the ridges. Trace moisture and basic or nucleophilic compounds in the residue initiate polymerization.</p><p>White polycyanoacrylate forms along the ridges. A controlled chamber may regulate humidity, gentle heat and vapor circulation. Fluorescent staining with Rhodamine 6G and alternate light or UV can help with photography.</p><p class="aside">The display is labeled “SUPERGLUE FUMING CHAMBER (WORKING MODEL)”. The illustration shows the transparent box, cabinet, white pads, forceps and blue tray. Operation is unverified.</p>`,safety:true},
      {label:'Footprint casting',short:'Footprints',stage:'Reveal impressions',pos:[-3.96,-4.05,1.15],panel:2,
       copy:`<p>Dental stone preserves tread detail as it sets. Calcium sulfate hemihydrate reacts with water to form calcium sulfate dihydrate. This hydration releases heat, so the reaction is exothermic.</p><p>Soil can also be compared by pH, minerals and carbonates, particle size and organic matter.</p><p class="aside">Look for the soil tray, white casts and yellow L-shaped scale at “4) FOOTPRINTS”.</p>`},
      {label:'Poison analysis',short:'Poison analysis',stage:'Analyse the evidence',pos:[-.32,-4.13,1.65],panel:2,
       copy:`<p>Forensic toxicology uses differences in pH and solubility during sample preparation and extraction. A colorimetric or spot test can screen for selected groups or ions.</p><p>UV-Vis, chromatography (GC or HPLC) or mass spectrometry can help confirm a substance’s identity and concentration.</p><p class="aside">The bottles, flasks and beakers at “5) POISON ANALYSIS” represent the laboratory display.</p>`,safety:true},
      {label:'Blood evidence',short:'Blood evidence',stage:'Analyse the evidence',pos:[3.34,-4.02,1.79],panel:3,
       copy:`<p>What can a glow or color change tell us? Hemoglobin has peroxidase-like activity. Presumptive tests such as luminol or phenolphthalein use that activity to produce a visible signal.</p><p>A signal is a preliminary indication. Further confirmation may follow. The illustrated stain has no reported test result.</p>`},
      {label:'Glass & trace analysis',short:'Glass & trace',stage:'Analyse the evidence',pos:[6.99,-3.74,1.88],panel:3,
       copy:`<p>The glass station compares three properties of fragments. Investigators look at refractive index, density and elemental composition.</p><p>The trace display illustrates comparison. No match has been reported.</p>`},
      {label:'Chromatography & ink',short:'Chromatography',stage:'Analyse the evidence',pos:[6.57,-.445,2.45],panel:3,
       copy:`<p>Why do the colors form separate bands? Components of a mixture partition differently between a moving phase and a stationary phase.</p><p>This separation produces bands or peaks for comparison. Look at the colored strips on the right-hand bench for an illustration of ink separation.</p>`},
      {label:'DNA profiling',short:'DNA profiling',stage:'Analyse the evidence',pos:[6.26,2.36,2.07],panel:3,
       copy:`<p>DNA is extracted and quantified. PCR amplification at STR loci and separation by size using electrophoresis produce a profile of bands or peaks.</p><p>The illuminated band pattern and sample tubes illustrate a profile for comparison. They do not establish an identity.</p>`},
      {label:'Final result',short:'Final result',stage:'Compare the findings',pos:[6.64,5.06,3.24],panel:3,
       copy:`<p>Return to the physical impressions, chemical screens and instrumental or biological profiles. Each finding needs to be cross-checked against controls and reference standards.</p><p>Together, those comparisons can support or exclude a hypothesis.</p><p class="aside"><b>Case outcome</b><br>not provided.</p>`}
    ]
  }
};
const GUIDE = [
 ['Atmosphere management','The Sabatier reaction produces methane and water from carbon dioxide and hydrogen. Electrolysis produces hydrogen and oxygen from water. The proposed air loop links these reactions.','CO₂ + 4 H₂ → CH₄ + 2 H₂O','2 H₂O → 2 H₂ + O₂'],
 ['Water management','The habitat recovers water from humidity, wastewater and chemical processes. Condensation and filtration support recycling, and some water is used in electrolysis.'],
 ['Food production','Hydroponic plants use recycled water, carbon dioxide and nutrients. Photosynthesis provides oxygen as the plants grow. The model links food production to biomass for fuel or materials.','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂'],
 ['Waste recycling','Organic waste can provide methane and carbon dioxide through anaerobic digestion. Nitrogen, phosphorus and potassium return to plant systems.'],
 ['Construction & materials','The sheet proposes making bricks or ceramics from Martian regolith by sintering. It also links calcination, slaking and carbonation to building materials.','CaCO₃ → CaO + CO₂','CaO + H₂O → Ca(OH)₂','Ca(OH)₂ + CO₂ → CaCO₃'],
 ['Energy system','Solar panels are the main proposed source of power. The sheet lists nuclear fission as a backup, methane as a chemical energy source and batteries, hydrogen and methane for storage.','CH₄ + 2 O₂ → CO₂ + 2 H₂O + energy'],
 ['Resource extraction (ISRU)','ISRU means In-Situ Resource Utilization. The model draws on local water ice, atmospheric carbon dioxide and regolith. It identifies iron, aluminium, magnesium and titanium as metals that could be recovered from regolith.'],
 ['Health & life support','The design lists lithium hydroxide or amine scrubbing for carbon dioxide removal. Electrolysis and photosynthesis provide oxygen. Filtration, UV and chemical sterilization support water purification. The sheet gives about 21% oxygen and below 0.5% carbon dioxide as model targets.','CO₂ + 2 LiOH → Li₂CO₃ + H₂O'],
 ['Thermal regulation','The design uses phase change and chemical heat storage to absorb or release heat. The sheet associates insulation and radiators with a target range of about 18–26 °C.','CaCl₂·6H₂O ⇌ CaCl₂ + 6 H₂O'],
 ['Environmental stability','The sheet proposes sensors and automatic feedback to monitor air and humidity. Its environmental targets are about 101 kPa, 20–25 °C and 40–60% humidity. The project does not report measurements.'],
 ['System integration','Plants use carbon dioxide to produce oxygen and food. People return carbon dioxide and waste to the loop. Recycling returns water, methane and materials for use elsewhere in the habitat. The aim is to reduce dependence on outside supplies.'],
 ['Future expansion','The proposal considers more greenhouses, fuel production and resource processing as the habitat grows. It suggests carbon dioxide-based plastics and regolith composites for future modules.']
];
