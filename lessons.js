// Syllabus lessons. {layer:ISO} is replaced with the live value from data.js.
// d = diagrams: 'map:layer', 'dia:id', 'chain:unit:i', 'scatter:x:y', 'bars:title|label=value,...', 'hu', 'hl:ISO'
// p = points: [claim, why, example]
// q = quiz: [question, [right, wrong, wrong, wrong], why]

window.LESSONS = {
pop: [
{ sec: '1.1 Population and economic development patterns', items: [
{ id: 'p-dist', t: 'Global population distribution',
  main: 'People cluster where physical conditions allow farming and where human factors like jobs and trade pull them in.',
  d: ['map:dens'],
  p: [
    ['Physical factors set the limits.', 'Very hot, cold, dry or high places cannot support dense farming.', 'Mongolia has {dens:MNG} people per km². Bangladesh has {dens:BGD}.'],
    ['Human factors concentrate people.', 'Jobs, ports, trade routes and government decisions pull people to particular places.', 'Most megacities sit on coasts or major rivers, such as Lagos, Shanghai and Cairo.'],
    ['The global pattern is very uneven.', 'Dense areas share fertile lowland, water and a long farming history.', 'Dense: South Asia, East Asia, Western Europe, the Nile valley. Sparse: Sahara, Siberia, Amazon, inland Australia.'],
    ['Technology weakens physical limits.', 'Irrigation, desalination and air conditioning let people live in harsh places.', 'Gulf cities grew in desert climates. Qatar has a density of {dens:QAT} per km².']
  ],
  eval: 'Physical factors explain where people cannot live. Human factors explain where they concentrate and how that changes.',
  q: [
    ['Which is a human factor affecting distribution?', ['Location of jobs', 'Altitude', 'Rainfall', 'Soil fertility'], 'Jobs are created by people, so they are a human factor.'],
    ['Which region is sparsely populated?', ['Sahara', 'Nile valley', 'Ganges plain', 'Western Europe'], 'Hot desert limits farming and water supply.'],
    ['Why can Gulf cities grow in a desert?', ['Desalination and air conditioning reduce physical limits', 'The soil is very fertile', 'They have high rainfall', 'They are at high altitude'], 'Technology, paid for by oil wealth, overcomes the physical limits.'],
    ['Population density is measured in…', ['people per km²', 'people per household', 'births per 1,000', '% urban'], 'Density = population ÷ land area.']
  ] },
{ id: 'p-core', t: 'Distribution within a country: core and periphery',
  main: 'Within a country, people and wealth concentrate in a core region, while the periphery stays sparse and poorer.',
  d: ['hu', 'hl:ETH'],
  p: [
    ['China\'s core is east of the Hu Line.', 'The west is high, dry or cold. The east has fertile plains, rivers and coasts.', 'About 94% of China\'s people live on about 43% of its land, east of the line from Heihe to Tengchong.'],
    ['Policy has strengthened China\'s coastal core.', 'Special Economic Zones offered tax breaks to foreign firms, which created jobs.', 'Shenzhen became an SEZ in 1980 and had 17.6 million people by the 2020 census.'],
    ['In Ethiopia, the core is in the highlands.', 'Above about 1,500 m it is cooler and wetter, with less malaria, so farming works.', 'Addis Ababa, the capital, is on the plateau at about 2,355 m. The Afar and Somali lowlands are hot and dry.'],
    ['Cores attract more investment, which widens the gap.', 'Firms locate near workers, markets and transport, so growth builds on itself (cumulative causation).', 'Ethiopia is {urban:ETH}% urban. Most of its urban growth is in the highland core.']
  ],
  eval: 'Physical geography sets up the core. Human decisions such as SEZs and the location of capitals keep it growing.',
  q: [
    ['The Hu Line divides China into…', ['A dense east and a sparse west', 'A rich north and a poor south', 'Urban and rural provinces', 'Coast and islands'], 'About 94% of people live east of it.'],
    ['Why do most Ethiopians live in the highlands?', ['Cooler, wetter climate with less malaria', 'They are closer to the sea', 'The lowlands are too cold', 'Government bans living in the lowlands'], 'Altitude makes farming and health better.'],
    ['Shenzhen grew rapidly mainly because of…', ['Its Special Economic Zone status from 1980', 'Its high altitude', 'Oil discoveries', 'Its desert climate'], 'SEZ tax breaks attracted foreign investment and jobs.'],
    ['Cumulative causation means…', ['Growth in the core attracts even more growth', 'The periphery catches up quickly', 'Population falls in the core', 'Physical factors no longer matter'], 'Investment and workers keep flowing to the core.']
  ] },
{ id: 'p-intmig', t: 'Internal migration',
  main: 'Rural to urban migration moves young adults to cities, which changes both the places they leave and the places they go.',
  d: ['dia:lee', 'chain:pop:5'],
  p: [
    ['Most internal migration is economic.', 'City wages are far higher than farm incomes.', 'China has almost 300 million rural migrant workers (2023), mostly working in coastal cities.'],
    ['Lee\'s model explains why people move or stay.', 'People weigh pluses and minuses at origin and destination, then face obstacles.', 'China\'s hukou system (since 1958) is an obstacle: migrants pay more for city schools and healthcare.'],
    ['Origin areas lose young people.', 'Those who leave are mostly of working age, so rural areas age.', 'Many rural Chinese children grow up with grandparents ("left-behind children").'],
    ['Destination areas gain workers but face pressure.', 'Housing and services may not keep up.', 'Informal settlements grow in fast-growing cities such as Lagos.']
  ],
  eval: 'Migration benefits cities\' economies, but costs fall on rural families and on the poorest migrants.',
  q: [
    ['In Lee\'s model, hukou is…', ['An intervening obstacle', 'A pull factor', 'A personal factor', 'A push factor'], 'It makes moving harder without stopping it.'],
    ['Who is most likely to migrate from rural areas?', ['Young adults', 'Retired people', 'Young children alone', 'Landowners'], 'Working-age adults move for jobs.'],
    ['A consequence for the rural origin area is…', ['An ageing population', 'Faster population growth', 'More young workers', 'Rising house prices'], 'The young leave, the old stay.'],
    ['Remittances are…', ['Money migrants send home', 'Taxes on migrants', 'Government grants to cities', 'Rent paid in cities'], 'They support families in origin areas.']
  ] },
{ id: 'p-mega', t: 'Megacity growth',
  main: 'Megacities in lower-income countries grow faster than their infrastructure, which brings opportunity but also informal housing and congestion.',
  d: ['bars:Lagos population (millions, UN World Urbanization Prospects)|1950=0.3,1970=1.4,1990=4.8,2010=10.4,2020=14.4', 'chain:pop:3'],
  p: [
    ['A megacity has over 10 million people.', 'Growth comes from rural migration plus natural increase in the city.', 'Lagos grew from about 0.3 million (1950) to about 14.4 million (2020), UN figures.'],
    ['Land is scarce, so the poor build informally.', 'Lagos is squeezed between lagoon and ocean, so land is expensive.', 'Makoko is built on stilts over Lagos Lagoon.'],
    ['Growth brings conflict over land.', 'Governments clear informal areas for high-value projects.', 'At Otodo-Gbame in 2017, about 30,000 people were forcibly evicted.'],
    ['Megacities are also economic engines.', 'They concentrate ports, firms and skilled workers.', 'Lagos has Nigeria\'s main port at Apapa. Its Blue Line rail opened in 2023.']
  ],
  eval: 'The consequences depend on who you are: growth benefits the national economy but hits the urban poor hardest.',
  q: [
    ['A megacity has…', ['Over 10 million people', 'Over 1 million people', 'Over 5 million people', 'Over 50 million people'], 'That is the UN definition.'],
    ['Makoko is an example of…', ['An informal settlement', 'A Special Economic Zone', 'A new town on reclaimed land', 'A rail line'], 'Housing built without legal permission or services.'],
    ['Two sources of megacity growth are…', ['Rural-urban migration and natural increase', 'Emigration and ageing', 'Falling birth rates and deaths', 'Tourism and trade'], 'Migrants arrive, then have children in the city.'],
    ['Which is a positive consequence of Lagos\'s growth?', ['It is Nigeria\'s main economic hub and port', 'Forced evictions', 'Traffic congestion', 'Flooding of informal areas'], 'Agglomeration brings jobs and investment.']
  ] }
]},
{ sec: '1.2 Changing populations and places', items: [
{ id: 'p-dtm', t: 'Population change and the DTM',
  main: 'As countries develop, death rates fall first and birth rates follow, so populations grow fast and then level off.',
  d: ['dia:dtm', 'map:fert', 'scatter:gdp:fert'],
  p: [
    ['Death rates fall first.', 'Clean water, vaccines and healthcare spread faster than family size changes.', 'This gap creates rapid natural increase, as in Nigeria now ({nir:NGA}% a year).'],
    ['Birth rates fall as development continues.', 'Education for girls, urban living and contraception make smaller families normal.', 'Fertility is {fert:NGA} in Nigeria but {fert:JPN} in Japan.'],
    ['Stage 5 brings natural decrease.', 'Fertility well below 2.1 means deaths exceed births.', 'South Korea\'s fertility is {fert:KOR}, the lowest in the world. Its deaths have exceeded births since 2020.'],
    ['The model has limits.', 'It is based on European history and gives no timescale.', 'South Korea fell from about 6 children per woman (1960) to below 2.1 (1983), much faster than Europe.']
  ],
  eval: 'Useful for comparing countries, but it ignores migration and cannot predict how fast change happens.',
  q: [
    ['Replacement level fertility is…', ['2.1 children per woman', '1.5', '3.0', '1.0'], 'It replaces both parents, allowing for some child deaths.'],
    ['In stage 2 of the DTM…', ['Death rate falls, birth rate stays high', 'Both rates are low', 'Birth rate falls below death rate', 'Both rates are high and equal'], 'This causes the population boom.'],
    ['Natural increase is…', ['Birth rate minus death rate', 'Births plus immigration', 'Fertility × life expectancy', 'Deaths minus births'], 'Usually given as % per year.'],
    ['One criticism of the DTM is that it…', ['Ignores migration', 'Uses too much data', 'Only fits Africa', 'Has too many stages'], 'Migration changes population size too.']
  ] },
{ id: 'p-struct', t: 'Population structure and dependency',
  main: 'A population pyramid shows age and sex structure, and its shape tells you which dependency problem a country faces.',
  d: ['dia:pyramid', 'map:dep'],
  p: [
    ['A wide base means a youthful population.', 'High fertility adds large numbers of children each year.', 'In Nigeria, {young:NGA}% of people are under 15.'],
    ['A wide top means an ageing population.', 'Low fertility and long lives shift the bulge upwards.', 'In Japan, {old:JPN}% of people are 65 or over.'],
    ['Dependency ratio = (0–14 + 65+) ÷ (15–64) × 100.', 'It shows how many dependants each 100 working-age people support.', 'Nigeria: {dep:NGA}. Japan: {dep:JPN}. Both are high, for opposite reasons.'],
    ['Each structure brings different pressures.', 'Youthful: schools and jobs. Ageing: pensions and care.', 'Japan\'s population peaked at about 128 million in 2008.']
  ],
  eval: 'Dependency ratios assume everyone aged 15 to 64 works and nobody older does, which is not true in either country.',
  q: [
    ['A pyramid with a wide base shows…', ['High birth rate', 'Many elderly', 'High emigration', 'Low birth rate'], 'More births each year make the bottom bars wider.'],
    ['Dependency ratio puts on top of the fraction…', ['Ages 0–14 and 65+', 'Ages 15–64', 'Ages 65+ only', 'Women aged 15–49'], 'Dependants are divided by working-age people.'],
    ['Why is Japan\'s dependency ratio high?', ['Many elderly people', 'Many children', 'High immigration', 'A young median age'], 'About 30% are 65 or over.'],
    ['A youthful population mainly needs…', ['Schools and jobs', 'Care homes', 'Pension reform', 'Fewer maternity wards'], 'The young need education, then work.']
  ] },
{ id: 'p-intl', t: 'International migration and its consequences',
  main: 'International migration reshapes population structures and moves money, skills and ideas between countries.',
  d: ['map:dep', 'dia:lee'],
  p: [
    ['Migrants are mostly young adults.', 'Working-age people move for jobs, so host countries gain workers.', 'Qatar\'s dependency ratio is only {dep:QAT}, because most residents are migrant workers.'],
    ['Origin countries receive remittances.', 'Migrants send part of their wages home.', 'Remittances to low and middle-income countries were about US$650 billion in 2023 (World Bank).'],
    ['Origin countries can lose skills (brain drain).', 'Doctors, nurses and engineers emigrate for higher pay.', 'This weakens services in the origin country.'],
    ['Host countries can fill labour gaps.', 'Ageing countries need workers for care and construction.', 'Japan opened new work visas in 2019 and passed 2 million foreign workers in 2023.']
  ],
  eval: 'Migration can benefit both sides, but gains depend on rights, pay and whether skills come back.',
  q: [
    ['Remittances are money sent by…', ['Migrants to their home country', 'Governments to migrants', 'Banks to migrants', 'Host countries to origin countries'], 'A major income source for many families.'],
    ['Brain drain means…', ['Skilled workers emigrate', 'Unskilled workers arrive', 'Schools close', 'Students study abroad and return'], 'The origin country loses its investment in training.'],
    ['Why is Qatar\'s dependency ratio so low?', ['Most residents are working-age migrants', 'It has many children', 'It has many elderly', 'Its fertility is very high'], 'Migrant workers inflate the 15–64 group.'],
    ['An ageing host country gains from migration because…', ['Migrants fill labour shortages', 'Migrants are all retired', 'It raises the median age', 'It reduces the workforce'], 'Young workers offset ageing.']
  ] },
{ id: 'p-forced', t: 'Forced migration and IDPs',
  main: 'Forced migration is caused by conflict, persecution or disaster, and most displaced people stay in their own country or region.',
  d: ['chain:pop:4'],
  p: [
    ['Political conflict is a major cause.', 'War destroys homes, jobs and safety.', 'The Syrian war from 2011 displaced over 13 million people, about half the pre-war population.'],
    ['Environmental hazards also force people out.', 'Drought kills crops and livestock, so rural incomes collapse.', 'Somalia\'s 2020–2023 drought (five failed rainy seasons) displaced over 1 million people in 2022.'],
    ['Most stay near home.', 'Distance, cost and borders limit movement.', 'Turkey hosted about 3.2 million Syrian refugees in 2023. Lebanon hosted the most per person.'],
    ['Causes often combine.', 'Conflict blocks aid, so a drought becomes a crisis.', 'In Somalia\'s 2011 famine, about 260,000 people died, partly because aid was blocked.']
  ],
  eval: 'An environmental hazard usually triggers displacement, but political factors decide how big it gets.',
  q: [
    ['An IDP is…', ['Displaced but still in their own country', 'A refugee in another country', 'An economic migrant', 'A returning migrant'], 'Internally displaced person.'],
    ['Which country hosted the most Syrian refugees in 2023?', ['Turkey', 'Germany', 'Jordan', 'Egypt'], 'About 3.2 million.'],
    ['Somalia\'s 2020–2023 drought had…', ['Five failed rainy seasons in a row', 'One failed season', 'Floods every year', 'No effect on migration'], 'The worst drought in about 40 years.'],
    ['Why did Somalia\'s 2011 drought become a famine?', ['Conflict blocked aid', 'Too much rain', 'An earthquake', 'High immigration'], 'Politics turned a hazard into a disaster.']
  ] }
]},
{ sec: '1.3 Challenges and opportunities', items: [
{ id: 'p-age', t: 'Ageing populations',
  main: 'Falling fertility and longer lives are making many populations older, which squeezes workforces and public finances.',
  d: ['map:old', 'chain:pop:1'],
  p: [
    ['Ageing is fastest in East Asia and Europe.', 'Fertility has been below 2.1 for decades.', 'South Korea became "super-aged" (over 20% aged 65+) in December 2024. Japan is at {old:JPN}%.'],
    ['Fewer workers support more retirees.', 'Pensions and healthcare are paid by today\'s workers\' taxes.', 'Japan\'s dependency ratio is {dep:JPN}.'],
    ['Labour shortages appear.', 'Fewer young people enter the workforce each year.', 'Japan uses foreign workers and robots in care and factories.'],
    ['Ageing also creates opportunities.', 'Older people spend on health, leisure and care, creating new industries.', 'Japan is a leader in care robotics and has raised its retirement age.']
  ],
  eval: 'The challenge is real, but automation, migration and later retirement can reduce it.',
  q: [
    ['A super-aged society has…', ['Over 20% aged 65+', 'Over 10% aged 65+', 'Over 50% aged 65+', 'Median age over 30'], 'South Korea passed this in December 2024.'],
    ['A key economic challenge of ageing is…', ['Rising pension costs', 'Too many schools', 'Youth unemployment', 'Rapid population growth'], 'Fewer workers fund more retirees.'],
    ['Which response tackles labour shortages fastest?', ['Immigration of workers', 'Baby bonuses', 'Building schools', 'Lowering the retirement age'], 'Babies take 20 years to join the workforce.'],
    ['Which region has the oldest populations?', ['Europe and East Asia', 'Sub-Saharan Africa', 'South Asia', 'Central America'], 'Low fertility for decades.']
  ] },
{ id: 'p-policy', t: 'Population policies',
  main: 'Governments try to change population size or structure with pro-natalist, anti-natalist, ageing and migration policies, with mixed success.',
  d: ['map:fert'],
  p: [
    ['Anti-natalist policies try to lower fertility.', 'Rapid growth can outpace jobs and food.', 'China\'s one-child policy ran from 1980 to 2015. It was replaced by a two-child (2016), then three-child (2021) policy.'],
    ['Pro-natalist policies try to raise fertility.', 'Ageing threatens the economy.', 'South Korea has spent around US$200 billion since 2006, yet fertility is {fert:KOR}.'],
    ['Cash alone rarely works.', 'Long working hours, housing costs and education costs matter more.', 'This is a stronger evaluation point than "the policy failed".'],
    ['Ageing and migration policies manage the effects.', 'Raising retirement ages and admitting workers both protect the workforce.', 'Japan opened a skilled-worker visa in 2019.']
  ],
  eval: 'Policies that change the costs of raising children work better than one-off payments. Results take a generation to show.',
  q: [
    ['A baby bonus is an example of…', ['A pro-natalist policy', 'An anti-natalist policy', 'A migration policy', 'An ageing policy'], 'It encourages births.'],
    ['China\'s one-child policy ran from…', ['1980 to 2015', '1949 to 1979', '2000 to 2021', '1990 to 2010'], 'It was replaced by a two-child policy in 2016.'],
    ['Why have South Korea\'s pro-natalist policies had little effect?', ['Housing, education and work pressures outweigh cash', 'They were never funded', 'Fertility was already high', 'Migration rose too fast'], 'The root costs of children remain.'],
    ['Raising the retirement age is…', ['An ageing policy', 'An anti-natalist policy', 'A forced migration policy', 'A pro-natalist policy'], 'It keeps people working longer.']
  ] },
{ id: 'p-div', t: 'The demographic dividend',
  main: 'When fertility falls, the working-age share rises for a few decades, and that can boost growth if there are jobs and skills.',
  d: ['chain:pop:2', 'map:young'],
  p: [
    ['Falling fertility creates a working-age bulge.', 'Fewer children per worker frees money for saving and investing.', 'South Korea fell from about 6 children per woman (1960) to 2.1 (1983).'],
    ['The bulge needs education and jobs.', 'Without jobs, a large young workforce means unemployment.', 'South Korea invested in schooling and export industries such as Samsung and Hyundai.'],
    ['The dividend is temporary.', 'The bulge ages into retirement.', 'South Korea\'s fertility is now {fert:KOR} and it is super-aged.'],
    ['Sub-Saharan Africa could be next.', 'Fertility is starting to fall from high levels.', 'Nigeria has {young:NGA}% under 15. They become workers over the next 20 years.']
  ],
  eval: 'The dividend is an opportunity, not a guarantee. Policy decides whether it pays off.',
  q: [
    ['The demographic dividend comes from…', ['A rising share of working-age people', 'Rising birth rates', 'More elderly people', 'Emigration of workers'], 'Fewer dependants per worker.'],
    ['What did South Korea need to turn the bulge into growth?', ['Education and export jobs', 'Higher fertility', 'Emigration', 'Lower life expectancy'], 'Skills and jobs made the workers productive.'],
    ['Why is the dividend temporary?', ['The working-age bulge eventually retires', 'Birth rates always rise again', 'Workers emigrate', 'GDP stops being measured'], 'It turns into an ageing problem.'],
    ['Which region may get a dividend in the coming decades?', ['Sub-Saharan Africa', 'Europe', 'East Asia', 'North America'], 'Fertility is just starting to fall there.']
  ] },
{ id: 'p-gender', t: 'Gender, family size and sex ratios',
  main: 'Gender equality, especially girls\' education, is closely linked to smaller families, while son preference can distort sex ratios.',
  d: ['scatter:life:fert'],
  p: [
    ['Educated women have fewer children.', 'They marry later, work more and know more about contraception.', 'Fertility is lowest where women\'s education is highest, such as East Asia and Europe.'],
    ['Lower child deaths reduce the need for many births.', 'Families no longer plan for children dying.', 'Countries with higher life expectancy have lower fertility (see the chart).'],
    ['Son preference skews sex ratios.', 'Where sons are valued more, sex-selective abortion raises the number of boys.', 'China\'s sex ratio at birth rose above 115 boys per 100 girls in the 2000s.'],
    ['Skewed ratios create later problems.', 'Millions of men cannot find partners.', 'This adds to social pressure and may affect future fertility.']
  ],
  eval: 'Gender equality is both a cause of falling fertility and a policy goal in its own right.',
  q: [
    ['Which most reduces family size over time?', ['Girls\' education', 'Higher farm prices', 'More roads', 'Lower taxes'], 'Education delays marriage and raises opportunity costs.'],
    ['A normal sex ratio at birth is about…', ['105 boys per 100 girls', '120 boys per 100 girls', '90 boys per 100 girls', '150 boys per 100 girls'], 'Higher values suggest sex selection.'],
    ['Why does lower child mortality lower fertility?', ['Families no longer need extra births', 'People live in cities', 'Food prices fall', 'Schools are free'], 'Parents expect their children to survive.'],
    ['A long-term problem of a skewed sex ratio is…', ['Many men unable to find partners', 'Too many women in work', 'Higher birth rates', 'Faster ageing of women'], 'A "marriage squeeze".']
  ] }
]}
],
climate: [
{ sec: '2.1 Causes of global climate change', items: [
{ id: 'c-ghe', t: 'The greenhouse effect and energy balance',
  main: 'Earth stays warm because greenhouse gases absorb outgoing heat and re-radiate some back to the surface.',
  d: ['dia:energy'],
  p: [
    ['Sunlight arrives as shortwave radiation.', 'It passes through the atmosphere easily.', 'About 30% is reflected straight back to space by clouds, ice and bright surfaces (albedo).'],
    ['The surface absorbs the rest and warms.', 'A warm surface emits longwave (infrared) radiation.', 'Dark surfaces like ocean absorb more than ice or snow.'],
    ['Greenhouse gases trap longwave radiation.', 'CO₂, methane, water vapour and nitrous oxide absorb it and re-radiate some downward.', 'Without this, Earth\'s average would be about −18°C instead of about 15°C.'],
    ['Energy balance means energy in equals energy out.', 'If more heat is trapped, the planet warms until a new balance is reached.', 'This is why adding greenhouse gases raises temperatures.']
  ],
  eval: 'The natural greenhouse effect is essential for life. The problem is the enhanced effect caused by people.',
  q: [
    ['Incoming solar radiation is mostly…', ['Shortwave', 'Longwave', 'Infrared only', 'Ultraviolet only'], 'Outgoing radiation from Earth is longwave.'],
    ['Albedo is…', ['How much sunlight a surface reflects', 'The amount of CO₂ in the air', 'Heat stored in the ocean', 'Cloud height'], 'Ice has high albedo, ocean low.'],
    ['Without the natural greenhouse effect, Earth would average about…', ['−18°C', '0°C', '15°C', '30°C'], 'It is about 15°C with it.'],
    ['Which is NOT a greenhouse gas?', ['Nitrogen', 'Methane', 'Water vapour', 'Nitrous oxide'], 'N₂ makes up most of the air but does not absorb infrared.']
  ] },
{ id: 'c-feed', t: 'Changes in the energy balance and feedback loops',
  main: 'Natural factors can shift the energy balance, and feedback loops can amplify or dampen the change.',
  d: ['chain:climate:1', 'chain:climate:2'],
  p: [
    ['Solar output varies.', 'Small changes in the Sun\'s energy alter how much reaches Earth.', 'These cycles are too small to explain warming since 1950.'],
    ['Volcanic eruptions cause short-term cooling.', 'Sulphate aerosols reflect sunlight (global dimming).', 'Mount Pinatubo (1991) cooled the planet by about 0.5°C for around two years.'],
    ['Positive feedback amplifies change.', 'Melting ice lowers albedo, so more heat is absorbed and more ice melts.', 'Thawing permafrost releases methane, which adds more warming.'],
    ['Negative feedback dampens change.', 'More CO₂ can boost plant growth, which absorbs some of it.', 'Negative feedbacks are weaker than the positive ones now at work.']
  ],
  eval: 'Natural factors explain short-term swings. Only greenhouse gases explain the long-term warming trend.',
  q: [
    ['Ice-albedo feedback is…', ['Positive (amplifies warming)', 'Negative (reduces warming)', 'Neutral', 'Only found in deserts'], 'Less ice, darker surface, more heat.'],
    ['Volcanic eruptions usually…', ['Cool the planet for a few years', 'Warm the planet for centuries', 'Have no effect', 'Raise sea level'], 'Aerosols block sunlight.'],
    ['Permafrost thaw releases…', ['Methane and CO₂', 'Oxygen', 'Nitrogen', 'Ozone only'], 'Frozen organic matter decomposes.'],
    ['Global dimming is caused by…', ['Aerosols reflecting sunlight', 'Melting ice', 'Deforestation', 'Ocean warming'], 'From volcanoes and pollution.']
  ] },
{ id: 'c-enh', t: 'The enhanced greenhouse effect and emissions',
  main: 'Burning fossil fuels and clearing forests have raised greenhouse gas concentrations, and emissions vary hugely between countries.',
  d: ['chain:climate:0', 'dia:carbon', 'map:co2pc', 'map:cumco2'],
  p: [
    ['CO₂ has risen sharply since industrialisation.', 'Fossil fuel combustion moves carbon from the lithosphere to the atmosphere.', 'CO₂ was about 280 ppm before 1750. It is now over 420 ppm.'],
    ['The planet has warmed.', 'More trapped longwave radiation raises surface temperature.', 'About 1.1°C warmer in 2011–2020 than 1850–1900 (IPCC). 2024 was the first year above 1.5°C.'],
    ['Emissions vary by country.', 'Big populations and coal-heavy economies emit most in total.', 'China emits about {co2:CHN} million tonnes a year. Ethiopia emits {co2pc:ETH} tonnes per person, Qatar {co2pc:QAT}.'],
    ['Historical responsibility is different again.', 'CO₂ stays in the atmosphere for centuries, so past emissions still count.', 'The USA has emitted {cumco2:USA}% of all CO₂ since 1750, China {cumco2:CHN}%.']
  ],
  eval: 'Compare total, per-person and historical emissions before judging who is responsible. Each gives a different answer.',
  q: [
    ['Pre-industrial CO₂ was about…', ['280 ppm', '420 ppm', '180 ppm', '600 ppm'], 'Now over 420 ppm.'],
    ['Who has emitted the most CO₂ in history?', ['USA', 'China', 'India', 'Russia'], 'About a quarter of the total.'],
    ['Which countries emit most per person?', ['Gulf oil states', 'Sub-Saharan African countries', 'South Asian countries', 'Pacific islands'], 'Qatar is the highest.'],
    ['How much warmer was 2011–2020 than 1850–1900?', ['About 1.1°C', 'About 0.2°C', 'About 3°C', 'About 5°C'], 'IPCC Sixth Assessment Report.']
  ] }
]},
{ sec: '2.2 Consequences of global climate change', items: [
{ id: 'c-phys', t: 'Impacts on the physical environment',
  main: 'Warming changes the oceans, ice, weather and ecosystems, often in ways that feed back into more warming.',
  d: ['chain:climate:3', 'chain:climate:5'],
  p: [
    ['Sea level is rising.', 'Water expands as it warms, and glaciers and ice sheets melt.', 'Global sea level rose about 20 cm between 1901 and 2018 (IPCC).'],
    ['Ice is shrinking.', 'Warmer air and oceans melt glaciers and sea ice.', 'Arctic summer sea ice has declined sharply since satellite records began in 1979.'],
    ['Extreme weather is intensifying.', 'Warmer air holds more water vapour, and heat builds up more often.', 'Heatwaves are more frequent and heavy rainfall more intense.'],
    ['Oceans are acidifying.', 'Seawater absorbs CO₂ and forms carbonic acid.', 'This weakens coral reefs and shellfish. Warmer water also causes coral bleaching.']
  ],
  eval: 'Physical changes are global, but how much they matter depends on local exposure and vulnerability.',
  q: [
    ['Two causes of sea level rise are…', ['Thermal expansion and ice melt', 'Rainfall and rivers', 'Volcanoes and earthquakes', 'Tides and waves'], 'Warmer water takes up more space.'],
    ['Global sea level rose about how much from 1901 to 2018?', ['20 cm', '2 cm', '2 m', '50 cm'], 'IPCC figure.'],
    ['Ocean acidification is caused by…', ['The ocean absorbing CO₂', 'Plastic pollution', 'Oil spills', 'Melting sea ice'], 'Carbonic acid forms.'],
    ['Why is heavy rainfall becoming more intense?', ['Warmer air holds more water vapour', 'There is less evaporation', 'Clouds are higher', 'Winds are weaker'], 'More moisture means heavier downpours.']
  ] },
{ id: 'c-people', t: 'Impacts on people',
  main: 'Climate change affects food, water, health and where people can live, and the costs fall hardest on those least able to cope.',
  d: ['chain:climate:4', 'map:inc'],
  p: [
    ['Food production is at risk.', 'Heat and drought cut crop yields, especially in the tropics.', 'Rain-fed farming is most exposed, which is common in Sub-Saharan Africa.'],
    ['Water supplies change.', 'Shrinking glaciers and shifting rainfall affect rivers.', 'Hundreds of millions in South Asia depend on Himalayan glacier-fed rivers.'],
    ['Health risks rise.', 'Heatwaves kill, and disease vectors like mosquitoes spread to new areas.', 'Elderly people and outdoor workers face the highest heat risk.'],
    ['Some people will be forced to move.', 'Sea level rise and drought make places unliveable.', 'Low-lying coasts and small island states are most exposed.']
  ],
  eval: 'The same hazard has very different impacts depending on wealth, so impacts are a development issue too.',
  q: [
    ['Which farming is most exposed to climate change?', ['Rain-fed farming', 'Irrigated greenhouse farming', 'Indoor hydroponics', 'Livestock in barns'], 'It depends entirely on rainfall.'],
    ['How does warming affect disease?', ['Mosquitoes can spread to new areas', 'All diseases decline', 'Only cold-weather diseases rise', 'It has no effect'], 'Vectors follow warmth.'],
    ['Which places are most exposed to sea level rise?', ['Low-lying coasts and small islands', 'Mountain valleys', 'Inland deserts', 'Plateaus'], 'Little land above sea level.'],
    ['Glacier loss threatens water supplies in…', ['South Asia', 'The Sahara', 'Australia\'s interior', 'The Amazon'], 'Rivers fed by the Himalayas.']
  ] },
{ id: 'c-vuln', t: 'Disparities in exposure and vulnerability',
  main: 'The people who emit least are often the most vulnerable, because vulnerability depends on income, gender, age and location as well as the hazard.',
  d: ['map:co2pc', 'map:inc'],
  p: [
    ['Vulnerability = exposure + sensitivity − ability to adapt.', 'Two places with the same hazard can suffer very different losses.', 'Wealth pays for defences, insurance and recovery.'],
    ['Low-income countries are more vulnerable.', 'They rely more on farming and have less money to adapt.', 'Ethiopia emits {co2pc:ETH} tonnes of CO₂ per person, but its farmers depend on rain.'],
    ['Vulnerability differs within countries.', 'Women, children, the elderly and the poor have fewer resources.', 'Women often collect water and farm, so drought hits them harder.'],
    ['Location matters.', 'Coasts, deltas, small islands and drylands are most exposed.', 'Your case study: ask Mr Carroll which place your class used, and I\'ll add it.']
  ],
  eval: 'Climate justice: those who caused least warming face the most harm, which shapes the debate on who should pay.',
  q: [
    ['Vulnerability depends on…', ['Exposure, sensitivity and ability to adapt', 'Only the size of the hazard', 'Only temperature', 'Only population'], 'Wealth changes the outcome.'],
    ['Why are low-income countries more vulnerable?', ['Less money to adapt and more farming jobs', 'They emit the most', 'They have no hazards', 'They are all coastal'], 'Low adaptive capacity.'],
    ['Which group is often more vulnerable within a country?', ['Women and the elderly', 'High-income men', 'Office workers', 'Landowners'], 'Fewer resources and higher exposure.'],
    ['Climate justice is about…', ['Fairness between who causes and who suffers climate change', 'Court cases about weather', 'Sea wall design', 'Carbon capture'], 'Low emitters face high impacts.']
  ] }
]},
{ sec: '2.3 Responding to climate change', items: [
{ id: 'c-mit', t: 'Mitigation',
  main: 'Mitigation reduces the cause of climate change by cutting emissions or removing greenhouse gases from the air.',
  d: ['map:renew'],
  p: [
    ['Switching energy sources cuts emissions.', 'Most emissions come from burning fossil fuels.', 'Iceland gets {renew:ISL}% of its energy from renewables. Saudi Arabia gets {renew:SAU}%.'],
    ['Carbon pricing makes polluters pay.', 'A tax or trading scheme raises the cost of emitting.', 'The EU Emissions Trading System began in 2005.'],
    ['Carbon can be removed or stored.', 'Forests absorb CO₂, and carbon capture and storage (CCS) buries it.', 'Reforestation is cheap but slow. CCS is expensive and still small.'],
    ['Geoengineering is high-risk.', 'Ideas like reflecting sunlight treat symptoms, not causes.', 'Side effects on rainfall are uncertain.']
  ],
  eval: 'Mitigation tackles the cause, but it needs global cooperation and the benefits take decades to appear.',
  q: [
    ['Mitigation means…', ['Reducing the causes of climate change', 'Coping with its effects', 'Measuring temperature', 'Moving people away'], 'Cutting or removing emissions.'],
    ['Which is mitigation?', ['Carbon tax', 'Sea wall', 'Drought-resistant seeds', 'Flood warnings'], 'It cuts emissions.'],
    ['CCS stands for…', ['Carbon capture and storage', 'Climate change summit', 'Coastal climate scheme', 'Carbon credit system'], 'Burying CO₂ underground.'],
    ['A main risk of geoengineering is…', ['Uncertain side effects', 'It is too cheap', 'It cuts emissions too fast', 'It only works in cities'], 'For example, changed rainfall patterns.']
  ] },
{ id: 'c-adapt', t: 'Adaptation',
  main: 'Adaptation reduces the harm from climate change that is already happening or cannot be avoided.',
  d: [],
  p: [
    ['Hard engineering protects places.', 'Sea walls and flood barriers hold back water.', 'They are expensive, so mainly wealthy cities can afford them.'],
    ['Farming can adapt.', 'Drought-resistant crops and water harvesting reduce losses.', 'These are cheaper and suit rural, low-income areas.'],
    ['Early warning saves lives.', 'Forecasts and evacuation plans cut deaths from storms and floods.', 'Deaths fall even when damage does not.'],
    ['Some places need managed retreat.', 'Where defence costs too much, people move away from the coast.', 'Your case study: ask Mr Carroll which example your class used.']
  ],
  eval: 'Adaptation is urgent and local, but it cannot keep up if mitigation fails. The poorest can least afford it.',
  q: [
    ['Adaptation means…', ['Reducing harm from climate change', 'Cutting emissions', 'Planting forests for carbon', 'Taxing carbon'], 'Living with the changes.'],
    ['Which is adaptation?', ['Early warning systems', 'Solar farms', 'Carbon tax', 'Electric cars'], 'It reduces harm, not emissions.'],
    ['A weakness of sea walls is…', ['High cost', 'They cut emissions', 'They are too cheap', 'They work everywhere'], 'Wealthy places benefit most.'],
    ['Managed retreat means…', ['Moving people away from at-risk coasts', 'Building higher sea walls', 'Planting crops', 'Cutting emissions'], 'Used where defence costs too much.']
  ] },
{ id: 'c-actors', t: 'Who responds: governments, civil society and companies',
  main: 'Responses happen at every scale, from global agreements to companies and campaigners, but commitments do not always match action.',
  d: ['map:cumco2'],
  p: [
    ['Governments act through UN agreements.', 'Climate change is global, so countries negotiate together.', 'The Paris Agreement (2015) aims to keep warming well below 2°C and to pursue 1.5°C.'],
    ['Countries set their own targets.', 'Each submits a national plan (NDC) every five years.', 'Targets are not legally enforced, so ambition varies.'],
    ['Civil society pressures governments.', 'NGOs and protests raise awareness and hold leaders to account.', 'The Fridays for Future school strikes began in 2018.'],
    ['Companies cut emissions, or claim to.', 'Investors and customers want lower-carbon products.', 'Greenwashing is when claims are bigger than the real cuts.']
  ],
  eval: 'Global agreements set direction, but national politics and company action decide what actually happens.',
  q: [
    ['The Paris Agreement aims to keep warming…', ['Well below 2°C, ideally 1.5°C', 'Below 4°C', 'Below 0.5°C', 'At 3°C'], 'Agreed in 2015.'],
    ['An NDC is…', ['A country\'s national climate plan', 'An NGO', 'A carbon tax', 'A UN court'], 'Nationally Determined Contribution.'],
    ['Greenwashing means…', ['Exaggerating environmental claims', 'Planting forests', 'Cleaning rivers', 'Recycling water'], 'Marketing over real cuts.'],
    ['Fridays for Future is an example of…', ['Civil society action', 'A government treaty', 'A company pledge', 'A carbon market'], 'Youth-led protests since 2018.']
  ] }
]}
],
res: [
{ sec: '3.1 Global trends in consumption', items: [
{ id: 'r-dev', t: 'Measuring development',
  main: 'Development can be measured by income alone or by wider measures that include health, education and gender equality.',
  d: ['map:gdp', 'map:inc'],
  p: [
    ['GDP or GNI per person measures average income.', 'It is easy to compare but ignores inequality and quality of life.', 'GDP per person: Norway US${gdp:NOR}, Ethiopia US${gdp:ETH}.'],
    ['The World Bank groups countries by income.', 'Low, lower-middle, upper-middle and high income.', 'Use these names in exam answers instead of "rich" and "poor".'],
    ['HDI is a broader measure.', 'It combines life expectancy, education and income.', 'Two countries with similar GDP can have very different HDI.'],
    ['Gender measures show inequality.', 'The Gender Inequality Index covers reproductive health, empowerment and work.', 'Averages hide gaps between men and women.']
  ],
  eval: 'No single measure captures development. Combine income, social and gender measures.',
  q: [
    ['HDI combines…', ['Life expectancy, education and income', 'GDP and population', 'CO₂ and energy use', 'Fertility and migration'], 'The Human Development Index.'],
    ['A weakness of GDP per person is that it…', ['Hides inequality', 'Is hard to compare', 'Includes health', 'Measures happiness'], 'It is an average.'],
    ['How many World Bank income groups are there?', ['Four', 'Two', 'Three', 'Five'], 'Low, lower-middle, upper-middle and high.'],
    ['Which measure focuses on gaps between men and women?', ['Gender Inequality Index', 'GDP', 'HDI', 'Ecological footprint'], 'It includes reproductive health and empowerment.']
  ] },
{ id: 'r-cons', t: 'Rising consumption and the middle class',
  main: 'A fast-growing global middle class is consuming more food, water and energy, which increases pressure on resources.',
  d: ['chain:res:0', 'scatter:gdp:energy'],
  p: [
    ['The global middle class is growing fast.', 'Incomes are rising in Asia especially.', 'Since about 2018, over half the world has been middle class or richer (Brookings).'],
    ['Richer people consume more.', 'Higher incomes mean more meat, travel, goods and energy.', 'Energy use per person: USA {energy:USA} kWh, India {energy:IND} kWh.'],
    ['The ecological footprint measures demand on nature.', 'It is the land and sea area needed to supply what we use and absorb our waste.', 'Humanity uses more each year than Earth can renew. Earth Overshoot Day falls in late July or early August.'],
    ['Consumption is very unequal.', 'High-income countries use far more per person.', 'Population growth matters less than consumption per person.']
  ],
  eval: 'Rising consumption improves lives, but it is the main driver of resource pressure, more than population size.',
  q: [
    ['The ecological footprint measures…', ['The land and sea area needed to supply our consumption', 'CO₂ per person', 'Water stress', 'Population density'], 'Including absorbing waste.'],
    ['As incomes rise, diets usually include more…', ['Meat and dairy', 'Rice only', 'Root crops', 'Wild foods'], 'This uses more land and water.'],
    ['Earth Overshoot Day is when…', ['Humanity has used a year\'s worth of nature\'s renewal', 'Population hits a new record', 'Oil runs out', 'Emissions peak'], 'Late July or early August in recent years.'],
    ['Which drives resource pressure most?', ['Consumption per person', 'Population density', 'Altitude', 'Rainfall'], 'High-income consumption is far above average.']
  ] },
{ id: 'r-energy', t: 'Energy supply and security',
  main: 'The world still runs mostly on fossil fuels, and energy security depends on reliable, affordable access to supply.',
  d: ['map:fossil', 'map:energy'],
  p: [
    ['Fossil fuels dominate the energy mix.', 'They are cheap, reliable and built into existing systems.', 'Coal, oil and gas provide about 80% of the world\'s primary energy.'],
    ['Renewables are growing fast.', 'Solar and wind costs have fallen sharply.', 'Norway gets {renew:NOR}% of its energy from renewables, mostly hydro.'],
    ['Energy security means reliable, affordable supply.', 'Countries that import energy are exposed to price shocks and politics.', 'After Russia invaded Ukraine in 2022, Europe cut Russian gas and prices spiked.'],
    ['Nuclear is low-carbon but contested.', 'It gives steady power but raises waste and safety concerns.', 'Some countries are expanding it, others phasing it out.']
  ],
  eval: 'Renewables improve both security and emissions, but intermittency and storage remain challenges.',
  q: [
    ['About what share of world primary energy comes from fossil fuels?', ['80%', '20%', '50%', '95%'], 'Still dominant.'],
    ['Energy security means…', ['Reliable, affordable access to energy', 'Using only renewables', 'Exporting energy', 'Having nuclear weapons'], 'Supply that is not easily disrupted.'],
    ['Which event caused an energy security crisis in Europe?', ['Russia\'s invasion of Ukraine in 2022', 'The 2008 Olympics', 'Brexit in 2020', 'The 2011 Arab Spring'], 'Gas supplies were cut.'],
    ['A challenge of solar and wind is…', ['Intermittency', 'High emissions', 'Running out of fuel', 'Radioactive waste'], 'They depend on weather.']
  ] }
]},
{ sec: '3.2 Impacts of changing consumption', items: [
{ id: 'r-water', t: 'Water security',
  main: 'Water security depends on both physical supply and the money to access it, so scarcity can be physical or economic.',
  d: ['map:water'],
  p: [
    ['Physical scarcity means not enough water.', 'Demand exceeds what the climate and rivers supply.', 'Saudi Arabia withdraws {water:SAU}% of its renewable freshwater, so it relies on aquifers and desalination.'],
    ['Economic scarcity means no money to access it.', 'Water exists but pipes, wells and treatment are missing.', 'Common in parts of Sub-Saharan Africa, where water stress is low but access is poor.'],
    ['Agriculture uses most water.', 'Irrigation is very water-intensive.', 'About 70% of global freshwater withdrawals go to farming (FAO).'],
    ['Water stress is rising.', 'Population, diets, industry and climate change all add demand.', 'Above 100% means using more than is renewed each year.']
  ],
  eval: 'A water stress map shows physical scarcity but hides economic scarcity. Check what each measure leaves out.',
  q: [
    ['Economic water scarcity means…', ['There is no money for infrastructure', 'There is no rain', 'Aquifers are dry', 'Glaciers have melted'], 'Water exists but cannot be accessed.'],
    ['Which sector uses most freshwater globally?', ['Agriculture', 'Households', 'Industry', 'Tourism'], 'About 70%.'],
    ['Water stress above 100% means…', ['Withdrawing more than is renewed', 'No water is used', 'Water is plentiful', 'All water is recycled'], 'Fossil groundwater or desalination fills the gap.'],
    ['Which region has the highest water stress?', ['Middle East and North Africa', 'Amazon basin', 'Central Africa', 'Southeast Asia'], 'Dry climates, high demand.']
  ] },
{ id: 'r-food', t: 'Food security',
  main: 'Food security means everyone has reliable access to enough safe, nutritious food, and it depends on access as much as production.',
  d: ['chain:res:4'],
  p: [
    ['The world produces enough food overall.', 'Hunger is mostly about access and poverty.', 'Around 700 million people faced hunger in 2023 (FAO).'],
    ['FAO uses four pillars.', 'Availability, access, utilisation and stability.', 'A country can produce plenty but still have hungry people.'],
    ['Diet change adds pressure.', 'More meat means more land and water for animal feed.', 'Rising middle-class demand drives this.'],
    ['Biofuels compete with food.', 'Land used for fuel crops cannot grow food.', 'This can raise food prices for poor households.']
  ],
  eval: 'Food insecurity is more a problem of poverty and distribution than of total production.',
  q: [
    ['The four pillars of food security are…', ['Availability, access, utilisation, stability', 'Price, taste, size, colour', 'Supply, demand, trade, tax', 'Water, soil, sun, seeds'], 'FAO definition.'],
    ['Most hunger today is caused by…', ['Poverty and lack of access', 'Not enough global food', 'Too much rain', 'Too many farmers'], 'Food exists but people cannot get it.'],
    ['How can biofuels affect food security?', ['They compete for farmland, raising food prices', 'They lower food prices', 'They improve diets', 'They create rain'], 'Land use competition.'],
    ['About how many people faced hunger in 2023?', ['Around 700 million', 'Around 7 million', 'Around 3 billion', 'Around 70 million'], 'FAO estimate.']
  ] },
{ id: 'r-nexus', t: 'The water-energy-food nexus',
  main: 'Water, energy and food are linked, so a decision about one affects the others.',
  d: ['dia:nexus', 'chain:res:1', 'chain:res:5'],
  p: [
    ['Food needs water and energy.', 'Irrigation, pumping, fertiliser and machinery all use energy.', 'Groundwater pumping for irrigation lowers water tables.'],
    ['Energy needs water.', 'Power stations need cooling water, and hydro needs rivers.', 'Drought can cut power supply.'],
    ['Water needs energy.', 'Pumping, treating and desalinating water use energy.', 'Gulf desalination relies heavily on fossil fuels.'],
    ['Climate change stresses all three.', 'Drought hits crops, hydro and water supply at once.', 'Policies need to manage the three together.']
  ],
  eval: 'Treating water, energy and food separately creates trade-offs. Integrated planning works better.',
  q: [
    ['The nexus links…', ['Water, energy and food', 'Population, migration and cities', 'Oceans, ice and air', 'Trade, aid and debt'], 'Each depends on the others.'],
    ['How does energy depend on water?', ['Power stations need cooling water', 'Solar panels need rain', 'Oil is made of water', 'It does not'], 'Hydro needs rivers too.'],
    ['Desalination increases…', ['Energy use and emissions', 'Rainfall', 'Soil fertility', 'River flow'], 'It is energy-intensive.'],
    ['Why does irrigation pumping create a cycle?', ['Falling water tables mean deeper pumping and more energy', 'It raises rainfall', 'It lowers food production', 'It cools power stations'], 'A reinforcing loop.']
  ] }
]},
{ sec: '3.3 Resource stewardship', items: [
{ id: 'r-mal', t: 'Malthus, Boserup and neo-Malthusian views',
  main: 'Malthus argued population would outgrow food, while Boserup argued population pressure drives the innovation that increases food.',
  d: ['dia:malthus', 'chain:res:2', 'chain:res:3'],
  p: [
    ['Malthus (1798): population outruns food.', 'Population grows geometrically, food arithmetically.', 'He predicted famine, disease and war as "checks".'],
    ['Boserup (1965): necessity drives invention.', 'Pressure on food makes farmers intensify and innovate.', 'The Green Revolution (1960s) raised yields with new seeds, fertiliser and irrigation.'],
    ['Neo-Malthusians focus on environmental limits.', 'Resource use, not just food, may exceed what Earth can sustain.', 'The Club of Rome\'s Limits to Growth (1972) modelled collapse.'],
    ['Evidence supports both in parts.', 'Food output has outpaced population globally, but at an environmental cost.', 'Falling water tables and soil degradation suggest limits still exist.']
  ],
  eval: 'Boserup fits the last 60 years of food output better, but neo-Malthusian concerns about the environment remain valid.',
  q: [
    ['Malthus said food grows…', ['Arithmetically (1, 2, 3, 4)', 'Geometrically (1, 2, 4, 8)', 'Not at all', 'Faster than population'], 'Population grows geometrically.'],
    ['Boserup argued that…', ['Population pressure drives innovation', 'Famine controls population', 'Resources are fixed', 'Trade causes hunger'], 'Necessity is the mother of invention.'],
    ['The Green Revolution supports…', ['Boserup', 'Malthus', 'Neither', 'The DTM'], 'Innovation raised food output.'],
    ['Limits to Growth (1972) is a…', ['Neo-Malthusian view', 'Boserupian view', 'Population policy', 'Climate treaty'], 'From the Club of Rome.']
  ] },
{ id: 'r-sdg', t: 'Sustainable Development Goals and stewardship',
  main: 'Stewardship means using resources so future generations can meet their needs, guided by the SDGs and ideas like the circular economy.',
  d: [],
  p: [
    ['The SDGs set global targets.', '17 goals were agreed by UN members in 2015, for 2030.', 'Key ones for this unit: SDG 2 (hunger), 6 (water), 7 (energy), 12 (consumption), 13 (climate).'],
    ['A circular economy keeps materials in use.', 'Repairing, reusing and recycling cuts demand for new resources.', 'It replaces the linear "take, make, throw away" model.'],
    ['Efficiency reduces demand.', 'Better irrigation, insulation and appliances use less per person.', 'Drip irrigation delivers water straight to roots.'],
    ['Progress is uneven.', 'Funding, conflict and politics slow some countries.', 'Many targets are behind schedule for 2030.']
  ],
  eval: 'Strategies work best combined: efficiency, circular design and fairer access, measured against the SDGs.',
  q: [
    ['How many SDGs are there?', ['17', '8', '10', '25'], 'Agreed in 2015, for 2030.'],
    ['Which SDG covers clean water?', ['SDG 6', 'SDG 2', 'SDG 13', 'SDG 7'], 'Clean water and sanitation.'],
    ['A circular economy…', ['Keeps materials in use through reuse and recycling', 'Uses more raw materials', 'Sends waste to landfill', 'Only applies to energy'], 'It replaces take, make, throw away.'],
    ['Drip irrigation is an example of…', ['Water efficiency', 'Desalination', 'Biofuel', 'Geoengineering'], 'Less water per crop.']
  ] }
]}
]};
