// Map layers and game content for the three SL core units.

const WB = 'World Bank WDI';
const OWID = 'Our World in Data (Global Carbon Budget)';
const OWIDE = 'Our World in Data (Energy Institute)';

window.LAYERS = {
  reg:   { name: 'World regions', cat: true, src: 'World Bank regions', note: 'The seven World Bank regions. Learn where each one starts and stops: exam answers use these names.' },
  inc:   { name: 'Income groups', cat: true, src: 'World Bank income classification', note: 'Low income is concentrated in Sub-Saharan Africa. High income covers North America, most of Europe, the Gulf, Japan, South Korea and Australia.' },
  fert:  { name: 'Fertility rate', u: 'children per woman', bins: [1.5, 2.1, 3, 4, 5], src: WB, note: 'Highest across the Sahel and Central Africa (Chad, Niger, DR Congo near 6). Most of Europe, East Asia and the Americas are below replacement level (2.1).' },
  young: { name: 'Share aged under 15', u: '% of population', bins: [15, 20, 30, 40], src: WB, note: 'Youthful populations: about 40% under 15 in most of Sub-Saharan Africa, against 10 to 15% in East Asia and Europe.' },
  old:   { name: 'Share aged 65+', u: '% of population', bins: [5, 10, 15, 20], src: WB, note: 'Ageing is concentrated in Europe, Japan, South Korea and North America. 20% or more is a "super-aged" society.' },
  dep:   { name: 'Dependency ratio', u: 'dependants per 100 working-age', bins: [45, 55, 65, 75], src: WB, note: 'High in Sub-Saharan Africa because of children, and high in Japan and southern Europe because of the elderly. Lowest in the Gulf, where migrant workers inflate the working-age group.' },
  nir:   { name: 'Natural increase', u: '% per year', bins: [0, 0.5, 1.5, 2.5], src: WB, note: 'Above 2.5% a year across much of Sub-Saharan Africa. Negative (more deaths than births) across Eastern Europe, Japan and South Korea.' },
  urban: { name: 'Urban share of population', u: '% of population', bins: [30, 50, 70, 85], src: WB, note: 'Most urban in the Americas, Europe and the Gulf. Least urban in parts of Africa (Niger, Malawi under 20%) and South Asia.' },
  life:  { name: 'Life expectancy', u: 'years', bins: [60, 65, 70, 75, 80], src: WB, note: 'Lowest in Central and West Africa (Chad, Nigeria about 55). Highest in Japan, Western Europe and Australia, above 80.' },
  dens:  { name: 'Population density', u: 'people per km²', bins: [10, 50, 100, 250, 500], src: WB, note: 'Dense in South Asia, East Asia and Western Europe. Sparse in deserts, tundra and rainforest: Mongolia, Australia, Canada, Russia.' },
  gdp:   { name: 'GDP per person', u: 'US$', bins: [1000, 4000, 12000, 30000, 60000], src: WB, note: 'The rich world: North America, Western Europe, the Gulf, Japan, Australia. Under US$1,000 in parts of Sub-Saharan Africa.' },
  co2pc: { name: 'CO₂ per person', u: 'tonnes per year', bins: [1, 2.5, 5, 10, 15], src: OWID, note: 'Highest in the Gulf oil states, North America and Australia. Below 1 tonne across most of Sub-Saharan Africa.' },
  co2:   { name: 'Total CO₂ emissions', u: 'million tonnes per year', bins: [10, 50, 200, 1000, 5000], src: OWID, note: 'China emits most in total, then the USA and India. Totals reward big populations, so compare with the per-person map.' },
  cumco2:{ name: 'Share of all CO₂ since 1750', u: '% of world total', bins: [0.1, 0.5, 1, 3, 10], src: OWID, note: 'The USA has emitted the most in history (about 23%), then China (about 16%). Most of Africa has contributed almost nothing.' },
  warm:  { name: 'Share of global warming caused', u: '% of warming from greenhouse gases', bins: [0.1, 0.5, 1, 3, 8], src: OWID, note: 'Includes methane and land use, so Brazil and Indonesia rank higher here than on fossil CO₂ alone.' },
  water: { name: 'Water stress', u: '% of renewable freshwater withdrawn', bins: [25, 50, 75, 100], src: WB + ' (FAO, SDG 6.4.2)', note: 'Above 100% means withdrawing more than is renewed: the Gulf, North Africa and Central Asia. Low across the wet tropics.' },
  renew: { name: 'Renewables share of energy', u: '% of primary energy', bins: [5, 10, 20, 40, 60], src: OWIDE, note: 'High where hydro and geothermal are plentiful: Iceland, Norway, Sweden, Brazil. Grey means no data. Most of Africa is missing, so be careful with regional claims.' },
  fossil:{ name: 'Fossil fuel share of energy', u: '% of primary energy', bins: [50, 70, 80, 90], src: OWIDE, note: 'Close to 100% in the Gulf and Central Asia. Lowest in the Nordic countries. Grey means no data.' },
  energy:{ name: 'Energy use per person', u: 'kWh per year', bins: [2000, 10000, 25000, 50000, 100000], src: OWIDE, note: 'Gulf states and North America use the most per person. Much of Sub-Saharan Africa uses under 2,000 kWh.' }
};

