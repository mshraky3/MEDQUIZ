// AUTO-COPIED from my-react-app/src/components/summaries/content/radiologyEquipment.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Operation of Equipment — radiologic technology (SRTLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const radiologyEquipment = {
    id: "rad-equipment",
    specialty: "imaging equipment operation",
    title: "Operation of Equipment",
    title_en: "SRTLE Review — 8 Topics",
    icon: "monitor",
    accent: "#38bdf8",
    intro: "Operation of equipment for the SRTLE: CT Scanning and Numbers · CT Reconstruction and Artifacts · MRI · Exposure and Image Quality · X-ray Tube, Interactions and Grids · Quality Control, Digital Imaging and PACS · Ultrasound · Nuclear Medicine.",
    subtopics: [
        {
            id: "rad-eq-ct-scanning",
            title: "01 — CT Scanning, CT Numbers and Windowing",
            title_en: "HU · window width and level · pitch · matrix",
            why: "CT is one of the biggest parts of the bank: CT numbers, brain window, pitch and what changes resolution or noise.",
            summaryHtml: `
<p>CT measures how much each voxel attenuates the beam and shows it as a <b>digital</b> cross-section. Its main advantage over plain radiography is <b>contrast resolution</b>.</p>
<h4 class="deck-topic">CT numbers (Hounsfield units)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Material</th><th>Approximate HU</th></tr></thead>
<tbody>
<tr><td>Air</td><td>−1000</td></tr>
<tr><td>Fat</td><td>about −50 to −100</td></tr>
<tr><td><b>Water</b></td><td><b>0</b></td></tr>
<tr><td>Brain tissue</td><td>about 20 to 45</td></tr>
<tr><td>Dense bone</td><td>about +1000</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Windowing</h4>
<ul>
<li><b>Window level (centre)</b>: the CT number in the middle of the displayed range. It mainly sets brightness</li>
<li><b>Window width</b>: the range of CT numbers spread over the grey scale. It sets contrast: <b>narrow = high contrast</b>, wide = low contrast</li>
<li>Brain window: about <b>level 40, width 80</b></li>
</ul>
<h4 class="deck-topic">The scanner and its settings</h4>
<ul>
<li>Gantry aperture about <b>70 cm</b>; tilt up to about <b>±30°</b> on scanners that tilt</li>
<li><b>Slip rings</b> let the tube rotate continuously. In <b>helical (spiral)</b> scanning the couch moves continuously, so a large volume is covered quickly</li>
<li><b>Pitch</b> = table movement per rotation ÷ total beam width. Higher pitch = shorter scan and less dose (if other settings stay the same)</li>
<li><b>Pixel size = field of view ÷ matrix</b>. A larger matrix gives better spatial resolution but more noise per pixel</li>
<li><b>Thinner slices</b>: less partial volume, more noise</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Water 0, air −1000, fat negative, bone high positive.</li>
<li>Level is the centre; width is the range.</li>
<li>To shorten the scan: increase the pitch.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What are the standard window level (WL) and window width (WW) for a CT of the brain?",
                    "options": [
                        "200 WL, 400 WW",
                        "80 WL, 40 WW",
                        "40 WL, 80 WW",
                        "35 WL, 500 WW"
                    ],
                    "answer": 2,
                    "explanation": "A narrow window centred near brain attenuation separates grey from white matter.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Hounsfield unit values from -50 to -100 represent which tissue?",
                    "options": [
                        "Soft tissue",
                        "Blood",
                        "Muscle",
                        "Fat"
                    ],
                    "answer": 3,
                    "explanation": "Fat is less dense than water, so it has negative CT numbers. Muscle and blood are positive.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "When viewing a CT image, the term 'window level' refers to the:",
                    "options": [
                        "Lowest CT number of the window width",
                        "Central CT number of the window width",
                        "Highest CT number of the window width",
                        "Contrast range reconstructed"
                    ],
                    "answer": 1,
                    "explanation": "Window level is the midpoint of the displayed grey scale; window width is the range of CT numbers shown.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which change reduces CT scan time?",
                    "options": [
                        "Low pitch",
                        "Low kVp",
                        "High pitch",
                        "High mAs"
                    ],
                    "answer": 2,
                    "explanation": "A higher pitch moves the table farther per rotation, covering the same length in less time.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the principal advantage of spiral (helical) CT?",
                    "options": [
                        "Large volume imaging",
                        "Sub-second imaging time",
                        "1-second imaging time",
                        "Removal of ring artifacts"
                    ],
                    "answer": 0,
                    "explanation": "Continuous table movement during tube rotation acquires a whole volume in one breath hold, avoiding slice misregistration.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-ct-recon",
            title: "02 — CT Reconstruction and Artifacts",
            title_en: "MIP · MinIP · volume and surface rendering · artifacts",
            why: "Match the 3D technique to the structure, and name the artifact and its fix.",
            summaryHtml: `
<h4 class="deck-topic">Reconstruction</h4>
<ul>
<li>A <b>projection</b> is one set of attenuation measurements through the patient</li>
<li><b>Filtered back projection</b>: fast, but noisier at low dose</li>
<li><b>Iterative reconstruction</b>: less noise, so the dose can be lowered</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Technique</th><th>Shows</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td><b>MPR</b></td><td>Other flat planes from the same data</td><td>Sagittal and coronal views</td></tr>
<tr><td><b>MIP</b></td><td>The highest-value voxel along each ray</td><td>Contrast-filled vessels</td></tr>
<tr><td><b>MinIP</b></td><td>The lowest-value voxel along each ray</td><td>Airways, dilated bile ducts</td></tr>
<tr><td><b>Shaded surface display</b></td><td>Surface only</td><td>Surface contour, bone shape</td></tr>
<tr><td><b>Volume rendering</b></td><td>The whole volume with colour and transparency</td><td>Realistic 3D, including vessels</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Artifacts</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Artifact</th><th>Cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td><b>Motion</b> (very common)</td><td>Patient or organ movement</td><td>Faster scan, breath-hold, immobilise</td></tr>
<tr><td><b>Ring</b></td><td>Faulty or uncalibrated detector channel</td><td>Calibrate; call service</td></tr>
<tr><td><b>Beam hardening</b> (cupping, dark bands)</td><td>Low-energy photons absorbed first in dense parts</td><td>Higher kVp, filtration, correction software</td></tr>
<tr><td><b>Partial volume</b></td><td>Different tissues share one voxel</td><td>Thinner slices</td></tr>
<tr><td><b>Truncation</b> (out of field)</td><td>Anatomy outside the scan field of view</td><td>Centre the patient, larger scan field</td></tr>
<tr><td><b>Photon starvation</b></td><td>Too few photons through thick or dense parts</td><td>More mA, tube current modulation</td></tr>
<tr><td><b>Metal</b></td><td>Metal objects or implants</td><td>Remove if possible; metal reduction software</td></tr>
</tbody></table></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Bright vessels: MIP. Air or low density: MinIP.</li>
<li>Ring = detector. Cupping = beam hardening. Thinner slices = less partial volume.</li>
<li>A stopped rotation or lost data can come from a slip ring fault.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which reconstruction technique is best for demonstrating low-density structures such as airways and bile ducts?",
                    "options": [
                        "MIP",
                        "MinIP",
                        "VR",
                        "SSD"
                    ],
                    "answer": 1,
                    "explanation": "Minimum intensity projection displays the lowest-value voxels, highlighting air-filled airways and bile ducts on CT.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which reconstruction technique best displays hyperdense (contrast-filled) vessels?",
                    "options": [
                        "Volume rendering",
                        "Surface shaded display",
                        "Maximum intensity projection (MIP)",
                        "Unenhanced axial CT"
                    ],
                    "answer": 2,
                    "explanation": "MIP projects the highest-density voxels, making bright vessels stand out.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the effect of iterative reconstruction (IR) in CT?",
                    "options": [
                        "It increases radiation dose",
                        "It reduces image noise and allows a lower radiation dose",
                        "It is used only for MRI",
                        "It is used only for image printing"
                    ],
                    "answer": 1,
                    "explanation": "Iterative reconstruction models and suppresses noise, so diagnostic images can be obtained at lower dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which CT artifact is directly related to a fault in the data acquisition chain, such as the analog-to-digital converter?",
                    "options": [
                        "Motion artifact",
                        "Beam hardening artifact",
                        "Ring artifact",
                        "Partial volume artifact"
                    ],
                    "answer": 2,
                    "explanation": "A faulty channel gives a consistently wrong signal at every angle, which reconstructs as a ring.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the most common artifact in CT?",
                    "options": [
                        "Metal artifact",
                        "Motion artifact",
                        "Beam hardening",
                        "Ring artifact"
                    ],
                    "answer": 1,
                    "explanation": "Patient breathing, swallowing and movement make motion the most frequent artifact.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-mri",
            title: "03 — MRI: Signal, Sequences, Hardware and Artifacts",
            title_en: "T1 · T2 · gradients · coils · SNR",
            why: "Know which part does what, how to change weighting, SNR and time, and how to fix each artifact.",
            summaryHtml: `
<p>Clinical MRI images <b>hydrogen</b> nuclei. They precess at the <b>Larmor frequency</b>, ω0 = γ × B0 (about 42.6 MHz per tesla). 1 tesla = 10,000 gauss.</p>
<h4 class="deck-topic">Hardware</h4>
<ul>
<li><b>Main magnet</b>: the static field. <b>Shimming</b> corrects its inhomogeneity</li>
<li><b>Gradient coils</b>: select the slice and plane and encode position. Slew rate unit: T/m/s</li>
<li><b>RF coils</b>: send and receive. Surface coils for small superficial parts, head (birdcage) coil for the brain</li>
</ul>
<h4 class="deck-topic">Weighting</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Image</th><th>TR / TE (spin echo)</th><th>Look</th></tr></thead>
<tbody>
<tr><td><b>T1</b></td><td>Short TR, short TE</td><td>Fat bright, water dark</td></tr>
<tr><td><b>T2</b> (transverse relaxation)</td><td>Long TR, long TE</td><td>Water bright</td></tr>
<tr><td>Proton density</td><td>Long TR, short TE</td><td>Follows the number of protons</td></tr>
</tbody></table></div>
<ul>
<li><b>TR</b> = time between successive excitation pulses. High signal looks white</li>
<li>Spin echo uses a <b>180° refocusing</b> pulse. <b>Gradient echo</b> is faster but more affected by field errors</li>
<li><b>Gadolinium</b> is paramagnetic and mainly shortens T1</li>
</ul>
<h4 class="deck-topic">SNR, resolution and time</h4>
<ul>
<li>SNR rises with: thicker slice, larger FOV, more signal averages (NEX), smaller receive bandwidth</li>
<li>A larger matrix (same FOV): better resolution, lower SNR</li>
<li>Spin echo scan time = TR × phase matrix × NEX; fast spin echo divides it by the echo train length</li>
</ul>
<h4 class="deck-topic">Artifacts</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Artifact</th><th>Fix</th></tr></thead>
<tbody>
<tr><td><b>Motion / ghosting</b> (along the phase direction)</td><td>Instruct and immobilise; cardiac or respiratory gating</td></tr>
<tr><td><b>Chemical shift</b></td><td>Wider receive bandwidth</td></tr>
<tr><td><b>Susceptibility</b> (metal, air; worst on gradient echo)</td><td>Fast spin echo, wider bandwidth, shorter TE</td></tr>
<tr><td><b>Aliasing</b> (wrap-around)</td><td>Larger FOV or oversampling</td></tr>
<tr><td><b>Truncation</b> (Gibbs)</td><td>Larger matrix</td></tr>
<tr><td>Fast spin echo blurring</td><td>Shorter echo train</td></tr>
</tbody></table></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Plane and position: gradients. Field uniformity: shimming.</li>
<li>Fat is bright on T1; water is bright on T2.</li>
<li>Main strength of MRI: soft tissue contrast.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "How can magnetic susceptibility artifact be reduced in MRI?",
                    "options": [
                        "Increase the TE",
                        "Only increase the slice thickness",
                        "Only increase the FOV",
                        "Increase receiver bandwidth and use fast spin echo"
                    ],
                    "answer": 3,
                    "explanation": "A wider bandwidth reduces spatial distortion and 180-degree refocusing corrects local field differences.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which MR image contrast is produced by differences in the transverse relaxation of tissues?",
                    "options": [
                        "T1 weighted",
                        "Proton density",
                        "T2 weighted",
                        "T1 inversion recovery"
                    ],
                    "answer": 2,
                    "explanation": "T2 relaxation is transverse decay, so differences in it give T2 weighting; T1 reflects longitudinal recovery.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "How is magnetic field inhomogeneity corrected in MRI?",
                    "options": [
                        "Gain adjustment",
                        "Collimation",
                        "Shimming",
                        "Image filtering"
                    ],
                    "answer": 2,
                    "explanation": "Shimming, passive with metal pieces or active with shim coils, makes the main field more uniform.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Phase mismapping artifact in MRI is caused by:",
                    "options": [
                        "Incorrect TR",
                        "Wrong coil selection",
                        "High kVp",
                        "Motion during phase encoding"
                    ],
                    "answer": 3,
                    "explanation": "Anatomy that moves between phase-encoding steps is placed at the wrong position, producing ghosts.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which statement about MRI signal-to-noise ratio (SNR) is correct?",
                    "options": [
                        "Increasing the receive bandwidth decreases SNR",
                        "Increasing the matrix size improves SNR",
                        "Decreasing the slice thickness increases SNR",
                        "Increasing noise reduces resolution only"
                    ],
                    "answer": 0,
                    "explanation": "A wider bandwidth admits more noise. Smaller voxels from a larger matrix or thinner slices lower SNR.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-exposure",
            title: "04 — Exposure Factors and Image Quality",
            title_en: "mAs · kVp · AEC · sharpness · magnification",
            why: "What mAs and kVp each control, and how to fix blur, noise, magnification and repeats.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Factor</th><th>Mainly controls</th></tr></thead>
<tbody>
<tr><td><b>mAs</b> (mA × seconds)</td><td>Quantity of photons: receptor exposure (density on film) and noise</td></tr>
<tr><td><b>kVp</b></td><td>Energy and penetration; contrast. High kVp = long scale, low contrast</td></tr>
<tr><td>Exposure time</td><td>Motion blur: keep it short for children and restless patients</td></tr>
</tbody></table></div>
<ul>
<li><b>15% rule</b>: raising kVp by about 15% has roughly the effect of doubling mAs on receptor exposure</li>
<li><b>Inverse square law</b>: intensity is proportional to 1 ÷ distance². Put both distances in the same unit first</li>
<li><b>AEC</b> ends the exposure when the receptor has received a set amount, so exposure stays consistent across patients. It does not set the field size</li>
<li><b>Quantum noise (mottle)</b>: too few photons, usually mAs too low</li>
<li><b>Compensating filter</b>: evens out a part with very different thickness. The <b>heel effect</b> makes the beam stronger on the cathode side, so put the thicker end there</li>
</ul>
<h4 class="deck-topic">Geometry</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Goal</th><th>Do this</th></tr></thead>
<tbody>
<tr><td>Sharper image</td><td>Small focal spot, long SID, short OID</td></tr>
<tr><td>Less magnification</td><td>Longer SID, shorter OID</td></tr>
<tr><td>Less shape distortion</td><td>Part parallel to the receptor, central ray correctly aligned</td></tr>
</tbody></table></div>
<p><b>Repeats</b>: the usual reasons are positioning, motion and wrong exposure factors. Chest radiography uses high kVp (about 100 to 120 with a grid).</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Contrast: kVp. Receptor exposure: mAs.</li>
<li>Motion: shortest exposure time.</li>
<li>Maximum sharpness: small focal spot.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What is the result of using a high kVp?",
                    "options": [
                        "Long scale, low contrast",
                        "Short scale, low contrast",
                        "Long scale, high contrast",
                        "Short scale, high contrast"
                    ],
                    "answer": 0,
                    "explanation": "High kVp penetrates more evenly and produces more scatter, giving many grey shades and low contrast.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The mAs of an exposure is varied to control:",
                    "options": [
                        "Radiographic (optical) density",
                        "Radiographic contrast",
                        "Image detail",
                        "Radiographic distortion"
                    ],
                    "answer": 0,
                    "explanation": "mAs sets the number of photons and therefore density; kVp mainly controls contrast.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following gives the maximum geometric sharpness?",
                    "options": [
                        "Small SID",
                        "Large OID",
                        "Small focal spot",
                        "Large focal spot"
                    ],
                    "answer": 2,
                    "explanation": "A small focal spot reduces penumbra; small SID, large OID and a large focal spot all increase blur.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best way to control patient motion blur during an exposure?",
                    "options": [
                        "Use a grid",
                        "Decrease the FFD",
                        "Increase the FFD",
                        "Shorten the exposure time"
                    ],
                    "answer": 3,
                    "explanation": "A shorter exposure leaves less time for movement, including involuntary motion.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which device keeps image exposure reproducible regardless of differences in tissue density?",
                    "options": [
                        "X-ray grid",
                        "Phototimer (automatic exposure control)",
                        "Penetrometer",
                        "Photostimulable phosphor plate"
                    ],
                    "answer": 1,
                    "explanation": "The AEC ends the exposure when a set amount of radiation reaches the receptor, compensating for thickness.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-tube",
            title: "05 — X-ray Tube, Interactions, Filters and Grids",
            title_en: "anode · Compton · photoelectric · grid · collimator",
            why: "Short recall questions on what each part does and which interaction gives contrast or scatter.",
            summaryHtml: `
<h4 class="deck-topic">The tube</h4>
<ul>
<li><b>Cathode</b> filament releases electrons; the <b>anode</b> target turns part of their energy into X-rays (mostly heat)</li>
<li><b>Bremsstrahlung</b>: an electron slows down near a nucleus. <b>Characteristic</b>: an inner-shell vacancy is filled</li>
<li>Tungsten evaporating from the filament and target gradually lowers output and causes faults. Warm up the tube and avoid needless high exposures</li>
<li>The <b>autotransformer</b> circuit is what the kVp selector adjusts. Ohm's law: V = I × R</li>
</ul>
<h4 class="deck-topic">Beam and interactions</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Interaction</th><th>What happens</th><th>Matters because</th></tr></thead>
<tbody>
<tr><td><b>Photoelectric</b></td><td>Photon fully absorbed by an inner-shell electron</td><td>Gives image contrast; adds dose</td></tr>
<tr><td><b>Compton</b></td><td>Photon hits an outer-shell electron and scatters</td><td>Main source of scatter and fog</td></tr>
</tbody></table></div>
<ul>
<li><b>Filtration</b> removes low-energy photons that would only add patient dose</li>
<li><b>Collimator</b>: shows and limits the field; less dose and less scatter</li>
<li>One roentgen = 2.58 × 10⁻⁴ C/kg. One electron volt = 1.6 × 10⁻¹⁹ J</li>
</ul>
<h4 class="deck-topic">Grids</h4>
<ul>
<li>Lead strips that absorb scatter before it reaches the receptor. <b>Ratio = strip height ÷ gap between strips</b></li>
<li>Higher ratio: better clean-up, more exposure needed, less room for alignment error. Mammography uses low ratios (about 4:1 to 5:1)</li>
<li><b>Crossed grid</b>: cleans up in two directions. The <b>Bucky</b> moves the grid so its lines are not seen</li>
<li><b>Cut-off</b> comes from an off-level, off-centre, wrong-distance or upside-down grid</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Scatter: Compton. Contrast: photoelectric.</li>
<li>Low-energy photons: filter. Scatter at the receptor: grid. Field size: collimator.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which interaction produces most scatter radiation?",
                    "options": [
                        "Photoelectric effect",
                        "Pair production",
                        "Coherent scattering",
                        "Compton scattering"
                    ],
                    "answer": 3,
                    "explanation": "In Compton scattering the photon loses some energy and changes direction. It dominates diagnostic scatter.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which X-ray interaction gives the highest image contrast?",
                    "options": [
                        "Compton scattering",
                        "Photoelectric absorption",
                        "Pair production",
                        "Bremsstrahlung"
                    ],
                    "answer": 1,
                    "explanation": "Photoelectric absorption depends strongly on atomic number and produces no scatter, so tissue differences are large.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A progressive reduction in X-ray tube output is commonly caused by:",
                    "options": [
                        "Rotor failure",
                        "Filament breakage",
                        "Tungsten vaporization",
                        "Grid cutoff"
                    ],
                    "answer": 2,
                    "explanation": "Vaporized tungsten coats the glass and adds filtration. Filament breakage stops output suddenly.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which grid type provides scatter clean-up in two directions?",
                    "options": [
                        "Parallel grid",
                        "Focused grid",
                        "Crossed grid",
                        "Linear grid"
                    ],
                    "answer": 2,
                    "explanation": "A crossed grid has two sets of lead strips at right angles, removing scatter in both directions.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The Bucky is a:",
                    "options": [
                        "Device that collimates the X-ray beam",
                        "Device that increases the exposure factors",
                        "Device that moves the grid",
                        "Device that decreases the exposure factors"
                    ],
                    "answer": 2,
                    "explanation": "The Potter-Bucky mechanism moves the grid during exposure to blur out the grid lines.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-qc-digital",
            title: "06 — Quality Control, Digital Imaging and PACS",
            title_en: "QA · QC tests · PACS · DICOM · CR and film",
            why: "QA against QC, which tool tests what, and what to do when something fails.",
            summaryHtml: `
<p><b>Quality assurance (QA)</b>: the whole system for consistent quality and safety. <b>Quality control (QC)</b>: the specific equipment tests inside it. The technologist works with the <b>medical physicist</b>.</p>
<p><b>Acceptance testing</b> checks new equipment against its specification before use and gives baselines.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Test or tool</th><th>Checks</th></tr></thead>
<tbody>
<tr><td>Line-pair phantom, star pattern</td><td>Spatial resolution</td></tr>
<tr><td>Slit or pinhole camera, star pattern</td><td>Focal spot size</td></tr>
<tr><td>Wire mesh</td><td>Screen-film contact</td></tr>
<tr><td>Wisconsin test cassette</td><td>kVp accuracy</td></tr>
<tr><td>Half-value layer</td><td>Beam filtration</td></tr>
<tr><td>Collimator test tool</td><td>Light field matches X-ray field (within 2% of SID)</td></tr>
<tr><td>CT water phantom</td><td>CT number of water, noise, uniformity</td></tr>
<tr><td>CT multi-material phantom</td><td><b>Linearity</b> of CT numbers</td></tr>
</tbody></table></div>
<ul>
<li>CT daily water test: a reading very close to 0 HU, such as −2, is acceptable, so scan. Limits depend on the programme (ACR accreditation accepts −7 to +7 HU)</li>
<li>Outside limits: repeat the test, then follow the protocol and report for service. Test frequencies differ between programmes; follow the local schedule</li>
<li>A breakdown is repaired by biomedical or service engineers</li>
</ul>
<h4 class="deck-topic">Digital and film</h4>
<ul>
<li><b>PACS</b> stores and shares images; <b>DICOM</b> is the image standard. PACS depends on the network and server, so keep a backup way to view (modality console, printed film)</li>
<li><b>CR</b> uses a reusable phosphor plate: erase it, or an old image can show through. Digital imaging removes chemical processing</li>
<li>Film: store unexposed boxes cool and dry, away from radiation and chemicals. Darkroom: safelight. Fixer (thiosulfate) removes unexposed silver halide</li>
<li><b>Fluoroscopy</b> shows movement in real time; luminance is in candela per square metre</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>QA is the system; QC is the test.</li>
<li>New machine: acceptance test.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Morning CT quality control with a water phantom reads -2 HU. What is the appropriate action?",
                    "options": [
                        "Start scanning patients",
                        "Repeat the test",
                        "Inform the radiologist",
                        "Call maintenance"
                    ],
                    "answer": 0,
                    "explanation": "Water should read 0 HU within a small tolerance (commonly about 3-5 HU), so -2 HU passes.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which test is performed when a new imaging device is installed, to check that it meets the ordered specifications?",
                    "options": [
                        "Acceptance test",
                        "Repeat analysis",
                        "Uniformity test",
                        "Daily QC test"
                    ],
                    "answer": 0,
                    "explanation": "Acceptance testing verifies performance and specifications before clinical use and sets baseline values.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which CT quality assurance test checks the accuracy of CT numbers against known attenuation coefficients?",
                    "options": [
                        "Linearity",
                        "Uniformity",
                        "Noise",
                        "Spatial resolution"
                    ],
                    "answer": 0,
                    "explanation": "Linearity uses materials of known attenuation to verify correct HU. Uniformity checks consistency across one water image.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is quality assurance (QA)?",
                    "options": [
                        "A calibration test of an individual machine only",
                        "A systematic process that ensures consistent quality and safety",
                        "A patient scheduling system",
                        "A radiation shielding technique"
                    ],
                    "answer": 1,
                    "explanation": "QA covers the whole programme of people, processes and equipment. Testing a single machine is quality control.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is a disadvantage of PACS?",
                    "options": [
                        "It improves workflow speed",
                        "It depends on the network and server, so failure disrupts access",
                        "It reduces film costs",
                        "It improves image storage"
                    ],
                    "answer": 1,
                    "explanation": "PACS relies on servers and networks; an outage can block image access, while the other items are benefits.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-ultrasound",
            title: "07 — Ultrasound Equipment and Artifacts",
            title_en: "transducer · frequency · gain and TGC · Doppler",
            why: "Frequency, gain and Doppler settings: the question gives a bad image and asks what to change.",
            summaryHtml: `
<p>The <b>piezoelectric (PZT) crystal</b> sends and receives sound. Average speed in soft tissue: 1540 m/s. Acoustic impedance unit: <b>rayl</b>. Intensity: <b>W/cm²</b>.</p>
<ul>
<li><b>Thin crystal = high frequency</b>: better resolution, less depth. <b>Thick crystal = low frequency</b>: deeper, less detail</li>
<li><b>Damping (backing) block</b>: shorter pulses, wider bandwidth, better <b>axial resolution</b>, lower sensitivity</li>
<li><b>Lateral resolution</b> is best at the <b>focal zone</b></li>
<li>Attenuation in soft tissue: about 0.5 dB per cm per MHz</li>
<li>Probes: linear for superficial parts, curvilinear for the abdomen</li>
<li><b>Harmonic imaging</b> receives multiples of the transmitted frequency and cleans the image</li>
</ul>
<h4 class="deck-topic">Controls</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Problem</th><th>Adjust</th></tr></thead>
<tbody>
<tr><td>Whole image too bright or too dark</td><td>Overall gain</td></tr>
<tr><td>One depth too bright or too dark</td><td>TGC at that depth</td></tr>
<tr><td>Deep structures not seen (large patient)</td><td>Lower frequency</td></tr>
<tr><td>Doppler aliasing</td><td>Raise the scale (PRF), shift the baseline, or lower the frequency</td></tr>
<tr><td>Slow flow not shown</td><td>Lower the scale (PRF), raise colour gain carefully</td></tr>
<tr><td>Colour spills outside the vessel</td><td>Lower colour gain</td></tr>
<tr><td>Velocity error</td><td>Keep the Doppler angle at <b>60° or less</b></td></tr>
</tbody></table></div>
<h4 class="deck-topic">Artifacts</h4>
<ul>
<li><b>Shadowing</b> behind a stone or bone; <b>enhancement</b> behind fluid</li>
<li><b>Reverberation</b>: equally spaced repeated lines. <b>Side lobe</b>: echoes placed where nothing exists</li>
<li>A fixed vertical dropout line, for example after a dropped probe: damaged crystal elements</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Penetration: go lower in frequency. Resolution: go higher.</li>
<li>Aliasing: raise the PRF.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "An obese patient is having a transabdominal pelvic ultrasound and the anatomy is not adequately visualized. What should be adjusted first?",
                    "options": [
                        "Increase the transducer frequency",
                        "Increase the focal zone depth only",
                        "Decrease the gain",
                        "Decrease the transducer frequency"
                    ],
                    "answer": 3,
                    "explanation": "A lower frequency attenuates less and penetrates deeper. Raising the frequency would reduce penetration further.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A vertical line (dropout) artifact appears on an ultrasound image after the probe was dropped. What is the most likely cause?",
                    "options": [
                        "Piezoelectric crystal failure",
                        "Lens damage",
                        "Incorrect gain setting",
                        "Motion artifact"
                    ],
                    "answer": 0,
                    "explanation": "Damaged elements stop transmitting and receiving, leaving a vertical band of signal dropout.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Ultrasound cavitation is more likely to occur with:",
                    "options": [
                        "High frequency and low intensity",
                        "High frequency and high intensity",
                        "Low frequency and low intensity",
                        "Low frequency and high intensity"
                    ],
                    "answer": 3,
                    "explanation": "High pressure amplitude and long cycles favour bubble formation, as reflected by the mechanical index.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What does harmonic imaging in ultrasound mean?",
                    "options": [
                        "Using half the frequency of the transmitted wave",
                        "Eliminating all echoes",
                        "Receiving multiples of the fundamental (transmitted) frequency",
                        "Removing all penetration depth"
                    ],
                    "answer": 2,
                    "explanation": "Tissue harmonic imaging forms the image from echoes at multiples, usually twice, of the transmitted frequency, reducing clutter.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the unit of ultrasound intensity?",
                    "options": [
                        "W/cm²",
                        "Gy",
                        "Sv",
                        "Tesla"
                    ],
                    "answer": 0,
                    "explanation": "Intensity is acoustic power per unit area; gray and sievert are radiation dose units.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-eq-nuclear",
            title: "08 — Nuclear Medicine: Radionuclides and Gamma Camera",
            title_en: "half-life · Tc-99m · generator · collimators",
            why: "Half-life calculations, how Tc-99m is made, and the parts of the gamma camera.",
            summaryHtml: `
<p>Nuclear medicine mainly images <b>gamma photons</b> coming out of the patient. Radioactive decay is also called disintegration.</p>
<ul>
<li><b>Alpha</b>: a helium nucleus. <b>Beta</b>: an electron or positron. <b>Gamma</b>: a photon</li>
<li>Z is the atomic number (protons). An atom that gains or loses an electron is an <b>ion</b></li>
<li><b>Tc-99m</b>: half-life 6 hours, 140 keV, from a <b>Mo-99 generator</b> (Mo-99 half-life about 66 hours; made in a reactor)</li>
<li><b>I-131</b>: half-life about 8 days</li>
<li>Reactors add neutrons; cyclotrons fire charged particles</li>
<li>1 mCi = 37 MBq; 1000 µCi = 1 mCi</li>
</ul>
<h4 class="deck-topic">Half-life sums</h4>
<div class="sum-algo"><span class="sum-algo-title">Two rules</span><ol>
<li>Remaining activity = start × (1/2) to the power of the number of half-lives. Two half-lives leave 25%</li>
<li>Effective half-life: 1/Te = 1/Tp + 1/Tb, so Te = (Tp × Tb) ÷ (Tp + Tb). It is shorter than both</li>
</ol></div>
<h4 class="deck-topic">Gamma camera chain</h4>
<p><b>Collimator</b> (chooses direction), <b>scintillation crystal</b>, usually NaI(Tl) (gamma to light), <b>photomultiplier tubes</b> (light to an amplified electrical signal), position electronics, computer.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Collimator</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Low-energy high-resolution</td><td>Tc-99m, fine bone detail</td></tr>
<tr><td>Medium or high energy</td><td>Higher-energy nuclides (Ga-67; I-131 needs high)</td></tr>
<tr><td><b>Pinhole</b></td><td>Magnifies small organs, such as a child's thyroid</td></tr>
</tbody></table></div>
<p>Uniformity (flood) is checked <b>daily</b>.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Crystal makes light; photomultiplier makes the electrical signal.</li>
<li>Effective half-life is always shorter than the physical and the biological.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which component of a gamma camera converts gamma photons into visible light?",
                    "options": [
                        "Collimator",
                        "Photomultiplier tube",
                        "Scintillation crystal",
                        "Detector grid"
                    ],
                    "answer": 2,
                    "explanation": "The NaI crystal scintillates when struck. Photomultiplier tubes then turn that light into electrical signals.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A radionuclide with a physical half-life of 10 days is taken up by the liver and cleared with a biological half-life of 15 days. What is the effective half-life?",
                    "options": [
                        "25 days",
                        "10 days",
                        "6 days",
                        "2 days"
                    ],
                    "answer": 2,
                    "explanation": "Te = (10 x 15) / (10 + 15) = 6 days.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A radiopharmaceutical has a physical half-life of 18 hours and a biological half-life of 10 hours. What is its effective half-life?",
                    "options": [
                        "8 h",
                        "6.4 h",
                        "10 h",
                        "12 h"
                    ],
                    "answer": 1,
                    "explanation": "1/Te = 1/Tp + 1/Tb, so Te = 18 x 10 / 28 = 6.4 hours, shorter than either value.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The half-life of I-131 is 8 days. How much activity remains after 16 days?",
                    "options": [
                        "12.5%",
                        "25%",
                        "50%",
                        "75%"
                    ],
                    "answer": 1,
                    "explanation": "Sixteen days is two half-lives, so activity falls to one half and then one quarter.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What does nuclear medicine imaging primarily detect?",
                    "options": [
                        "Alpha particles",
                        "Gamma photons",
                        "Beta particles",
                        "Neutrons"
                    ],
                    "answer": 1,
                    "explanation": "Gamma photons penetrate the body and reach the camera. Alpha and beta particles are absorbed within tissue.",
                    "source": "SRTLE bank"
                }
            ],
        },
    ],
};

export default radiologyEquipment;
