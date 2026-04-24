/* ========================= */
/* DISASTER REGION DATABASE  */
/* Enhanced with detailed    */
/* socioeconomic + hazard    */
/* metadata per region       */
/* ========================= */

const database = {

/* ========================= */
/* FLOOD ZONES               */
/* ========================= */

assam: {
    type: "Flood Prone Region",
    coords: "26.2°N, 92.9°E",
    riskLevel: "High",
    seasonalRisk: "June – September",
    populationAtRisk: "~3.2 million / year",
    economicImpact: "₹1,200 – ₹4,000 Cr / yr",
    earlyWarning: "FFWS (Brahmaputra)",
    agency: "Assam State Disaster Management Authority (ASDMA)",
    preparedness: "Operational — Regular Drills",
    zoneClass: "Flood Zone I — Critical",
    keyBodies: ["Brahmaputra", "Barak", "Subansiri", "Manas"],
    features: [
        "The Brahmaputra basin forms a vast low-lying floodplain with braided river channels that frequently shift position.",
        "Extremely high monsoon rainfall combined with glacial meltwater significantly increases river discharge between June and September.",
        "Heavy sediment deposition continuously raises riverbeds, reducing carrying capacity and causing frequent spillover into surrounding areas.",
        "The state lies in a seismically active zone — earthquakes can trigger sudden landslide dams upstream, leading to catastrophic flash floods downstream."
    ],
    history: [
        "Major floods recorded almost every year, affecting agriculture, housing, and transport infrastructure across 27+ districts.",
        "2012, 2017, and 2022 flood cycles displaced over 5 million people and damaged hundreds of thousands of hectares of cropland.",
        "Kaziranga National Park faces recurring ecological disruption, threatening rhinoceros habitat with seasonal inundation.",
        "1988 megaflood remains the worst in recorded history, affecting 28 of Assam's 31 districts at the time."
    ],
    risk: "Recurring floods are driven by monsoon intensity, sedimentation, deforestation upstream, and climate variability — making Assam one of India's most chronically flood-affected regions. Climate projections indicate intensifying monsoon events, increasing both frequency and magnitude of future flood cycles.",
    mitigation: {
        structural: [
            "Brahmaputra embankment reinforcement and anti-erosion spurs along 4,400+ km of existing flood protection bunds, with priority reaches upgraded to pucca (permanent) standards.",
            "Systematic riverbed dredging of the Brahmaputra and major tributaries to restore carrying capacity lost to decades of silt deposition.",
            "Elevated permanent flood shelters constructed in high-risk char (riverine island) areas, providing above-flood-level refuge for entire communities."
        ],
        policy: [
            "FFWS (Flood Forecasting and Warning System) real-time sensor network expansion across all major tributaries, with sub-24-hour advance warnings mandated for all district headquarters.",
            "Wetland and beel (floodplain lake) conservation policy enforcing no-fill restrictions to retain natural flood buffering capacity across the Brahmaputra floodplain.",
            "Land-use zoning prohibiting permanent settlement in active char islands and high-risk floodplain areas, with voluntary relocation incentives for existing residents."
        ],
        community: [
            "Community-based flood volunteer brigades trained and equipped by ASDMA in every high-risk gram panchayat for evacuation coordination and first response.",
            "Flood-resilient paddy and jute variety promotion through district agricultural extension officers, reducing annual crop loss during inundation periods.",
            "Floating school and mobile health unit programmes to maintain essential services during the June–September peak flood season in char districts."
        ]
    }
},

bihar: {
    type: "Flood Prone Region",
    coords: "25.6°N, 85.1°E",
    riskLevel: "High",
    seasonalRisk: "July – October",
    populationAtRisk: "~21 million / year",
    economicImpact: "₹5,000 – ₹10,000 Cr / yr",
    earlyWarning: "FMIS — Bihar State (operational)",
    agency: "Bihar State Disaster Management Authority (BSDMA)",
    preparedness: "Active — 17 districts under watch",
    zoneClass: "Flood Zone I — Critical (North Bihar)",
    keyBodies: ["Ganga", "Kosi", "Gandak", "Bagmati", "Burhi Gandak"],
    features: [
        "Located in the Ganga–Kosi basin where Himalayan rivers suddenly enter flat Indo-Gangetic plains and lose velocity, depositing sediment widely.",
        "The Kosi River, known as the Sorrow of Bihar, changes course frequently due to its massive sediment load, depositing silt and raising flood levels unpredictably.",
        "Extremely low gradient terrain prevents rapid drainage of accumulated water, creating prolonged waterlogging that persists weeks after rains cease.",
        "North Bihar receives additional runoff from Nepal catchments beyond Indian flood management jurisdiction."
    ],
    history: [
        "The catastrophic 2008 Kosi embankment breach displaced 3 million people overnight and permanently altered the river's alignment by over 100 km eastward.",
        "Seasonal flooding continues to damage crops, roads, and settlements annually across 22 of 38 districts.",
        "1975 Bagmati flood and 2004 Gandak overflow are among the worst multi-river flood events in the state's modern history.",
        "Post-2008, NDRF response capacity in Bihar has been significantly upgraded with dedicated flood rescue battalions."
    ],
    risk: "Large upstream catchments combined with unstable river morphology and transboundary water flows from Nepal create prolonged waterlogging and recurring humanitarian impacts. North Bihar remains among the most flood-exposed zones in all of South Asia.",
    mitigation: {
        structural: [
            "Kosi embankment system upgrades with new spurs and revetments along the Kosi fan to reduce the risk of future catastrophic course-shifts like the 2008 breach.",
            "Elevation of critical road and rail infrastructure above the 1-in-50-year flood level across North Bihar's 17 most affected districts.",
            "Pumping station installations in chronically waterlogged areas for faster post-monsoon drainage, reducing the weeks-long inundation that devastates the agricultural cycle."
        ],
        policy: [
            "Indo-Nepal transboundary coordination protocol requiring advance notification of coordinated dam release schedules from Nepalese reservoirs upstream of Bihar.",
            "Hazard-zoned land-use plans for all 38 districts restricting new residential construction in Flood Zone I floodplains along the Kosi, Gandak, and Bagmati.",
            "BSDMA multi-agency pre-positioning SOP: NDRF battalions, medical teams, and relief stockpiles deployed to North Bihar before June 1 each year."
        ],
        community: [
            "Flood-proof pucca podium grain storage construction in flood-prone blocks, protecting food security during extended inundation of 3–6 weeks.",
            "Community radio early warning dissemination in rural areas where mobile connectivity is poor, delivering last-mile flood alerts in local dialects.",
            "BSDMA Aapda Mitra volunteer network — 6,000 trained community first-responders across flood-prone districts coordinating search and rescue operations."
        ]
    }
},

kerala: {
    type: "Flood Prone Region",
    coords: "10.8°N, 76.3°E",
    riskLevel: "High",
    seasonalRisk: "June – August (SW Monsoon)",
    populationAtRisk: "~1.5 million (severe events)",
    economicImpact: "₹8,000 – ₹30,000 Cr (major events)",
    earlyWarning: "Kerala SDMA Real-time River Monitoring",
    agency: "Kerala State Disaster Management Authority (KSDMA)",
    preparedness: "Advanced — DEOC, CAPEX-upgraded",
    zoneClass: "Flood Zone II — High (Pathanamthitta, Ernakulam)",
    keyBodies: ["Periyar", "Pampa", "Chaliyar", "Bharathapuzha", "Chalakudy"],
    features: [
        "Short rivers descend steeply from the Western Ghats, concentrating massive runoff volumes very rapidly over small catchment areas.",
        "High-intensity orographic rainfall events on windward slopes produce flash floods rather than the slower riverine flooding typical of plains.",
        "53 reservoirs across Kerala require simultaneous release during extreme rainfall years, potentially amplifying downstream flooding in densely populated valleys.",
        "Unregulated quarrying and land-use change in ghats have increased slope instability and flash-flood runoff speeds."
    ],
    history: [
        "The 2018 Kerala floods were the worst in over a century — 483 deaths, 1.5 million displaced, and ₹31,000 Cr in total losses across 14 districts.",
        "Subsequent 2019 and 2020 flood years revealed the state's systemic vulnerability to cloudburst-type precipitation events.",
        "The 1924 Great Flood of Periyar remains the historical benchmark — 2018 surpassed it in areal extent.",
        "Post-2018, KSDMA implemented colour-coded district alerts and coordinated dam shutter protocols to improve advance warning."
    ],
    risk: "Steep terrain, intense monsoon rainfall, simultaneous reservoir releases, and increasing land-use change combine to produce sudden, high-energy flood events. Rising sea surface temperatures in the Arabian Sea are projected to intensify southwest monsoon bursts over Kerala in coming decades.",
    mitigation: {
        structural: [
            "Phased desilting and capacity restoration of all 53 major reservoirs before peak monsoon, increasing buffer storage to absorb cloudburst rainfall without emergency releases.",
            "Bio-engineering and slope stabilisation works on critical Western Ghats road corridors prone to landslides, using vetiver grass systems and gabion retaining walls.",
            "Urban drainage master plans for Kochi, Thrissur, and Pathanamthitta with upgraded stormwater outfall capacity and retention ponds sized for 100-year rainfall events."
        ],
        policy: [
            "Integrated Reservoir Operations Protocol — a coordinated shutter-release schedule across all dams, preventing simultaneous dangerous discharges into densely populated valleys.",
            "Western Ghats Ecology Expert Panel (WGEEP) ecologically sensitive zone recommendations implemented, restricting quarrying and land-use conversion in critical buffer zones.",
            "KSDMA colour-coded district alert system (Green / Orange / Red) integrated with IMD nowcast data, triggering automatic evacuation orders at Red level."
        ],
        community: [
            "Panchayat-level disaster management plans with designated flood wardens, pre-identified evacuation routes, and community stockpiles of life jackets and rescue boats.",
            "Tourism industry mandatory protocols for rapid evacuation of hill resort guests during Orange and Red weather alerts, coordinated with KSDMA district units.",
            "Post-2018 community memory documentation: local oral histories and household flood mark mapping preserved to maintain long-term institutional knowledge of flood behaviour."
        ]
    }
},

maharashtra: {
    type: "Flood Prone Region",
    coords: "19.7°N, 75.3°E",
    riskLevel: "Moderate",
    seasonalRisk: "July – September",
    populationAtRisk: "~5 million (urban + rural combined)",
    economicImpact: "₹3,000 – ₹8,000 Cr / yr",
    earlyWarning: "IMD flood warnings + Mumbai MCGM SCADA system",
    agency: "Maharashtra State Disaster Management Authority (MSDMA)",
    preparedness: "Active — Urban Flood Plans for Mumbai, Pune, Nagpur",
    zoneClass: "Flood Zone III — Moderate to High",
    keyBodies: ["Godavari", "Krishna", "Bhima", "Ulhas", "Tapi"],
    features: [
        "Influenced by major river basins — Godavari and Krishna — covering nearly 70% of the state's area with flood-prone sub-catchments.",
        "Urban flooding is intensified by rapid urbanisation, concrete cover, and drainage blockage in Maharashtra's fast-growing metropolitan regions.",
        "Coastal Konkan districts experience some of India's highest monsoon rainfall totals, exceeding 3000 mm in a single season.",
        "Unplanned encroachment on floodplains of major rivers has dramatically increased exposure of residential areas to inundation."
    ],
    history: [
        "The 2005 Mumbai floods — triggered by 944mm in a single day — killed over 1000 people and paralysed India's financial capital for weeks.",
        "The 2021 Raigad and Kolhapur floods demonstrated vulnerability of rural Konkan and western Maharashtra to extreme rainfall events.",
        "Recurring monsoon flooding disrupts transport, economic activity, and supply chains across the state every year.",
        "2019 Sangli and Kolhapur floods affected over 800,000 people, with massive NDRF operations across river basins."
    ],
    risk: "Urban expansion, climate-driven rainfall variability, and insufficient stormwater infrastructure are increasing flash flood frequency in Maharashtra's cities. Rural river basins face intensifying flood pulses driven by changed land use in upper catchments.",
    mitigation: {
        structural: [
            "Mumbai BRIMSTOWAD Phase II storm drain upgrade programme, desilting the Mithi and Ulhas rivers passing through the metropolitan region to restore flood-carrying capacity.",
            "Retention pond and permeable surface mandates in Nagpur and Pune new development zones, slowing stormwater runoff from rapidly expanding concrete cover.",
            "Coastal Konkan flood-resistant housing reconstruction using raised plinth and RC frame designs for the most flood-exposed villages of Raigad and Ratnagiri."
        ],
        policy: [
            "Floodplain zoning enforcement under the Maharashtra Regional and Town Planning Act, halting encroachment on river margins with demolition orders for illegal flood-zone constructions.",
            "Real-time telemetry and integrated dam safety review for all 1,845 large dams, with automatic downstream evacuation alerts triggered when reservoir levels breach safety thresholds.",
            "IMD–MSDMA nowcast integration for issuing real-time red alerts to Mumbai MCGM ward officers up to 6 hours ahead of extreme rainfall forecast events."
        ],
        community: [
            "Mumbai ward-level flood vulnerability maps made publicly accessible via MCGM portal for citizen preparedness, insurance planning, and evacuation route awareness.",
            "Community Resilience Centres in Konkan and Vidarbha districts providing annual monsoon preparedness training, first-aid certification, and emergency kit distribution.",
            "NDRF mock drills in Kolhapur, Sangli, and Raigad — the three districts with the highest recurring flood exposure — involving local civil defence volunteers."
        ]
    }
},

odisha: {
    type: "Flood Prone Region",
    coords: "20.9°N, 85.1°E",
    riskLevel: "High",
    seasonalRisk: "August – November (Cyclone Season)",
    populationAtRisk: "~14 million / year",
    economicImpact: "₹2,500 – ₹15,000 Cr / yr",
    earlyWarning: "OSDMA Cyclone + Flood Dual-Track Alert",
    agency: "Odisha State Disaster Management Authority (OSDMA)",
    preparedness: "Advanced — OSDMA internationally recognised",
    zoneClass: "Flood Zone I + Cyclone Zone — Compound Hazard",
    keyBodies: ["Mahanadi", "Brahmani", "Baitarani", "Rushikulya"],
    features: [
        "The Mahanadi delta consists of intricate distributary channel systems highly sensitive to overflow during heavy upstream discharge.",
        "Frequent tropical cyclones making landfall on the Odisha coast bring storm surges of up to 5 metres and intense rainfall simultaneously.",
        "Flat coastal terrain allows rapid horizontal spread of floodwaters across low-lying agricultural plains and coastal settlements.",
        "Compound flood events — river floods meeting coastal storm surges — are uniquely destructive in the deltaic zone."
    ],
    history: [
        "The 1999 Super Cyclone killed over 10,000 people — a watershed event that transformed Odisha's disaster management permanently.",
        "Cyclone Fani (2019) was one of the most powerful to hit India in decades; zero deaths due to evacuation of 1.2 million people.",
        "Cyclones Phailin (2013), Titli (2018), and Yaas (2021) each triggered major storm surge and river flooding events.",
        "Odisha's disaster preparedness is now a global model, drawing UN and UNDRR recognition for community-based planning."
    ],
    risk: "Combined riverine and coastal hazards — amplified by the Bay of Bengal's increasing cyclone intensification rates — make Odisha vulnerable to multi-hazard flooding events. The state's OSDMA is widely regarded as India's most effective disaster management authority.",
    mitigation: {
        structural: [
            "879 multi-purpose cyclone shelters built along the Odisha coast, each designed for 1,000 occupants, providing within-3-km walking distance access for coastal communities.",
            "Mahanadi basin flood management through Hirakud Dam's real-time operating rules, with coordinated sluice management agreed with the Mahanadi Water Disputes Tribunal.",
            "Coastal mangrove plantation drives along the Bhitarkanika and Gahirmatha coast, functioning as bio-shields that reduce storm surge energy by up to 30%."
        ],
        policy: [
            "OSDMA's 48-hour zero-casualty protocol: mandatory mass evacuation is triggered when a cyclone track forecast places landfall within 200 km of any coastal district.",
            "Climate-resilient village relocation programme for communities in the highest-risk coastal strip between Puri and Balasore, with permanent elevated housing incentives.",
            "Comprehensive disaster loss database maintained since 1999, enabling systematic tracking of preparedness improvements and quantification of lives saved over time."
        ],
        community: [
            "Trained Civil Defence volunteers in every coastal panchayat serving as last-mile disaster communicators using handheld megaphones and community sirens before landfall.",
            "Fishing community boat registration and pre-storm tracking system, ensuring fishermen are accounted for and harboured at least 48 hours before cyclone landfall.",
            "Post-disaster psychosocial support programme embedded in OSDMA's community recovery framework, addressing trauma and livelihood restoration in affected villages."
        ]
    }
},

westbengal: {
    type: "Flood Prone Region",
    coords: "22.9°N, 87.9°E",
    riskLevel: "High",
    seasonalRisk: "June – October",
    populationAtRisk: "~10 million / year",
    economicImpact: "₹3,000 – ₹7,000 Cr / yr",
    earlyWarning: "IMD Kolkata + DVC Reservoir Warning System",
    agency: "West Bengal State Disaster Management & Civil Defence Dept.",
    preparedness: "Operational — Damodar Valley integration",
    zoneClass: "Flood Zone I — Delta + Tidal",
    keyBodies: ["Ganga / Hugli", "Damodar", "Tista", "Brahmani", "Ichamati"],
    features: [
        "Located in the lower Ganga–Brahmaputra delta with significant tidal influence from the Bay of Bengal through the Sundarbans.",
        "Dense population concentrated in low-lying terrain along the Damodar and Hugli floodplains, dramatically increasing exposure.",
        "Tidal backflow during high-tide events can reverse flood drainage, trapping water and extending inundation periods.",
        "The Damodar Valley Corporation (DVC) reservoir system was designed for flood control but faces increasing pressure beyond design capacity."
    ],
    history: [
        "Regular floods affect Kolkata's southern outskirts and Sundarbans settlements, threatening UNESCO-listed mangrove ecosystems.",
        "The 1978 West Bengal floods remain the state's worst on record, inundating 60,000 villages.",
        "Amphan (2020) caused massive flood damage across coastal districts, displacing 5 million in West Bengal alone.",
        "DVC dam releases during heavy monsoon years have historically caused downstream flooding controversies in Hooghly and Howrah."
    ],
    risk: "Deltaic geomorphology, tidal interactions, and increasing cyclone intensity from the Bay of Bengal create complex flood behaviour that is difficult to manage at the administrative boundary level. Sundarbans face long-term threat from sea level rise compounding flood risk.",
    mitigation: {
        structural: [
            "Damodar Valley Corporation (DVC) embankment reinforcement and spillway upgrades along the Damodar, reducing dam-release flooding in Howrah and Hooghly districts.",
            "Sundarbans sea embankment (bund) repair and mangrove plantation drives on Sagar, Namkhana, and Gosaba islands to reduce tidal ingress into cultivated land.",
            "Kolkata stormwater canal modernisation programme addressing the city's endemic waterlogging through widened outfalls and upgraded pumping stations."
        ],
        policy: [
            "Joint DVC–West Bengal government flood release protocol, preventing uncoordinated dam discharges from triggering avoidable downstream flooding in densely populated districts.",
            "Integrated Coastal Zone Management Plan for the Sundarbans, incorporating community-based mangrove stewardship and sea-level rise projections to 2050.",
            "Cyclone-preparedness protocols aligned with Odisha's zero-casualty framework, with NDRF pre-positioning in South 24 Parganas and East Medinipur before Bay of Bengal cyclone season."
        ],
        community: [
            "Sundarbans island community watercraft-based evacuation training, given the absence of all-weather roads connecting many inhabited islands to the mainland.",
            "Women's self-help group climate-adaptive livelihood programmes in deltaic villages, diversifying income beyond monsoon-cycle agricultural dependence.",
            "School flood education curriculum and simulation drills across all coastal district primary schools, building generational institutional memory of flood response."
        ]
    }
},

up: {
    type: "Flood Prone Region",
    coords: "26.8°N, 80.9°E",
    riskLevel: "Moderate",
    seasonalRisk: "July – September",
    populationAtRisk: "~8 million (eastern districts)",
    economicImpact: "₹2,000 – ₹5,000 Cr / yr",
    earlyWarning: "UP SDMA River Gauge Network (CWRS)",
    agency: "UP State Disaster Management Authority (UPSDMA)",
    preparedness: "Improving — NDRF bases at Varanasi, Lucknow",
    zoneClass: "Flood Zone III — Moderate (Eastern UP Higher)",
    keyBodies: ["Ganga", "Yamuna", "Ghaghra", "Saryu", "Rapti", "Gomti"],
    features: [
        "Large river systems including the Ganga and Yamuna traverse expansive alluvial plains of minimal slope, carrying enormous monsoon volumes.",
        "Eastern Uttar Pradesh districts — particularly Ballia, Gorakhpur, Azamgarh — lie in heavily flood-prone Ghaghra and Saryu basins.",
        "Seasonal monsoon overflow inundates large extents of agricultural land, affecting paddy and sugarcane crops significantly.",
        "Floodwaters spread widely due to the extremely minimal gradient of the Indo-Gangetic plain, creating vast shallow inundation."
    ],
    history: [
        "Eastern districts experience frequent seasonal flooding, affecting millions of smallholder agricultural households annually.",
        "The 2013 Uttarakhand floods upstream sent catastrophic flash floods down the Ganga, affecting UP's hilly and plains districts.",
        "1971 and 1978 floods were among the worst in recorded UP history, affecting over 30 districts.",
        "Gorakhpur's Rapti basin flood events recur almost annually, requiring pre-positioned NDRF and SDRF teams."
    ],
    risk: "Hydrological scale and predictable monsoon surges create recurring but manageable flood cycles. The primary challenge is the sheer geographic scale — UP's river network spans hundreds of thousands of square kilometres with diverse flood regime characteristics across the state.",
    mitigation: {
        structural: [
            "Ganga and Ghaghra embankment repair and extension under the UP Flood Control Department's annual capital works programme, with priority on Gorakhpur and Bahraich districts.",
            "Erosion control structures (spurs and revetments) along the Ghaghra, Rapti, and Sharda rivers protecting vulnerable bank settlements from active channel migration.",
            "Elevation of National Highway segments in perennially flooded districts — Gonda, Bahraich, Sitapur — ensuring post-flood transport and relief supply connectivity."
        ],
        policy: [
            "UP Flood Control Department district-wise inundation modelling linked to Central Water Commission (CWC) river gauge bulletins, enabling 72-hour advance warnings.",
            "Mandatory pre-monsoon SOP: all district collectorates in high-risk zones to pre-stock food, medicines, and rescue boats by June 15 each year.",
            "Timely crop compensation disbursement through the state revenue department to reduce post-flood agrarian distress and prevent debt-driven farmer vulnerability."
        ],
        community: [
            "Aapda Mitra volunteer programme — 6,000 trained community first-responders in flood-prone districts under NDMA's flagship scheme, equipped with rescue kits and communication devices.",
            "Gram Pradhan pre-monsoon flood preparedness meetings mandated across all high-risk blocks, coordinating local evacuation plans with SDMA district units.",
            "Mobile veterinary teams deployed for livestock rescue and vaccination during and after flood events, preventing secondary disease outbreaks in submerged rural areas."
        ]
    }
},

tamilnadu: {
    type: "Flood Prone Region",
    coords: "11.1°N, 78.6°E",
    riskLevel: "Moderate",
    seasonalRisk: "October – December (NE Monsoon)",
    populationAtRisk: "~4 million (NE Monsoon events)",
    economicImpact: "₹1,500 – ₹20,000 Cr (event-based)",
    earlyWarning: "IMD Chennai + TNSDC Reservoir Monitor",
    agency: "Tamil Nadu State Disaster Management Authority (TNSDMA)",
    preparedness: "Improving — Post-2015 upgrades to Chennai drainage",
    zoneClass: "Flood Zone III — Moderate (Coastal Higher)",
    keyBodies: ["Cauvery", "Palar", "Vellar", "Adyar", "Cooum"],
    features: [
        "Tamil Nadu receives rainfall primarily from the northeast monsoon (Oct–Dec) and cyclonic systems from the Bay of Bengal — opposite season to most Indian states.",
        "Urban flooding in Chennai is exacerbated by historically inadequate stormwater drainage capacity relative to extreme rainfall events.",
        "River basins experience short-duration but intense flood pulses, leaving little warning time for downstream communities.",
        "Coastal districts from Cuddalore to Karaikal face combined riverine and storm surge flooding during cyclonic systems."
    ],
    history: [
        "The 2015 Chennai floods, triggered by record northeast monsoon rainfall, caused major infrastructure disruption and an estimated ₹20,000 Cr in economic loss.",
        "Cyclone Vardah (2016) and Cyclone Nivar (2020) both brought heavy rain and wind damage to northern Tamil Nadu's coastal districts.",
        "The 2023 Cyclone Michaung brought exceptional flooding to Chennai for the second time in a decade.",
        "Historic Cauvery river disputes between Karnataka and Tamil Nadu affect water-sharing during dry years but flood management during heavy years."
    ],
    risk: "Cyclone-driven northeast monsoon rainfall patterns are expected to intensify under warming Indian Ocean conditions. Urban heat island effects in Chennai further disrupt local rainfall patterns, increasing the frequency of extreme daily rainfall totals in already low-capacity drainage areas.",
    mitigation: {
        structural: [
            "Chennai Flood Resilience Project: Adyar and Cooum river widening, storm drain expansion, and a designated Chembarambakkam reservoir buffer zone to prevent repeat 2015-style urban inundation.",
            "Coastal protection works along the northern Tamil Nadu coast — seawalls at Cuddalore and Karaikal, and beach nourishment programmes on erosion-prone stretches.",
            "Palar, Vaigai, and Tamiraparani reservoir sediment clearance to restore flood attenuation capacity and reduce uncontrolled spillway releases during northeast monsoon peaks."
        ],
        policy: [
            "Tamil Nadu State Action Plan on Climate Change — flood risk reduction criteria mainstreamed into all district urban planning approvals and building permission processes.",
            "Second venting sluice policy at Chembarambakkam Lake enabling progressive controlled release during October–December, preventing dangerous single-event discharge into Adyar River.",
            "IMD Chennai–TNSDMA nowcast integration for issuing real-time Red alerts to coastal district collectors up to 6 hours ahead of forecast extreme rainfall events."
        ],
        community: [
            "Chennai Resilience Centre: community-facing hub for flood vulnerability maps, preparedness training sessions, and post-disaster citizen services co-located with TNSDMA's operations.",
            "Coromandel coast fisherfolk community warning network: boat withdrawal and coastal hamlet evacuation drills conducted twice annually before northeast monsoon onset.",
            "Chennai corporation ward-level citizen flood response volunteer programme, established after 2015, providing trained first-responders in each of the city's 200 wards."
        ]
    }
},


/* ========================= */
/* EARTHQUAKE ZONES          */
/* ========================= */

uttarakhand: {
    type: "Earthquake Sensitive Zone",
    coords: "30.1°N, 79.0°E",
    riskLevel: "High",
    seasonalRisk: "Year-round (no seasonality)",
    populationAtRisk: "~5 million (mountain zone)",
    economicImpact: "₹5,000 – ₹50,000 Cr (scenario-dependent)",
    earlyWarning: "SEIS-NET seismic monitoring (IIT Roorkee + GSI)",
    agency: "Uttarakhand SDMA + NDMA Seismic Division",
    preparedness: "Improving — BIS earthquake codes partially enforced",
    zoneClass: "Seismic Zone IV — Very High Hazard",
    keyBodies: ["Main Himalayan Thrust", "Main Central Thrust", "Main Boundary Thrust"],
    features: [
        "Located along the Main Himalayan Thrust (MHT) where the Indian Plate subducts beneath the Eurasian Plate at approximately 20mm per year.",
        "Continuous tectonic compression builds seismic strain in the crust, which is periodically released as moderate to large earthquakes.",
        "Fragile slopes of young Himalayan geology amplify secondary hazards — landslides, rockfalls, and debris flows — triggered by even moderate shaking.",
        "River gorges cutting through steeply dipping strata create additional hazard by generating dam-burst floods after earthquake-triggered blockages."
    ],
    history: [
        "The 1991 Uttarkashi earthquake (M6.8) caused widespread structural damage and over 700 deaths across remote Himalayan valleys.",
        "The 1999 Chamoli earthquake (M6.8) again demonstrated the region's vulnerability, causing extensive building collapse.",
        "Frequent micro-tremors (M2–M4) are recorded across the region weekly, indicating ongoing crustal stress accumulation.",
        "The 2013 Kedarnath disaster — a compound event of cloudburst and glacial lake outburst, amplified by earlier seismic disturbance — killed over 5,700 people."
    ],
    risk: "Ongoing plate collision makes this region highly susceptible to future moderate-to-large earthquakes. Seismologists note a 'seismic gap' in the central Himalayas that has not ruptured in centuries — a major Himalayan earthquake here could equal or exceed the 1934 Bihar–Nepal disaster.",
    mitigation: {
        structural: [
            "Seismic retrofitting of all government schools and health centres in Zone IV and V districts under the National Seismic Risk Mitigation Programme, prioritising structures with 1,000+ occupancy.",
            "Debris flow and landslide retention walls along NH-58 (Rishikesh–Badrinath) and NH-94 (Rishikesh–Gangotri) — critical emergency egress routes that must remain passable after major shaking.",
            "Char Dham All-Weather Road Project incorporating slope stabilisation engineering at the 40 highest-risk sections to reduce seismically-triggered landslide closure probability."
        ],
        policy: [
            "IS:1893 and IS:4326 earthquake-resistant building code mandatory enforcement in all new construction approvals across Zone IV and V districts, with structural engineer certification required.",
            "Uttarakhand SDMA multi-hazard early warning system integration — combining seismic, landslide, and glacial lake outburst flood alerts under a single unified NDMA platform.",
            "Strict environmental impact assessment for all new hydropower dam proposals in seismically active river gorges to prevent induced seismicity and compound dam-failure risk."
        ],
        community: [
            "Char Dham pilgrimage site emergency warden programme — 2,000 trained wardens managing earthquake response protocols at sites that can hold 50,000 pilgrims simultaneously.",
            "Community earthquake drill programme run by Uttarakhand SDMA across Garhwal and Kumaon mountain villages, with drop-cover-hold-on training adapted for stone-and-timber vernacular houses.",
            "Traditional dhajji-dewari (timber-laced masonry) construction promoted and technically upgraded as an earthquake-resilient and culturally appropriate housing technique for mountain villages."
        ]
    }
},

gujarat: {
    type: "Earthquake Sensitive Zone",
    coords: "23.2°N, 72.6°E",
    riskLevel: "High",
    seasonalRisk: "Year-round (no seasonality)",
    populationAtRisk: "~2 million (Kachchh, Saurashtra region)",
    economicImpact: "₹25,000 Cr+ (1 major event)",
    earlyWarning: "ISR (Institute of Seismological Research, Gandhinagar)",
    agency: "Gujarat SDMA + ISR Continuous Monitoring",
    preparedness: "Advanced — ISR established post-Bhuj, construction codes upgraded",
    zoneClass: "Seismic Zone V — Highest (Kachchh district)",
    keyBodies: ["Bhuj Fault", "Kachchh Mainland Fault", "Island Belt Fault"],
    features: [
        "The Kachchh region contains ancient Proterozoic-age rift faults that can reactivate without warning despite appearing tectonically quiet for centuries.",
        "Unlike Himalayan subduction quakes, these intraplate earthquakes occur within stable continental crust and generate unusually strong ground shaking relative to magnitude.",
        "Long stress accumulation periods mean earthquakes here are infrequent but extremely powerful when they occur.",
        "Loose alluvial soils along Gulf of Kachchh coastlines amplify seismic waves through liquefaction, significantly increasing structural damage."
    ],
    history: [
        "The 2001 Bhuj earthquake (M7.7) killed over 20,000 people, injured 167,000, and caused approximately ₹22,000 Cr in damage — one of India's deadliest earthquakes.",
        "Bhuj triggered international reassessment of intraplate seismic hazard across the Indian subcontinent.",
        "Post-2001, Gujarat established the Institute of Seismological Research (ISR) and a dense seismic monitoring network across the state.",
        "Aftershocks from Bhuj continued for months, with several above M5.0 causing additional casualties and structural failures."
    ],
    risk: "Hidden intraplate faults in Kachchh create unpredictable seismic hazards despite potentially long quiet periods. Ongoing microseismicity detected by ISR indicates that fault systems remain actively accumulating stress, suggesting future moderate events are likely in the region.",
    mitigation: {
        structural: [
            "Post-Bhuj reconstruction: entire Bhuj city rebuilt under GSDMA supervision with seismic-compliant reinforced concrete frame structures — a global model for earthquake reconstruction.",
            "Gujarat Earthquake Rehabilitation and Reconstruction Agency (GERA) retrofit programme covering 200,000+ rural kutcha houses in Kachchh with RC bands and improved footings.",
            "Lifeline infrastructure (hospitals, water towers, bridges) prioritised for seismic isolation and base-isolation retrofitting in Kachchh, Rajkot, and Jamnagar districts."
        ],
        policy: [
            "Gujarat's post-2001 Building Regulation and Amendment Act: among India's strictest seismic code enforcement frameworks, with mandatory engineer-certified seismic compliance for all new structures.",
            "GSDMA's Disaster Risk Reduction policy integrated into all new industrial zone and SEZ approvals in seismically active zones, requiring site-specific hazard assessment.",
            "Mandatory seismic microzonation maps for all 33 Gujarat districts, published and integrated into every District Disaster Management Plan for land-use guidance."
        ],
        community: [
            "Village Disaster Management Committees (VDMCs) trained, equipped, and regularly exercised in Kachchh, Surendranagar, and Patan under GSDMA's grassroots programme.",
            "School Safety Programme: earthquake drop-cover-hold-on drills mandatory in all Gujarat primary and secondary schools twice annually, reaching 8 million students.",
            "Post-earthquake psychosocial and livelihood recovery support embedded in GSDMA's community resilience network, drawing on lessons from the 3-year post-Bhuj recovery process."
        ]
    }
},

himachal: {
    type: "Earthquake Sensitive Zone",
    coords: "31.1°N, 77.2°E",
    riskLevel: "High",
    seasonalRisk: "Year-round",
    populationAtRisk: "~2 million (hill settlements)",
    economicImpact: "₹2,000 – ₹15,000 Cr (scenario-dependent)",
    earlyWarning: "HP SDMA + GSI seismic network",
    agency: "Himachal Pradesh SDMA",
    preparedness: "Moderate — Remote terrain limits response capacity",
    zoneClass: "Seismic Zone IV — Very High",
    keyBodies: ["Kangra Fault", "Palampur Fault", "Chamba Fault"],
    features: [
        "Part of the seismically active northwest Himalaya with young, actively folded mountains undergoing continuous tectonic compression.",
        "Heavily jointed and fractured rock increases landslide and rockfall probability during and after seismic events.",
        "Deep river valleys concentrate populations in narrow corridors that become inaccessible during earthquake-triggered landslides.",
        "Critical Himalayan infrastructure — roads, tunnels, dams — is exposed to seismic disruption across the state."
    ],
    history: [
        "The 1905 Kangra earthquake (M7.8) remains one of India's most catastrophic historical earthquakes, killing approximately 20,000 people.",
        "Ongoing small-to-moderate seismicity in the Chamba and Kangra areas indicates continued tectonic loading.",
        "Frequent cloudburst–earthquake compound events challenge the state's disaster response across dispersed mountain communities.",
        "HP SDMA has invested significantly in community awareness programs following repeat emergency events."
    ],
    risk: "Active mountain-building processes maintain high seismic vulnerability across Himachal Pradesh. The uneven enforcement of earthquake-resistant building codes in rural areas leaves a substantial proportion of the building stock at risk from even moderate shaking events.",
    mitigation: {
        structural: [
            "Seismic retrofitting of all critical government infrastructure in Zone IV and V areas including 2,000+ government schools in remote valleys, using RC jacketing and shear wall additions.",
            "Slope stabilisation works on key NH-3 (Manali–Leh) and NH-5 (Shimla–Kalpa) corridors to maintain critical post-earthquake connectivity for relief access and evacuation.",
            "Hydropower dam seismic safety reviews under CWC's national dam safety programme, with mandatory structural upgrades for all large dams in seismically active Zone V areas."
        ],
        policy: [
            "Himachal Pradesh Building Code enforcement: earthquake-resistant construction standards made mandatory in all new approvals processed through district town and country planning offices.",
            "HPSDMA multi-hazard risk maps integrating seismic, landslide, and flood hazard layers for each district, published for planning and insurance purposes.",
            "Construction restrictions on highly unstable glacial moraine zones and ridge-top sites that are prone to seismically triggered catastrophic slope failures."
        ],
        community: [
            "Community-based mountain rescue teams in Spiti, Kinnaur, and Chamba trained for post-earthquake debris search and rescue in terrain inaccessible to standard emergency vehicles.",
            "Kath-kuni (stone-and-wood interlock) vernacular construction promoted and technically documented as an inherently earthquake-resilient traditional building technique for mountain households.",
            "Village-level early warning dissemination through gram panchayat networks in areas where mobile and internet connectivity is seasonal and unreliable during disaster events."
        ]
    }
},

kashmir: {
    type: "Earthquake Sensitive Zone",
    coords: "34.1°N, 74.8°E",
    displayName: "Jammu & Kashmir",
    riskLevel: "High",
    seasonalRisk: "Year-round",
    populationAtRisk: "~3 million (Kashmir Valley)",
    economicImpact: "₹5,000 – ₹30,000 Cr (scenario)",
    earlyWarning: "Wadia Institute of Himalayan Geology seismic network",
    agency: "J&K SDMA + NDMA Himalayan Seismic Division",
    preparedness: "Improving — Post-2005 reconstruction ongoing",
    zoneClass: "Seismic Zone V — Highest (Kashmir Valley)",
    keyBodies: ["Pir Panjal Fault", "Balapur Fault", "Zanskar Fault"],
    features: [
        "Situated in one of the most tectonically compressed zones of the northwest Himalaya, with multiple active fault systems intersecting under the Kashmir Valley.",
        "The Kashmir Valley is underlain by deep lacustrine sediment deposits that amplify seismic wave intensity through basin resonance effects.",
        "Soft sediment fills of the valley act as a natural amplifier — a scenario described by seismologists as 'shaking in a bowl'.",
        "Historically, the valley has been struck by multiple devastating earthquakes, and strain energy continues to accumulate."
    ],
    history: [
        "Multiple destructive earthquakes throughout recorded history have repeatedly impacted settlements across the Kashmir Valley.",
        "The 2005 Kashmir earthquake (M7.6), centred in Pakistan-administered Kashmir, killed over 79,000 people and was one of history's most destructive.",
        "Indian-administered Kashmir suffered thousands of casualties and total structural collapse across multiple border districts.",
        "The 2019 Mirpur earthquake (M5.8) demonstrated continued regional seismic activity with significant building damage."
    ],
    risk: "Geological compression, basin amplification effects, and historical seismic gaps combine to create severe earthquake damage potential for the Kashmir Valley. Population density in Srinagar and surrounds represents one of South Asia's most concentrated seismic risk concentrations.",
    mitigation: {
        structural: [
            "Retrofitting of unreinforced masonry and deodar wood-frame buildings in Srinagar's old city — the highest population density area in Zone V — using RC jacketing and external bracing systems.",
            "Jhelum river flood embankment repairs with integrated seismic structural safety, addressing the compound flood-earthquake risk in the Kashmir Valley's low-lying settlements.",
            "Strategic lifeline infrastructure assessment and upgrade — hospitals, bridges, and water supply systems — under NDMA's dedicated J&K seismic resilience programme."
        ],
        policy: [
            "J&K DDMA seismic vulnerability assessment of all public buildings in Srinagar, Baramulla, and Anantnag, with mandatory structural safety certificates for continued occupancy.",
            "Building permission system reform: seismic compliance certification now mandatory in all J&K municipal areas following structural failures during the 2005 Uri earthquake.",
            "Cross-border seismicity data-sharing coordination between IMD and Pakistan Meteorological Department for better regional hazard characterisation of shared fault systems."
        ],
        community: [
            "Kashmir valley earthquake preparedness programme — NDMA training modules adapted into Kashmiri-language resources, integrating cultural context and local communication channels.",
            "Wular and Dal Lake fishing community preparedness programme for compound earthquake-flood scenarios, given proximity to the Jhelum floodplain.",
            "Taq (timber-framed masonry) construction promoted and technically documented as a proven earthquake-resilient traditional Kashmiri building technique for rural housing."
        ]
    }
},

sikkim: {
    type: "Earthquake Sensitive Zone",
    coords: "27.5°N, 88.5°E",
    riskLevel: "High",
    seasonalRisk: "Year-round",
    populationAtRisk: "~600,000 (state + high tourist density)",
    economicImpact: "₹3,000 – ₹8,000 Cr (scenario)",
    earlyWarning: "IIT Bombay + GSI Eastern Seismic Network",
    agency: "Sikkim SDMA",
    preparedness: "Improving — NDRF forward post established post-2011",
    zoneClass: "Seismic Zone IV — Very High",
    keyBodies: ["Main Himalayan Thrust (Eastern)", "South Tibetan Detachment", "Tista Fault"],
    features: [
        "Located near the eastern Himalayan syntaxis — a complex structural zone where tectonic forces from multiple directions converge.",
        "Highly fractured Himalayan crystalline geology leads to extreme sensitivity to even moderate seismic events.",
        "Steep terrain and high rainfall combine post-earthquake to produce secondary debris flows and landslide-dammed lakes.",
        "Infrastructure in Sikkim — roads, bridges, hydropower dams — is critically exposed to seismic disruption across narrow mountain corridors."
    ],
    history: [
        "The 2011 Sikkim earthquake (M6.9) killed 111 people, triggered thousands of landslides, and cut off large parts of the state for weeks.",
        "Regular M4–M5 earthquakes are recorded across the state, indicating active fault systems.",
        "Glacial Lake Outburst Floods (GLOFs) triggered or loosened by seismic events are an increasing secondary hazard in Sikkim.",
        "The 2023 glacial lake outburst in the Tista basin — partially linked to seismic loosening of moraine — caused catastrophic flooding downstream."
    ],
    risk: "Ongoing tectonic convergence at the eastern Himalayan syntaxis ensures continued high seismic activity. The compounding risk from seismically-triggered glacial lake outbursts makes Sikkim one of the few states facing genuine earthquake–GLOF compound events.",
    mitigation: {
        structural: [
            "Seismic vulnerability assessment and retrofitting of Gangtok's dense mid-rise residential stock, applying lessons from the 2011 M6.9 earthquake that exposed widespread soft-storey collapse risk.",
            "GLOF monitoring sensors installed at South Lhonak Lake and 12 other critical high-altitude glacial lakes, providing early warning for populations in downstream valleys.",
            "NH-10 (Siliguri–Gangtok) slope stabilisation programme with rockfall nets and debris retention walls to maintain post-earthquake connectivity — Sikkim's only major road link."
        ],
        policy: [
            "Sikkim Building Code 2015: one of India's first integrated seismic and GLOF risk-informed building regulations for mountain states, mandating site-specific hazard assessments.",
            "Teesta River hydropower cascade seismic safety review — structural vulnerability assessment of all 7 major dams on the Teesta following 2011 earthquake damage to two facilities.",
            "GLOF early warning system linked to NDMA's national dashboard for real-time glacial lake monitoring and automated downstream alert dissemination."
        ],
        community: [
            "Mountain community earthquake preparedness programme integrating Buddhist monastery networks as community shelter hubs and coordination centres during seismic emergencies.",
            "Trekking guide and homestay operator emergency response community: first line of tourist safety during seismic events, trained by Sikkim Tourism Department and SDMA.",
            "GLOF evacuation route mapping and regular drills in Lachen and Lachung valleys, where communities live directly below several critically monitored glacial lakes."
        ]
    }
},

arunachal: {
    type: "Earthquake Sensitive Zone",
    coords: "28.2°N, 94.7°E",
    riskLevel: "High",
    seasonalRisk: "Year-round",
    populationAtRisk: "~1.5 million (dispersed mountain communities)",
    economicImpact: "High uncertainty — remote terrain",
    earlyWarning: "IMD–NEIST Seismic Network (partial coverage)",
    agency: "Arunachal Pradesh SDMA",
    preparedness: "Limited — remote terrain constrains response",
    zoneClass: "Seismic Zone V — Highest",
    keyBodies: ["Mishmi Thrust", "Po Chu Fault", "Lohit Fault"],
    features: [
        "Complex interaction between the Himalayan subduction system and the Indo-Burma tectonic arc produces some of India's most intense seismic activity.",
        "Highly deformed crustal structures with multiple active fault systems crossing the state in different orientations.",
        "Remote mountain terrain means earthquake effects can go unmeasured for extended periods due to lack of dense monitoring infrastructure.",
        "Large river systems — Siang, Lohit, Dibang — are at high risk of earthquake-triggered landslide dams and catastrophic breakout floods."
    ],
    history: [
        "The 1950 Assam–Tibet earthquake (M8.6), one of the 10 largest globally in the 20th century, devastated Arunachal and eastern Assam.",
        "The 1950 event triggered massive river blockages and subsequent flood waves that reshaped valley morphology across the Brahmaputra system.",
        "Frequent moderate earthquakes (M4–M5) are recorded monthly across the region, indicating chronic tectonic activity.",
        "Poor road connectivity means earthquake damage often remains undocumented for days in remote valley communities."
    ],
    risk: "Plate boundary interactions between the Indian plate and the Burma arc generate persistent and intense seismic potential. Arunachal Pradesh faces one of India's highest potential seismic hazards — a major earthquake in a densely mountainous area with limited response capacity.",
    mitigation: {
        structural: [
            "Seismically resistant modular bridge designs on all National Highways in Zone V, using precast spans that can be rapidly replaced after earthquake-induced bridge failure isolates districts.",
            "Landslide and debris-flow monitoring network along the Siang, Dibang, and Lohit valleys — rivers prone to catastrophic natural dam formation after major seismic events.",
            "Seismic vulnerability assessment programme for all district headquarters government buildings funded under NDMA's dedicated North-East special allocation."
        ],
        policy: [
            "Arunachal Pradesh Building Regulation Act: earthquake-resistant construction standards extended beyond municipal limits into rural areas, with panchayat-level mason certification schemes.",
            "Cross-border coordination protocol with China's Geohazard Early Warning System for advance notice of upstream Siang River blockages from earthquake-triggered landslides.",
            "NDMA North-East multi-hazard contingency planning incorporating protocols for extended communication blackout following a major Zone V earthquake in remote terrain."
        ],
        community: [
            "Village Emergency Response Teams (VERTs) trained in all 25 districts with earthquake first-response skills adapted for remote highland terrain where NDRF response may take 72+ hours.",
            "Traditional bamboo and timber construction techniques documented and promoted as inherently flexible and earthquake-resilient alternatives to non-engineered masonry.",
            "Satellite phone network for panchayat emergency communication, providing a backup channel when cellular infrastructure is destroyed in a major earthquake."
        ]
    }
},

andaman: {
    type: "Earthquake Sensitive Zone",
    coords: "11.7°N, 92.7°E",
    riskLevel: "High",
    seasonalRisk: "Year-round",
    populationAtRisk: "~400,000 (islands) + regional tsunami exposure",
    economicImpact: "Catastrophic potential (tsunami scenario)",
    earlyWarning: "INCOIS Indian Tsunami Early Warning System (ITEWS)",
    agency: "Andaman & Nicobar SDMA + NDMA Tsunami Division",
    preparedness: "Advanced — ITEWS operational since 2007",
    zoneClass: "Seismic Zone V — Highest + Tsunami Zone",
    keyBodies: ["Andaman Subduction Zone", "West Andaman Fault", "Sumatra Fault (proximal)"],
    features: [
        "Island arc located along an active oceanic subduction boundary — the Indian Ocean plate descends beneath the Burma plate at high rates.",
        "Oceanic plate movement produces frequent offshore earthquakes at shallow depths, highly efficient at generating destructive tsunamis.",
        "The region sits within 500 km of the Sumatra megathrust rupture zone — among the world's most seismically productive fault systems.",
        "Submarine landslides triggered by offshore earthquakes can generate locally devastating tsunamis even from moderate events."
    ],
    history: [
        "The 2004 Indian Ocean earthquake (M9.1) off Sumatra was one of the largest ever recorded; it generated catastrophic tsunamis across the Andaman and Nicobar Islands, killing thousands.",
        "Nicobar Islands were the most devastated Indian territory — entire settlements were obliterated by wave run-up exceeding 15 metres.",
        "Regular M5–M6 earthquakes occur monthly along the Andaman subduction zone, indicating a constantly stressed system.",
        "Post-2004, INCOIS established the Indian Tsunami Early Warning System, now providing 8–30 minute warnings across the Indian Ocean region."
    ],
    risk: "Subduction-driven tectonics make the Andaman and Nicobar Islands one of India's most dynamic and dangerous seismic environments. The risk extends beyond the islands — a major submarine rupture here could generate tsunami waves reaching the entire eastern coast of India within 2–3 hours.",
    mitigation: {
        structural: [
            "Indian Tsunami Early Warning System (INCOIS, Hyderabad): provides 8–30 minute advance warnings for the Andaman and Nicobar Islands and all Indian Ocean rim nations.",
            "Elevated coastal infrastructure policy: all new hospitals, emergency facilities, and critical roads sited above the 15-metre tsunami run-up level mapped from 2004 wave evidence.",
            "Seismically designed modular harbour infrastructure enabling rapid vessel-based rescue operations around the island arc in the aftermath of a major submarine earthquake."
        ],
        policy: [
            "Island-wide tsunami evacuation route signage and vertical evacuation building designation completed by ANDMA across all 38 permanently inhabited Andaman and Nicobar Islands.",
            "Strict 200-metre coastal construction setback enforcement from the High Tide Line on all low-lying islands, with demolition orders for non-compliant structures.",
            "INCOIS–ANDMA joint tsunami drill protocol: mandatory annual full-scale ocean-to-inland evacuation drills across all permanently inhabited islands, assessed by NDMA."
        ],
        community: [
            "INCOIS Community Tsunami Awareness Programme: travelling exhibition and training modules deployed annually across island schools and fishing communities.",
            "Nicobar tribal community integration into tsunami warning dissemination — culturally appropriate communication protocols developed with the tribal welfare department.",
            "Fishing and maritime community emergency light-and-horn signal system: manual backup alert protocol for coastal villages when electronic warning infrastructure fails."
        ]
    }
}

};