window.REGIONS = {
  'Sub-Saharan Africa': '#e07b39',
  'Middle East, N. Africa, Afghanistan & Pakistan': '#e3b448',
  'South Asia': '#8a5a9e',
  'East Asia & Pacific': '#c2464d',
  'Europe & Central Asia': '#3d7cb8',
  'Latin America & Caribbean': '#4a9a73',
  'North America': '#5b6b80'
};
window.INCOMES = { 'Low income': '#8e2c3a', 'Lower middle income': '#e07b39', 'Upper middle income': '#e9c46a', 'High income': '#3d7cb8' };

window.UNITS = [
{
  id: 'pop', name: 'Population', home: 'fert',
  headline: 'Fertility is highest across Sub-Saharan Africa and below replacement in most of Europe and East Asia',
  layers: ['fert', 'young', 'old', 'dep', 'nir', 'urban', 'life', 'dens', 'gdp'],
  pairs: [['gdp', 'fert', 'GDP per person rises', ['because more girls stay in education and work, so children cost more in lost income', 'because richer countries have more farmland', 'because richer countries are colder', 'because GDP is measured in US$']]],
  pairs2: [['life', 'fert', 'life expectancy rises', ['because when fewer children die, families do not need as many births', 'because older people have more children', 'because life expectancy causes urbanisation', 'because the data is from different years']],
           ['urban', 'fert', 'urban share rises', ['because in cities children are costly and do not work on farms', 'because cities have fewer women', 'because urban areas are colder', 'because rural people are counted twice']],
           ['gdp', 'old', 'GDP per person rises', ['because better healthcare and lower fertility raise the share of older people', 'because richer countries import older people', 'because young people emigrate from all rich countries', 'because GDP counts pensions']]],
  chains: [
    { t: 'Why populations boom (DTM stage 2)', s: ['Clean water, vaccines and healthcare spread', 'Death rate falls, especially for infants', 'Birth rate stays high for a generation', 'Natural increase is rapid', 'The pyramid gets a wide, youthful base'] },
    { t: 'From falling fertility to ageing', s: ['More women stay in education and work', 'First births happen later', 'Fertility falls below 2.1', 'Fewer young people join the workforce', 'Old-age dependency rises', 'Pension and care costs rise'] },
    { t: 'The demographic dividend', s: ['Fertility falls', 'The working-age share rises', 'Fewer dependants per worker', 'More savings and investment in education', 'Faster growth, if there are enough jobs'] },
    { t: 'How a megacity grows', s: ['Few farm jobs in rural areas (push)', 'Young adults move to the city for work (pull)', 'They have children in the city', 'Housing demand outpaces supply', 'Informal settlements spread onto marginal land'] },
    { t: 'Drought to forced migration', s: ['Rains fail for several seasons', 'Crops fail and livestock die', 'Food prices rise and incomes collapse', 'Families move to towns or camps for aid', 'They become IDPs, or refugees if they cross a border'] },
    { t: 'What migration does to the origin area', s: ['Young adults leave rural areas', 'The rural population ages', 'Fewer workers for farms and services', 'Remittances are sent home', 'Rural families depend more on the city'] }
  ],
  sorts: [
    { t: 'Push or pull?', a: 'Push', b: 'Pull', items: [['Civil war', 0], ['Drought', 0], ['Unemployment', 0], ['Persecution', 0], ['Soil erosion', 0], ['Poor healthcare', 0], ['Higher wages', 1], ['Better schools', 1], ['Family already there', 1], ['Political freedom', 1], ['Safety', 1], ['Factory jobs', 1]] },
    { t: 'Pro-natalist or anti-natalist?', a: 'Pro-natalist', b: 'Anti-natalist', items: [['Paid parental leave', 0], ['Baby bonus payments', 0], ['Subsidised childcare', 0], ['Tax cuts for big families', 0], ['Housing priority for parents', 0], ['Free contraception', 1], ['Legal limit on family size', 1], ['Fines for extra children', 1], ['Raising the minimum marriage age', 1], ['Family planning campaigns', 1]] },
    { t: 'Physical or human factor in distribution?', a: 'Physical', b: 'Human', items: [['High altitude', 0], ['Desert climate', 0], ['Fertile soil', 0], ['Access to fresh water', 0], ['Malaria risk', 0], ['Rugged relief', 0], ['Government policy', 1], ['Job opportunities', 1], ['Transport links', 1], ['Conflict', 1], ['Ports and trade', 1], ['Services like hospitals', 1]] },
    { t: 'Youthful or ageing population problem?', a: 'Youthful', b: 'Ageing', items: [['Not enough school places', 0], ['Youth unemployment', 0], ['High demand for maternity care', 0], ['Fast-growing cities', 0], ['Rising pension costs', 1], ['Labour shortages', 1], ['Demand for care homes', 1], ['Closing schools', 1], ['Shrinking tax base', 1]] }
  ],
  diagrams: ['dtm', 'pyramid', 'lee'],
  flaws: [0, 1, 2, 3, 7]
},
{
  id: 'climate', name: 'Climate', home: 'co2pc',
  headline: 'The richest countries emit the most per person, while the lowest emitters are mostly in Sub-Saharan Africa',
  layers: ['co2pc', 'co2', 'cumco2', 'warm', 'gdp', 'inc'],
  pairs: [['gdp', 'co2pc', 'GDP per person rises', ['because richer people use more energy for transport, heating and goods', 'because richer countries are closer to the equator', 'because CO₂ is measured per person', 'because poorer countries plant more trees']]],
  pairs2: [['energy', 'co2pc', 'energy use per person rises', ['because most energy still comes from burning fossil fuels', 'because energy is measured in kWh', 'because CO₂ makes people use more energy', 'because cold countries emit nothing']]],
  chains: [
    { t: 'The enhanced greenhouse effect', s: ['Fossil fuels are burned', 'CO₂ concentration rises (about 280 ppm before 1750, over 420 ppm now)', 'More outgoing longwave radiation is absorbed', 'Greenhouse gases re-radiate heat back to the surface', 'Global mean temperature rises'] },
    { t: 'Ice-albedo feedback', s: ['The Arctic warms', 'Sea ice and snow melt', 'Darker ocean and land are exposed', 'Albedo falls, so less sunlight is reflected', 'More heat is absorbed', 'Even more ice melts (positive feedback)'] },
    { t: 'Permafrost feedback', s: ['Warming thaws permafrost', 'Frozen organic matter decomposes', 'Methane and CO₂ are released', 'Greenhouse gas concentration rises', 'Warming speeds up (positive feedback)'] },
    { t: 'Sea level rise and coasts', s: ['Oceans warm and expand, ice sheets melt', 'Sea level rises', 'Storm surges reach further inland', 'Low-lying coasts flood more often', 'Salt water spoils farmland and wells', 'People adapt or migrate'] },
    { t: 'Why low-income places are more vulnerable', s: ['Low household and government income', 'Little money for defences and insurance', 'Many people rely on rain-fed farming', 'A drought or flood hits incomes directly', 'Recovery is slow, so the next hazard hits harder'] },
    { t: 'Ocean acidification', s: ['The ocean absorbs CO₂', 'Carbonic acid forms and pH falls', 'Less carbonate for shells and coral', 'Reefs and shellfish weaken', 'Fisheries and coastal protection decline'] }
  ],
  sorts: [
    { t: 'Mitigation or adaptation?', a: 'Mitigation', b: 'Adaptation', items: [['Replacing coal power with solar', 0], ['Carbon tax', 0], ['Reforestation', 0], ['Carbon capture and storage', 0], ['Electric vehicles', 0], ['Building sea walls', 1], ['Drought-resistant crops', 1], ['Flood early-warning systems', 1], ['Houses on stilts', 1], ['Managed retreat from the coast', 1], ['Rainwater harvesting', 1]] },
    { t: 'Natural or human cause of climate change?', a: 'Natural', b: 'Human', items: [['Changes in solar output', 0], ['Volcanic eruptions', 0], ['Milankovitch cycles (Earth\'s orbit)', 0], ['El Niño', 0], ['Burning fossil fuels', 1], ['Deforestation', 1], ['Cattle and rice farming', 1], ['Cement production', 1], ['Nitrogen fertilisers', 1]] },
    { t: 'Positive or negative feedback?', a: 'Positive (amplifies)', b: 'Negative (dampens)', items: [['Melting ice lowers albedo', 0], ['Thawing permafrost releases methane', 0], ['Warmer air holds more water vapour', 0], ['Forest dieback releases CO₂', 0], ['More CO₂ boosts plant growth', 1], ['More low cloud reflects sunlight', 1], ['Faster rock weathering absorbs CO₂', 1]] },
    { t: 'Greenhouse gas or not?', a: 'Greenhouse gas', b: 'Not a greenhouse gas', items: [['Carbon dioxide', 0], ['Methane', 0], ['Nitrous oxide', 0], ['Water vapour', 0], ['CFCs', 0], ['Nitrogen', 1], ['Oxygen', 1], ['Argon', 1]] }
  ],
  diagrams: ['energy', 'carbon'],
  flaws: [4, 1, 5, 6, 7]
},
{
  id: 'res', name: 'Resources', home: 'water',
  headline: 'Water stress is most severe across the Middle East, North Africa and Central Asia',
  layers: ['water', 'energy', 'renew', 'fossil', 'gdp', 'dens'],
  pairs: [['gdp', 'energy', 'GDP per person rises', ['because richer households and industries use more energy for heating, cooling, transport and goods', 'because energy is cheaper in poor countries', 'because richer countries have more sunlight', 'because GDP includes energy prices only']]],
  pairs2: [['renew', 'co2pc', 'the renewable share rises', ['because less energy comes from burning fossil fuels', 'because renewable countries are smaller', 'because renewables absorb CO₂', 'because the data is per person']]],
  chains: [
    { t: 'A growing middle class', s: ['Incomes rise in emerging economies', 'The global middle class grows', 'Diets shift to more meat and dairy', 'More land and water are used for animal feed', 'Pressure on water and land rises'] },
    { t: 'The water-energy-food nexus', s: ['Groundwater is pumped for irrigation', 'Pumping needs electricity or diesel', 'Energy demand and emissions rise', 'Water tables fall', 'Farmers drill deeper, using even more energy'] },
    { t: 'Malthus', s: ['Population grows geometrically (1, 2, 4, 8)', 'Food supply grows arithmetically (1, 2, 3, 4)', 'Population outstrips food supply', 'Famine, disease and war act as checks', 'Population falls back'] },
    { t: 'Boserup', s: ['Population grows', 'Pressure on the food supply rises', 'Farmers innovate: irrigation, fertiliser, new seeds', 'Food production rises', 'The larger population can be fed'] },
    { t: 'Biofuels and food prices', s: ['Governments subsidise biofuels to cut oil use', 'Farmland switches from food to energy crops', 'Less land grows food', 'Food prices rise', 'Poor households spend more of their income on food'] },
    { t: 'Desalination in dry, rich states', s: ['Low rainfall and few rivers', 'Withdrawals exceed renewable supply', 'Desalination plants are built', 'They use huge amounts of energy, mostly fossil fuel', 'Emissions rise and brine is dumped at sea'] }
  ],
  sorts: [
    { t: 'Renewable or non-renewable?', a: 'Renewable', b: 'Non-renewable', items: [['Solar', 0], ['Wind', 0], ['Hydroelectric', 0], ['Geothermal', 0], ['Biomass', 0], ['Tidal', 0], ['Coal', 1], ['Oil', 1], ['Natural gas', 1], ['Uranium (nuclear)', 1], ['Peat', 1]] },
    { t: 'Malthus or Boserup?', a: 'Malthus', b: 'Boserup', items: [['Food grows arithmetically', 0], ['Famine, disease and war as checks', 0], ['Later marriage as a preventive check', 0], ['Resources set a hard limit', 0], ['Necessity is the mother of invention', 1], ['Population growth drives innovation', 1], ['The Green Revolution', 1], ['Farming intensifies under pressure', 1]] },
    { t: 'Physical or economic water scarcity?', a: 'Physical', b: 'Economic', items: [['Low rainfall', 0], ['Aquifers pumped dry', 0], ['Desert climate', 0], ['Shrinking glaciers', 0], ['No money for pipes', 1], ['No water treatment plants', 1], ['Water too expensive to buy', 1], ['Wells never built', 1]] },
    { t: 'Linear or circular economy?', a: 'Linear', b: 'Circular', items: [['Take, make, throw away', 0], ['Single-use plastic', 0], ['Sending waste to landfill', 0], ['Built-in obsolescence', 0], ['Repair and reuse', 1], ['Recycling materials', 1], ['Designing products to come apart', 1], ['Leasing instead of buying', 1]] }
  ],
  diagrams: ['nexus', 'malthus'],
  flaws: [3, 5, 6, 7, 2]
}];

// Section B practice: pick the strongest reliability criticism.
window.FLAWS = [
 { s: 'A map shows Syrian refugees hosted by each country, as absolute numbers. Lebanon looks small next to Turkey.', o: ['It uses absolute numbers, so it hides how big the burden is relative to Lebanon\'s small population', 'The colours are not bright enough', 'It has no title font', 'Turkey is coloured red'], why: 'Absolute vs per capita. Mr Carroll rewards this over design points.' },
 { s: 'A 2005 chart of fertility rates is used to describe countries today.', o: ['The data is out of date. Fertility has changed a lot since 2005 in many countries', 'The chart is a bar chart, not a pie chart', 'It uses too many colours', 'The title is too long'], why: 'Date of the data. Old data may not show current patterns.' },
 { s: 'A survey of 200 people in a capital city is used to describe migration intentions for the whole country.', o: ['Small, urban sample, so it may not represent rural areas', 'The survey used a table', 'The city is too big', 'It is written in English'], why: 'Sample size and scale. Generalising from one city is unreliable.' },
 { s: 'A map shades each country by its national average water stress.', o: ['National averages hide big differences between regions within a country', 'It uses a map instead of a graph', 'The legend is on the right', 'Blue is used for water'], why: 'Scale. A country average can hide a very stressed region.' },
 { s: 'A map of total CO₂ emissions is used to claim China is most responsible for climate change.', o: ['It shows one year\'s totals, not per person or historical emissions. The USA has emitted more since 1750', 'China is coloured too darkly', 'The map has no compass', 'It uses a Mercator projection'], why: 'Absolute vs per capita, and annual vs cumulative.' },
 { s: 'An infographic on renewable energy shows Europe and Latin America, but most African countries are grey ("no data").', o: ['Missing data means regional comparisons involving Africa are unreliable', 'Grey is a boring colour', 'It has too few labels', 'Africa is drawn too small'], why: 'Missing data. Check what is not shown before you compare.' },
 { s: 'A report on the future of renewables is published by an oil company.', o: ['The source may be biased, because the company profits from fossil fuels', 'It is printed in colour', 'It has a long title', 'It uses pie charts'], why: 'Source and possible bias.' },
 { s: 'A line graph of migration has a y-axis starting at 80,000, so a small rise looks huge.', o: ['The truncated axis exaggerates the change, which misleads the reader about its scale', 'The line is too thin', 'The graph has gridlines', 'The years are along the bottom'], why: 'A design point is only worth marks when it affects accuracy, as here.' }
];