/* ========================= */
/* DYNAMIC PAGE LOADER       */
/* (state.html uses this)    */
/* ========================= */

if (typeof window !== 'undefined' && window.location.pathname.includes('state.html')) {
    // Handled inline in state.html script block
}

/* ========================= */
/* CHART DATA                */
/* ========================= */

const chartData = {

    /* FLOOD ZONES — Bar chart: years vs affected (millions) */
    assam: {
        type: "bar",
        title: "Annual People Affected (millions)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [5.2, 3.1, 4.8, 3.6, 5.5, 4.2, 3.9],
        color: "#00b4d8"
    },
    bihar: {
        type: "bar",
        title: "Annual People Affected (millions)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [18.5, 12.0, 16.8, 14.3, 19.2, 15.7, 13.9],
        color: "#00b4d8"
    },
    kerala: {
        type: "bar",
        title: "Economic Loss (₹ Cr, thousands)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [0.8, 31.0, 4.2, 2.1, 3.8, 2.5, 3.1],
        color: "#00b4d8"
    },
    maharashtra: {
        type: "bar",
        title: "Districts Affected per Flood Event",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [9, 11, 14, 8, 17, 12, 10],
        color: "#00b4d8"
    },
    odisha: {
        type: "bar",
        title: "Evacuations per Major Event (lakhs)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [3.2, 2.8, 12.0, 4.5, 3.9, 2.1, 5.6],
        color: "#00b4d8"
    },
    westbengal: {
        type: "bar",
        title: "Annual People Affected (millions)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [6.3, 4.8, 5.5, 9.1, 7.2, 4.4, 5.8],
        color: "#00b4d8"
    },
    up: {
        type: "bar",
        title: "Districts Flooded Annually",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [18, 22, 15, 20, 24, 17, 19],
        color: "#00b4d8"
    },
    tamilnadu: {
        type: "bar",
        title: "Economic Loss (₹ Cr, thousands)",
        labels: ["2017","2018","2019","2020","2021","2022","2023"],
        values: [1.2, 0.9, 2.4, 1.8, 3.1, 2.0, 2.7],
        color: "#00b4d8"
    },

    /* EARTHQUAKE ZONES — Pie chart: risk factor breakdown */
    uttarakhand: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Tectonic Strain","Slope Instability","Infra. Exposure","Population Density","Flash Flood Risk"],
        values: [35, 25, 15, 15, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    gujarat: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Intraplate Fault","Soil Liquefaction","Urban Density","Infra. Age","Seismic Gap"],
        values: [30, 20, 25, 15, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    himachal: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Tectonic Compression","Landslide Risk","Remote Access","Infra. Exposure","Old Building Stock"],
        values: [30, 28, 18, 14, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    kashmir: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Fault Convergence","Basin Amplification","Pop. Density","Infra. Vulnerability","Political Complexity"],
        values: [32, 24, 20, 14, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    sikkim: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Himalayan Thrust","GLOF Risk","Steep Terrain","Remote Access","Dam Vulnerability"],
        values: [28, 25, 22, 15, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    arunachal: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Plate Boundary","Landslide Dams","Remote Terrain","Sparse Monitoring","River Blockage Risk"],
        values: [35, 22, 20, 13, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    },
    andaman: {
        type: "pie",
        title: "Seismic Risk Factor Distribution",
        labels: ["Subduction Zone","Tsunami Risk","Island Isolation","Submarine Slides","Ocean Depth"],
        values: [30, 30, 18, 12, 10],
        colors: ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#74c0fc"]
    }
};