window.DIAGRAMS = {
  dtm:     { t: 'Demographic transition model', labels: ['Birth rate', 'Death rate', 'Total population', 'Stage 2: death rate falls fast', 'Stage 5: births below deaths'] },
  pyramid: { t: 'Youthful vs ageing pyramid', labels: ['Wide base: high birth rate', 'Narrow top: low life expectancy', 'Narrow base: low birth rate', 'Wide top: many elderly', 'Bulge: working-age adults'] },
  lee:     { t: 'Lee\'s migration model', labels: ['Origin', 'Destination', 'Intervening obstacles', 'Pull factor (+)', 'Push factor (–)'] },
  energy:  { t: 'Global energy balance', labels: ['Incoming shortwave solar radiation', 'Reflected by clouds and ice (albedo)', 'Absorbed by the surface', 'Outgoing longwave radiation', 'Re-radiated by greenhouse gases'] },
  carbon:  { t: 'Carbon cycle', labels: ['Photosynthesis', 'Respiration', 'Combustion of fossil fuels', 'Ocean uptake', 'Decomposition', 'Deforestation'] },
  nexus:   { t: 'Water-energy-food nexus', labels: ['Water', 'Energy', 'Food', 'Water to cool power stations', 'Energy to pump irrigation water', 'Crops grown for biofuels'] },
  malthus: { t: 'Malthus vs Boserup', labels: ['Population (geometric)', 'Food supply (arithmetic)', 'Crisis point: checks', 'Boserup: innovation raises food supply'] }
};
