import type {
  CountryDefinition,
  CountryKey,
  DivisionRecord,
  EnrichedCountry,
  EnrichedDivision,
  FitzpatrickIndex,
  FitzpatrickMeta,
  FitzpatrickTuple,
} from '@/types/fitzpatrick';

export const FITZ_META: readonly FitzpatrickMeta[] = [
  { id: 0, code: 'Type I', short: 'I', label: 'Very Fair', uv: 'Always burns, never tans', color: '#FDE7D6', textDark: true },
  { id: 1, code: 'Type II', short: 'II', label: 'Fair', uv: 'Usually burns, tans minimally', color: '#F4D0B1', textDark: true },
  { id: 2, code: 'Type III', short: 'III', label: 'Medium', uv: 'Sometimes mild burn, tans evenly', color: '#DFB086', textDark: true },
  { id: 3, code: 'Type IV', short: 'IV', label: 'Olive Brown', uv: 'Rarely burns, tans easily', color: '#C18A5B', textDark: false },
  { id: 4, code: 'Type V', short: 'V', label: 'Dark Brown', uv: 'Very rarely burns, tans darkly', color: '#8D5524', textDark: false },
  { id: 5, code: 'Type VI', short: 'VI', label: 'Deep Brown', uv: 'Never burns, deeply pigmented', color: '#4A2511', textDark: false },
];

const INDIA_DATA: DivisionRecord[] = [
  // NORTH
  { name: 'Uttar Pradesh', type: 'State', region: 'North', pop: 243500000, fitz: [0.1, 1.4, 14.5, 44.0, 35.5, 4.5], notes: 'India’s most populous state across the Indo-Gangetic plain; predominantly Types IV and V with a notable Type III presence in western and northern districts.' },
  { name: 'Rajasthan', type: 'State', region: 'North', pop: 83800000, fitz: [0.1, 1.5, 16.4, 46.0, 32.5, 3.5], notes: 'Arid and semi-arid high-UV climate; predominantly Type IV and Type V with substantial Type III representation across western and northern belts.' },
  { name: 'Punjab', type: 'State', region: 'North', pop: 31500000, fitz: [0.3, 4.2, 29.5, 47.0, 17.5, 1.5], notes: 'Northwestern plains with higher proportion of Types III and IV compared to the national average, and moderate Type II prevalence.' },
  { name: 'Haryana', type: 'State', region: 'North', pop: 31400000, fitz: [0.2, 2.8, 22.0, 47.5, 25.0, 2.5], notes: 'Transitional northern profile balancing Type IV dominance with strong Type III and Type V populations.' },
  { name: 'Delhi', type: 'Union Territory', region: 'North', pop: 22400000, fitz: [0.2, 2.8, 21.0, 45.0, 27.5, 3.5], notes: 'Cosmopolitan national capital territory reflecting pan-Indian migration, closely mirroring a slightly lighter-shifted northern average.' },
  { name: 'Jammu & Kashmir', type: 'Union Territory', region: 'North', pop: 14100000, fitz: [0.8, 10.2, 39.0, 38.0, 11.2, 0.8], notes: 'High-latitude Himalayan region with lower annual UV index; significantly elevated Type II and Type III phototypes.' },
  { name: 'Uttarakhand', type: 'State', region: 'North', pop: 12000000, fitz: [0.3, 4.7, 29.0, 46.0, 18.5, 1.5], notes: 'Himalayan foothills and valleys showing elevated Type III and Type IV prevalence with lower Type VI occurrence.' },
  { name: 'Himachal Pradesh', type: 'State', region: 'North', pop: 7600000, fitz: [0.6, 8.4, 37.0, 41.0, 12.2, 0.8], notes: 'Alpine and sub-Himalayan topography with one of the highest combined shares of Types II and III in India.' },
  { name: 'Chandigarh', type: 'Union Territory', region: 'North', pop: 1270000, fitz: [0.3, 4.0, 28.2, 46.5, 19.2, 1.8], notes: 'Urban northern union territory reflecting Punjab, Haryana, and Himachal demographic mixes.' },
  { name: 'Ladakh', type: 'Union Territory', region: 'North', pop: 308000, fitz: [0.5, 7.5, 38.0, 42.0, 11.3, 0.7], notes: 'High-altitude cold desert; strong Type III and IV base with notable sun-induced tanning from high-altitude UV.' },

  // WEST
  { name: 'Maharashtra', type: 'State', region: 'West', pop: 129800000, fitz: [0.1, 1.2, 12.7, 42.5, 38.0, 5.5], notes: 'Diverse western state spanning Konkan coast, Western Ghats, and Deccan plateau; balanced Type IV and V majority.' },
  { name: 'Gujarat', type: 'State', region: 'West', pop: 74400000, fitz: [0.1, 1.6, 17.3, 46.5, 31.0, 3.5], notes: 'Western coastal and semi-arid state dominated by Type IV, with strong Type V and Type III segments.' },
  { name: 'Goa', type: 'State', region: 'West', pop: 1600000, fitz: [0.2, 2.3, 18.5, 45.0, 30.0, 4.0], notes: 'Coastal western state with predominantly Type IV and V populations and a distinct Type III share.' },
  { name: 'Dadra & Nagar Haveli and Daman & Diu', type: 'Union Territory', region: 'West', pop: 1380000, fitz: [0.1, 1.2, 13.7, 43.0, 37.0, 5.0], notes: 'Coastal and industrial western UT with a mixed Gujarat-Maharashtra demographic profile dominated by Types IV and V.' },

  // CENTRAL
  { name: 'Madhya Pradesh', type: 'State', region: 'Central', pop: 89700000, fitz: [0.1, 1.0, 11.4, 42.0, 39.5, 6.0], notes: 'Heartland state with broad Type IV and V distribution and significant tribal and rural populations.' },
  { name: 'Chhattisgarh', type: 'State', region: 'Central', pop: 31200000, fitz: [0.1, 0.7, 8.2, 36.0, 46.0, 9.0], notes: 'Forested central-eastern state with high Type V representation alongside Type IV and elevated Type VI.' },

  // EAST
  { name: 'Bihar', type: 'State', region: 'East', pop: 132400000, fitz: [0.1, 0.9, 10.5, 41.0, 41.5, 6.0], notes: 'Eastern Gangetic plains with nearly equal dominance of Types IV and V and moderate Type III and VI presence.' },
  { name: 'West Bengal', type: 'State', region: 'East', pop: 100800000, fitz: [0.1, 1.3, 13.6, 42.5, 37.5, 5.0], notes: 'Deltaic eastern state spanning Darjeeling hills to coastal Sundarbans; strong Type IV and V majority.' },
  { name: 'Odisha', type: 'State', region: 'East', pop: 47200000, fitz: [0.1, 0.7, 7.7, 35.5, 46.5, 9.5], notes: 'Eastern coastal and plateau state with prominent Type V majority and substantial Type IV and VI segments.' },
  { name: 'Jharkhand', type: 'State', region: 'East', pop: 41200000, fitz: [0.1, 0.7, 8.2, 36.0, 45.5, 9.5], notes: 'Chota Nagpur plateau state characterized by dominant Type V and Type IV phototypes.' },

  // SOUTH
  { name: 'Tamil Nadu', type: 'State', region: 'South', pop: 78200000, fitz: [0.1, 0.5, 6.4, 30.5, 50.0, 12.5], notes: 'High-UV tropical southern state; strongly Type V dominant with substantial Type IV and India’s highest Type VI share.' },
  { name: 'Karnataka', type: 'State', region: 'South', pop: 69300000, fitz: [0.1, 0.8, 9.6, 37.5, 43.5, 8.5], notes: 'Deccan and coastal southern state featuring a strong Type V and Type IV blend, plus cosmopolitan Bengaluru.' },
  { name: 'Andhra Pradesh', type: 'State', region: 'South', pop: 54100000, fitz: [0.1, 0.6, 7.3, 33.5, 48.0, 10.5], notes: 'Southeastern coastal state with intense solar irradiance; predominantly Type V followed by Type IV and VI.' },
  { name: 'Telangana', type: 'State', region: 'South', pop: 38900000, fitz: [0.1, 0.8, 9.1, 37.0, 44.5, 8.5], notes: 'Deccan plateau state with Type V and Type IV dominance and diverse urban demographics in Hyderabad.' },
  { name: 'Kerala', type: 'State', region: 'South', pop: 36200000, fitz: [0.1, 0.9, 10.5, 38.5, 42.5, 7.5], notes: 'Tropical southwestern coastal state with balanced Type V and Type IV majority and moderate Type III.' },
  { name: 'Puducherry', type: 'Union Territory', region: 'South', pop: 1710000, fitz: [0.1, 0.7, 7.7, 33.5, 47.0, 11.0], notes: 'Southern coastal union territory closely aligned with Tamil Nadu’s Type V and IV phototype profile.' },

  // NORTHEAST
  { name: 'Assam', type: 'State', region: 'Northeast', pop: 36900000, fitz: [0.1, 1.8, 19.6, 47.0, 28.0, 3.5], notes: 'Brahmaputra and Barak valley state with a rich demographic mix; strongly Type IV dominant with high Type III and V.' },
  { name: 'Tripura', type: 'State', region: 'Northeast', pop: 4250000, fitz: [0.1, 1.7, 19.2, 47.0, 28.5, 3.5], notes: 'Northeastern state blending hilly indigenous and plain populations; Type IV majority with strong Type V and III.' },
  { name: 'Meghalaya', type: 'State', region: 'Northeast', pop: 3480000, fitz: [0.2, 3.3, 28.5, 49.0, 17.8, 1.2], notes: 'High-rainfall plateau state with elevated Type III and dominant Type IV phototypes.' },
  { name: 'Manipur', type: 'State', region: 'Northeast', pop: 3310000, fitz: [0.3, 4.2, 32.5, 48.0, 14.2, 0.8], notes: 'Valley and hill state in the Northeast with high Type III and IV concentration and minimal Type VI.' },
  { name: 'Nagaland', type: 'State', region: 'Northeast', pop: 2310000, fitz: [0.3, 4.0, 31.7, 48.5, 14.7, 0.8], notes: 'Mountainous northeastern state with predominantly Type IV and Type III phototypes.' },
  { name: 'Arunachal Pradesh', type: 'State', region: 'Northeast', pop: 1620000, fitz: [0.3, 4.5, 33.2, 47.5, 13.7, 0.8], notes: 'Eastern Himalayan state exhibiting strong Type III and Type IV prevalence across highland communities.' },
  { name: 'Mizoram', type: 'State', region: 'Northeast', pop: 1280000, fitz: [0.3, 4.7, 34.0, 47.0, 13.2, 0.8], notes: 'Hill state with one of the highest Type III shares in eastern India alongside a dominant Type IV base.' },
  { name: 'Sikkim', type: 'State', region: 'Northeast', pop: 705000, fitz: [0.4, 5.6, 35.0, 45.5, 12.7, 0.8], notes: 'High-altitude Himalayan state with notably elevated Type II and Type III phototypes.' },

  // ISLANDS
  { name: 'Andaman & Nicobar Islands', type: 'Union Territory', region: 'Islands', pop: 415000, fitz: [0.1, 0.9, 10.0, 37.0, 43.0, 9.0], notes: 'Bay of Bengal archipelago with a diverse settler and indigenous population; Type V and Type IV dominant.' },
  { name: 'Lakshadweep', type: 'Union Territory', region: 'Islands', pop: 70000, fitz: [0.1, 0.7, 8.2, 36.0, 46.0, 9.0], notes: 'Arabian Sea coral archipelago with high tropical UV exposure; predominantly Type V and Type IV.' },
];

const PAKISTAN_DATA: DivisionRecord[] = [
  { name: 'Punjab', type: 'Province', region: 'Central', pop: 135200000, fitz: [0.2, 3.0, 24.8, 47.0, 23.0, 2.0], notes: 'Pakistan’s most populous province across the Indus fertile plains; predominantly Type IV with strong Type III and Type V representation.' },
  { name: 'Sindh', type: 'Province', region: 'South', pop: 58900000, fitz: [0.1, 1.5, 16.4, 44.5, 33.0, 4.5], notes: 'Southern arid and coastal province including cosmopolitan Karachi; predominantly Types IV and V with moderate Type III.' },
  { name: 'Khyber Pakhtunkhwa', type: 'Province', region: 'North', pop: 43200000, fitz: [0.7, 9.3, 38.0, 39.5, 11.7, 0.8], notes: 'Northwestern mountainous province with higher elevation and latitude; elevated Type III and Type II shares alongside Type IV.' },
  { name: 'Balochistan', type: 'Province', region: 'West', pop: 15800000, fitz: [0.2, 2.8, 22.0, 46.0, 26.0, 3.0], notes: 'Southwestern arid plateau province with high solar irradiance; Type IV dominant with notable Type V and Type III segments.' },
  { name: 'Azad Jammu & Kashmir', type: 'Territory', region: 'North', pop: 4450000, fitz: [0.8, 9.7, 38.5, 38.5, 11.7, 0.8], notes: 'Himalayan foothill and mountain territory displaying elevated Type III and Type II phototypes.' },
  { name: 'Islamabad Capital Territory', type: 'Territory', region: 'Central', pop: 2550000, fitz: [0.4, 5.1, 29.5, 44.5, 19.0, 1.5], notes: 'Federal capital reflecting pan-Pakistani urban migration with a Potohar plateau baseline.' },
  { name: 'Gilgit-Baltistan', type: 'Territory', region: 'North', pop: 1650000, fitz: [1.0, 11.5, 41.5, 36.5, 9.0, 0.5], notes: 'Karakoram and high-Himalayan region with some of South Asia’s highest Type II and Type III phototype shares.' },
];

const AFGHANISTAN_DATA: DivisionRecord[] = [
  { name: 'Kabul', type: 'Province', region: 'Central', pop: 6150000, fitz: [0.8, 10.2, 40.0, 38.0, 10.4, 0.6], notes: 'High-altitude national capital basin with diverse multi-ethnic demographics; predominantly Types III and IV.' },
  { name: 'Herat', type: 'Province', region: 'West', pop: 2480000, fitz: [0.6, 8.9, 39.5, 39.5, 10.9, 0.6], notes: 'Western oasis and plateau province closely aligned with Iranian plateau phototype profiles (Types III and IV).' },
  { name: 'Nangarhar', type: 'Province', region: 'East', pop: 1960000, fitz: [0.5, 7.0, 35.5, 42.5, 13.7, 0.8], notes: 'Warmer eastern valley province bordering Khyber Pakhtunkhwa; strong Type IV and Type III distribution.' },
  { name: 'Balkh', type: 'Province', region: 'North', pop: 1740000, fitz: [0.8, 10.2, 41.0, 37.5, 9.9, 0.6], notes: 'Northern Bactrian plains province with elevated Type III and Type II shares.' },
  { name: 'Kandahar', type: 'Province', region: 'South', pop: 1650000, fitz: [0.4, 6.1, 34.5, 43.5, 14.7, 0.8], notes: 'Arid southern province with high annual sunshine; Type IV and Type III dominant.' },
  { name: 'Helmand', type: 'Province', region: 'South', pop: 1620000, fitz: [0.4, 5.6, 33.5, 44.5, 15.1, 0.9], notes: 'Desert and river-valley southern province with intense UV exposure; Types IV and III predominate.' },
  { name: 'Ghazni', type: 'Province', region: 'Central', pop: 1580000, fitz: [0.7, 9.3, 40.0, 39.0, 10.4, 0.6], notes: 'High-plateau central province characterized by strong Type III and Type IV prevalence.' },
  { name: 'Kunduz', type: 'Province', region: 'Northeast', pop: 1320000, fitz: [0.8, 10.2, 41.0, 37.5, 9.9, 0.6], notes: 'Northeastern river-basin province with mixed Central Asian and highland phototype profiles.' },
  { name: 'Takhar', type: 'Province', region: 'Northeast', pop: 1290000, fitz: [0.9, 10.6, 41.5, 37.0, 9.5, 0.5], notes: 'Foothill and valley province in northeastern Afghanistan; elevated Types III and II.' },
  { name: 'Faryab', type: 'Province', region: 'North', pop: 1280000, fitz: [0.8, 9.7, 40.5, 38.5, 9.9, 0.6], notes: 'Northwestern steppe province dominated by Types III and IV.' },
  { name: 'Badakhshan', type: 'Province', region: 'Northeast', pop: 1230000, fitz: [1.3, 13.7, 43.0, 33.5, 8.0, 0.5], notes: 'Pamir and Hindu Kush alpine province with Afghanistan’s highest combined Type I–III phototype share.' },
  { name: 'Baghlan', type: 'Province', region: 'Northeast', pop: 1180000, fitz: [0.8, 10.2, 41.0, 37.5, 9.9, 0.6], notes: 'Northern Hindu Kush slope province with predominant Type III and Type IV populations.' },
  { name: 'Ghor', type: 'Province', region: 'West', pop: 890000, fitz: [0.8, 10.2, 41.0, 37.5, 9.9, 0.6], notes: 'Central-western mountainous province with high Type III and Type IV prevalence.' },
  { name: 'Parwan', type: 'Province', region: 'Central', pop: 860000, fitz: [0.9, 11.1, 41.5, 36.5, 9.5, 0.5], notes: 'Mountain-rimmed province north of Kabul with elevated Types III and II.' },
  { name: 'Paktika', type: 'Province', region: 'East', pop: 890000, fitz: [0.5, 7.0, 36.5, 42.5, 12.8, 0.7], notes: 'Southeastern highland province balancing Type IV and Type III dominance.' },
  { name: 'Badghis', type: 'Province', region: 'West', pop: 640000, fitz: [0.7, 9.3, 40.0, 39.0, 10.4, 0.6], notes: 'Northwestern hilly province with balanced Type III and Type IV distribution.' },
  { name: 'Wardak', type: 'Province', region: 'Central', pop: 760000, fitz: [0.8, 10.2, 40.5, 38.0, 9.9, 0.6], notes: 'High-elevation central province directly southwest of Kabul.' },
  { name: 'Paktia', type: 'Province', region: 'East', pop: 720000, fitz: [0.6, 8.4, 38.0, 41.0, 11.3, 0.7], notes: 'Mountainous eastern province with strong Type IV and Type III shares.' },
  { name: 'Jowzjan', type: 'Province', region: 'North', pop: 710000, fitz: [0.8, 9.7, 40.5, 38.5, 9.9, 0.6], notes: 'Northern plains province bordering Turkmenistan; Types III and IV predominate.' },
  { name: 'Sar-e Pol', type: 'Province', region: 'North', pop: 720000, fitz: [0.8, 9.7, 40.5, 38.5, 9.9, 0.6], notes: 'Northern foothill province with strong Type III and Type IV profile.' },
  { name: 'Khost', type: 'Province', region: 'East', pop: 740000, fitz: [0.5, 7.0, 36.0, 42.5, 13.2, 0.8], notes: 'Southeastern basin province with a predominantly Type IV and Type III population.' },
  { name: 'Farah', type: 'Province', region: 'West', pop: 660000, fitz: [0.5, 7.0, 36.5, 42.5, 12.8, 0.7], notes: 'Arid western province with high solar exposure and Type IV/III majority.' },
  { name: 'Daykundi', type: 'Province', region: 'Central', pop: 600000, fitz: [0.9, 10.6, 42.0, 36.5, 9.5, 0.5], notes: 'Central highland province in the Hazarajat region; high Type III and Type II presence.' },
  { name: 'Kunar', type: 'Province', region: 'East', pop: 580000, fitz: [0.8, 10.2, 39.5, 38.5, 10.4, 0.6], notes: 'Forested eastern Hindu Kush valleys with elevated Type III and Type II shares.' },
  { name: 'Laghman', type: 'Province', region: 'East', pop: 575000, fitz: [0.6, 8.4, 38.0, 41.0, 11.3, 0.7], notes: 'Eastern river-valley province bridging Kabul and Nangarhar.' },
  { name: 'Kapisa', type: 'Province', region: 'Central', pop: 565000, fitz: [0.9, 11.1, 41.5, 36.5, 9.5, 0.5], notes: 'Mountainous province northeast of Kabul with strong Type III prevalence.' },
  { name: 'Bamyan', type: 'Province', region: 'Central', pop: 575000, fitz: [1.0, 11.5, 42.5, 35.5, 9.0, 0.5], notes: 'High-altitude central mountain province with elevated Type II and Type III shares.' },
  { name: 'Uruzgan', type: 'Province', region: 'South', pop: 510000, fitz: [0.5, 7.0, 36.5, 42.5, 12.8, 0.7], notes: 'South-central mountainous province dominated by Types IV and III.' },
  { name: 'Logar', type: 'Province', region: 'Central', pop: 510000, fitz: [0.7, 9.3, 39.5, 39.5, 10.4, 0.6], notes: 'Central valley province south of Kabul; balanced Type III and Type IV.' },
  { name: 'Samangan', type: 'Province', region: 'North', pop: 505000, fitz: [0.8, 10.2, 41.0, 37.5, 9.9, 0.6], notes: 'Northern mountain-steppe province with high Type III and IV shares.' },
  { name: 'Zabul', type: 'Province', region: 'South', pop: 455000, fitz: [0.5, 6.5, 35.5, 43.5, 13.2, 0.8], notes: 'Arid southern upland province dominated by Types IV and III.' },
  { name: 'Nimruz', type: 'Province', region: 'West', pop: 215000, fitz: [0.3, 4.7, 30.0, 46.5, 17.5, 1.0], notes: 'Southwestern desert province with intense solar irradiance; strongest Type IV and V share in Afghanistan.' },
  { name: 'Panjshir', type: 'Province', region: 'Central', pop: 205000, fitz: [1.2, 13.3, 43.0, 34.0, 8.0, 0.5], notes: 'High Hindu Kush valley with elevated Type II and Type III phototypes.' },
  { name: 'Nuristan', type: 'Province', region: 'East', pop: 195000, fitz: [1.4, 14.6, 43.5, 32.5, 7.5, 0.5], notes: 'Remote alpine eastern province with notably high Type II and Type III prevalence.' },
];

const BANGLADESH_DATA: DivisionRecord[] = [
  { name: 'Dhaka', type: 'Division', region: 'Central', pop: 46800000, fitz: [0.1, 1.1, 12.8, 43.5, 38.0, 4.5], notes: 'Most populous division anchored by metropolitan Dhaka; mirrors the national deltaic Type IV and V majority.' },
  { name: 'Chattogram', type: 'Division', region: 'Southeast', pop: 34900000, fitz: [0.1, 1.3, 14.6, 44.5, 35.5, 4.0], notes: 'Southeastern coastal and Hill Tracts division; Type IV and V dominant with slightly elevated Type III in hill districts.' },
  { name: 'Rajshahi', type: 'Division', region: 'West', pop: 21200000, fitz: [0.1, 1.0, 12.4, 43.0, 39.0, 4.5], notes: 'Western Barind tract and Padma basin division; predominantly Types IV and V.' },
  { name: 'Rangpur', type: 'Division', region: 'North', pop: 18400000, fitz: [0.1, 1.2, 13.7, 43.5, 37.5, 4.0], notes: 'Northern sub-Himalayan plains division with strong Type IV and V representation and moderate Type III.' },
  { name: 'Khulna', type: 'Division', region: 'Southwest', pop: 18100000, fitz: [0.1, 1.0, 11.9, 42.5, 39.5, 5.0], notes: 'Southwestern Sundarbans delta division with strong Type IV and V phototypes.' },
  { name: 'Mymensingh', type: 'Division', region: 'North', pop: 12900000, fitz: [0.1, 1.2, 13.7, 44.0, 37.0, 4.0], notes: 'North-central Brahmaputra basin division bordering Meghalaya; Type IV and V dominant.' },
  { name: 'Sylhet', type: 'Division', region: 'Northeast', pop: 11700000, fitz: [0.1, 1.6, 16.8, 45.5, 32.5, 3.5], notes: 'Northeastern tea-garden and haor basin division with slightly higher Type III and IV shares.' },
  { name: 'Barishal', type: 'Division', region: 'South', pop: 9600000, fitz: [0.1, 0.9, 11.5, 42.0, 40.5, 5.0], notes: 'Southern coastal riverine division with high Type IV and V concentration.' },
];

const CHINA_DATA: DivisionRecord[] = [
  // NORTH
  { name: 'Hebei', type: 'Province', region: 'North', pop: 73800000, fitz: [0.4, 7.6, 46.0, 41.0, 4.8, 0.2], notes: 'North China Plain province surrounding Beijing and Tianjin; predominantly Type III and Type IV.' },
  { name: 'Shanxi', type: 'Province', region: 'North', pop: 34500000, fitz: [0.4, 7.6, 46.5, 40.5, 4.8, 0.2], notes: 'Loess Plateau northern province with strong Type III majority and substantial Type IV.' },
  { name: 'Inner Mongolia', type: 'Autonomous Region', region: 'North', pop: 23900000, fitz: [0.5, 8.5, 46.5, 39.5, 4.8, 0.2], notes: 'Northern plateau and steppe region with high Type III and elevated Type II shares.' },
  { name: 'Beijing', type: 'Municipality', region: 'North', pop: 21900000, fitz: [0.5, 9.0, 47.5, 38.5, 4.3, 0.2], notes: 'Cosmopolitan northern capital municipality with high Type III and Type II representation.' },
  { name: 'Tianjin', type: 'Municipality', region: 'North', pop: 13650000, fitz: [0.5, 8.5, 47.0, 39.5, 4.3, 0.2], notes: 'Bohai coastal municipality exhibiting classic North China Type III and IV phototype profiles.' },

  // NORTHEAST
  { name: 'Liaoning', type: 'Province', region: 'Northeast', pop: 41600000, fitz: [0.7, 11.8, 49.5, 34.5, 3.3, 0.2], notes: 'Northeastern coastal province with lower annual UV index; elevated Type II and dominant Type III.' },
  { name: 'Heilongjiang', type: 'Province', region: 'Northeast', pop: 30400000, fitz: [0.9, 13.6, 50.5, 32.0, 2.8, 0.2], notes: 'China’s northernmost province; highest combined Type II and Type III phototype shares nationally.' },
  { name: 'Jilin', type: 'Province', region: 'Northeast', pop: 23200000, fitz: [0.8, 12.7, 50.0, 33.5, 2.8, 0.2], notes: 'High-latitude northeastern province characterized by dominant Type III and elevated Type II.' },

  // EAST
  { name: 'Shandong', type: 'Province', region: 'East', pop: 101100000, fitz: [0.4, 7.6, 46.0, 41.0, 4.8, 0.2], notes: 'Populous eastern peninsula province; balanced Type III and Type IV distribution.' },
  { name: 'Jiangsu', type: 'Province', region: 'East', pop: 85300000, fitz: [0.4, 7.6, 46.0, 41.0, 4.8, 0.2], notes: 'Yangtze Delta coastal province dominated by Types III and IV.' },
  { name: 'Zhejiang', type: 'Province', region: 'East', pop: 66500000, fitz: [0.3, 6.7, 44.5, 43.0, 5.3, 0.2], notes: 'Eastern coastal province with balanced Type III and Type IV prevalence.' },
  { name: 'Anhui', type: 'Province', region: 'East', pop: 61100000, fitz: [0.3, 6.7, 44.5, 43.0, 5.3, 0.2], notes: 'East-central Yangtze and Huai river province; predominantly Types III and IV.' },
  { name: 'Jiangxi', type: 'Province', region: 'East', pop: 45100000, fitz: [0.2, 5.3, 41.5, 46.0, 6.8, 0.2], notes: 'Southeastern inland province with Type IV slightly exceeding Type III.' },
  { name: 'Fujian', type: 'Province', region: 'East', pop: 41900000, fitz: [0.2, 4.8, 40.0, 47.0, 7.7, 0.3], notes: 'Subtropical southeastern coastal province with strong Type IV and Type III presence.' },
  { name: 'Shanghai', type: 'Municipality', region: 'East', pop: 24950000, fitz: [0.5, 8.5, 47.5, 39.0, 4.3, 0.2], notes: 'Global financial hub on the Yangtze estuary; high Type III and IV urban profile.' },

  // CENTRAL & SOUTH
  { name: 'Guangdong', type: 'Province', region: 'South', pop: 127500000, fitz: [0.2, 3.8, 37.0, 48.5, 10.1, 0.4], notes: 'China’s most populous province in the subtropical Pearl River Delta; Type IV dominant with notable Type III and Type V.' },
  { name: 'Henan', type: 'Province', region: 'Central', pop: 98100000, fitz: [0.3, 6.7, 44.5, 43.0, 5.3, 0.2], notes: 'Central Yellow River plains province with near-even Type III and Type IV shares.' },
  { name: 'Hunan', type: 'Province', region: 'Central', pop: 65600000, fitz: [0.3, 5.7, 42.5, 45.0, 6.3, 0.2], notes: 'South-central province south of Dongting Lake; Types IV and III predominate.' },
  { name: 'Hubei', type: 'Province', region: 'Central', pop: 58300000, fitz: [0.3, 6.2, 43.5, 44.0, 5.8, 0.2], notes: 'Central Yangtze basin province anchored by Wuhan; balanced Type IV and Type III.' },
  { name: 'Guangxi', type: 'Autonomous Region', region: 'South', pop: 50200000, fitz: [0.1, 3.4, 34.5, 49.5, 12.0, 0.5], notes: 'Subtropical karst region bordering Vietnam; Type IV majority with elevated Type V.' },
  { name: 'Hainan', type: 'Province', region: 'South', pop: 10500000, fitz: [0.1, 2.9, 32.0, 50.5, 13.9, 0.6], notes: 'Tropical island province with China’s highest solar irradiance and Type IV–V phototype share.' },
  { name: 'Hong Kong', type: 'SAR', region: 'South', pop: 7550000, fitz: [0.3, 5.2, 40.5, 45.5, 8.1, 0.4], notes: 'Special Administrative Region with predominantly Cantonese Type IV and Type III demographics.' },
  { name: 'Macau', type: 'SAR', region: 'South', pop: 690000, fitz: [0.3, 5.2, 40.5, 45.5, 8.1, 0.4], notes: 'Coastal Special Administrative Region on the Pearl River Delta; Types IV and III predominate.' },

  // SOUTHWEST
  { name: 'Sichuan', type: 'Province', region: 'Southwest', pop: 83600000, fitz: [0.3, 6.7, 44.5, 42.5, 5.8, 0.2], notes: 'Cloudy Sichuan Basin with lower UV index yields strong Type III alongside highland Type IV.' },
  { name: 'Yunnan', type: 'Province', region: 'Southwest', pop: 46700000, fitz: [0.2, 3.8, 35.0, 48.5, 12.0, 0.5], notes: 'High-UV southwestern plateau bordering Southeast Asia; predominantly Type IV with elevated Type V.' },
  { name: 'Guizhou', type: 'Province', region: 'Southwest', pop: 38600000, fitz: [0.2, 4.8, 39.5, 47.0, 8.2, 0.3], notes: 'Mountainous karst plateau province dominated by Types IV and III.' },
  { name: 'Chongqing', type: 'Municipality', region: 'Southwest', pop: 31900000, fitz: [0.3, 6.7, 44.5, 42.5, 5.8, 0.2], notes: 'Foggy Yangtze gorge municipality with balanced Type III and Type IV phototypes.' },
  { name: 'Tibet', type: 'Autonomous Region', region: 'Southwest', pop: 3680000, fitz: [0.2, 4.3, 35.5, 48.5, 11.1, 0.4], notes: 'High-altitude Himalayan plateau with extreme UV radiation; predominantly Type IV with notable tanning.' },

  // NORTHWEST
  { name: 'Shaanxi', type: 'Province', region: 'Northwest', pop: 39500000, fitz: [0.4, 7.6, 46.0, 41.0, 4.8, 0.2], notes: 'Northwestern cradle of Chinese civilization centered on Xi’an; predominantly Types III and IV.' },
  { name: 'Xinjiang', type: 'Autonomous Region', region: 'Northwest', pop: 26100000, fitz: [0.8, 11.2, 45.0, 37.5, 5.3, 0.2], notes: 'Eurasian crossroads with diverse Central Asian and Han demographics; elevated Type II and strong Type III.' },
  { name: 'Gansu', type: 'Province', region: 'Northwest', pop: 24600000, fitz: [0.4, 7.6, 45.0, 41.5, 5.3, 0.2], notes: 'Hexi Corridor dryland province with predominant Type III and Type IV profiles.' },
  { name: 'Ningxia', type: 'Autonomous Region', region: 'Northwest', pop: 7300000, fitz: [0.4, 7.6, 45.5, 41.0, 5.3, 0.2], notes: 'Yellow River plateau autonomous region with balanced Type III and IV shares.' },
  { name: 'Qinghai', type: 'Province', region: 'Northwest', pop: 5950000, fitz: [0.3, 5.7, 39.5, 45.5, 8.7, 0.3], notes: 'High-altitude Tibetan Plateau province with intense UV exposure; Types IV and III predominate.' },
];

const INDONESIA_DATA: DivisionRecord[] = [
  // JAVA
  { name: 'West Java', type: 'Province', region: 'Java', pop: 50650000, fitz: [0.1, 1.9, 20.0, 54.0, 22.5, 1.5], notes: 'Indonesia’s most populous province across the Sunda highlands and coast; predominantly Type IV with balanced Type III and V.' },
  { name: 'East Java', type: 'Province', region: 'Java', pop: 41950000, fitz: [0.1, 1.4, 16.5, 53.0, 27.0, 2.0], notes: 'Eastern Javanese industrial and agricultural heartland; strong Type IV majority with notable Type V representation.' },
  { name: 'Central Java', type: 'Province', region: 'Java', pop: 38100000, fitz: [0.1, 1.7, 18.7, 54.0, 24.0, 1.5], notes: 'Populous heartland of Java exhibiting classic Type IV dominance with substantial Type V and Type III segments.' },
  { name: 'Banten', type: 'Province', region: 'Java', pop: 12650000, fitz: [0.1, 1.9, 19.0, 54.0, 23.5, 1.5], notes: 'Western Javanese industrial and suburban province bordering Jakarta; predominantly Type IV.' },
  { name: 'DKI Jakarta', type: 'Special Region', region: 'Java', pop: 10850000, fitz: [0.2, 2.8, 25.0, 51.0, 19.5, 1.5], notes: 'Cosmopolitan national capital reflecting archipelago-wide migration and elevated Type III representation.' },
  { name: 'DI Yogyakarta', type: 'Special Region', region: 'Java', pop: 3820000, fitz: [0.1, 1.9, 19.5, 54.0, 23.0, 1.5], notes: 'Cultural and university hub in southern Central Java dominated by Type IV phototypes.' },

  // SUMATRA
  { name: 'North Sumatra', type: 'Province', region: 'Sumatra', pop: 15650000, fitz: [0.1, 2.0, 20.4, 53.5, 22.5, 1.5], notes: 'Diverse northern Sumatran province anchored by Medan; strong Type IV majority with elevated Type III.' },
  { name: 'Lampung', type: 'Province', region: 'Sumatra', pop: 9480000, fitz: [0.1, 1.4, 16.5, 53.0, 27.0, 2.0], notes: 'Southernmost Sumatran province with strong Javanese and Sundanese migration; Types IV and V predominate.' },
  { name: 'South Sumatra', type: 'Province', region: 'Sumatra', pop: 8950000, fitz: [0.1, 1.5, 17.4, 53.5, 25.5, 2.0], notes: 'Lowland river-basin province centered on Palembang; predominantly Type IV and Type V.' },
  { name: 'Riau', type: 'Province', region: 'Sumatra', pop: 6850000, fitz: [0.1, 1.9, 19.5, 53.5, 23.5, 1.5], notes: 'Equatorial eastern Sumatran province dominated by Type IV with balanced Type III and V.' },
  { name: 'West Sumatra', type: 'Province', region: 'Sumatra', pop: 5840000, fitz: [0.1, 1.9, 20.0, 54.0, 22.5, 1.5], notes: 'Minangkabau highland and coastal province with predominant Type IV and moderate Type III.' },
  { name: 'Aceh', type: 'Special Region', region: 'Sumatra', pop: 5620000, fitz: [0.1, 1.5, 17.4, 53.0, 26.0, 2.0], notes: 'Northernmost Sumatran province with diverse Indian Ocean coastal heritage; Types IV and V predominate.' },
  { name: 'Jambi', type: 'Province', region: 'Sumatra', pop: 3760000, fitz: [0.1, 1.7, 18.2, 53.5, 24.5, 2.0], notes: 'Central Sumatran riverine province with classic Type IV and V profile.' },
  { name: 'Riau Islands', type: 'Province', region: 'Sumatra', pop: 2240000, fitz: [0.2, 2.8, 25.0, 51.0, 19.5, 1.5], notes: 'Archipelagic province bordering Singapore with elevated Type III alongside dominant Type IV.' },
  { name: 'Bengkulu', type: 'Province', region: 'Sumatra', pop: 2130000, fitz: [0.1, 1.5, 17.4, 53.5, 25.5, 2.0], notes: 'Southwestern Indian Ocean coastal province dominated by Types IV and V.' },
  { name: 'Bangka Belitung Islands', type: 'Province', region: 'Sumatra', pop: 1560000, fitz: [0.2, 2.8, 25.0, 51.0, 19.5, 1.5], notes: 'Tin-island archipelago with significant Chinese-Indonesian and Malay communities; Types IV and III lead.' },

  // KALIMANTAN
  { name: 'West Kalimantan', type: 'Province', region: 'Kalimantan', pop: 5720000, fitz: [0.2, 3.0, 26.8, 51.0, 18.0, 1.0], notes: 'Equatorial Borneo province with Dayak, Malay, and Chinese-Indonesian communities; Types IV and III predominate.' },
  { name: 'South Kalimantan', type: 'Province', region: 'Kalimantan', pop: 4320000, fitz: [0.1, 1.5, 17.4, 53.5, 25.5, 2.0], notes: 'Banjar river-delta province in southeastern Borneo dominated by Types IV and V.' },
  { name: 'East Kalimantan', type: 'Province', region: 'Kalimantan', pop: 4120000, fitz: [0.1, 1.8, 19.1, 53.5, 24.0, 1.5], notes: 'Resource-rich Borneo province hosting the new capital Nusantara; predominantly Type IV.' },
  { name: 'Central Kalimantan', type: 'Province', region: 'Kalimantan', pop: 2840000, fitz: [0.1, 1.8, 19.6, 53.5, 23.5, 1.5], notes: 'Forested Dayak heartland province with dominant Type IV and balanced Type III/V.' },
  { name: 'North Kalimantan', type: 'Province', region: 'Kalimantan', pop: 760000, fitz: [0.1, 1.8, 19.6, 53.5, 23.5, 1.5], notes: 'Northernmost Borneo province bordering Sabah; predominantly Type IV.' },

  // SULAWESI
  { name: 'South Sulawesi', type: 'Province', region: 'Sulawesi', pop: 9520000, fitz: [0.1, 1.4, 16.5, 53.0, 27.0, 2.0], notes: 'Bugis-Makassar maritime hub anchored by Makassar; strong Type IV and Type V distribution.' },
  { name: 'Central Sulawesi', type: 'Province', region: 'Sulawesi', pop: 3180000, fitz: [0.1, 1.4, 16.5, 53.0, 27.0, 2.0], notes: 'Mountainous central Sulawesi province with predominantly Type IV and V phototypes.' },
  { name: 'Southeast Sulawesi', type: 'Province', region: 'Sulawesi', pop: 2810000, fitz: [0.1, 1.3, 15.6, 52.5, 28.0, 2.5], notes: 'Peninsular and island province dominated by Types IV and V.' },
  { name: 'North Sulawesi', type: 'Province', region: 'Sulawesi', pop: 2730000, fitz: [0.2, 3.3, 27.5, 50.5, 17.5, 1.0], notes: 'Minahasa peninsula province with one of Indonesia’s highest Type III shares alongside Type IV.' },
  { name: 'West Sulawesi', type: 'Province', region: 'Sulawesi', pop: 1510000, fitz: [0.1, 1.4, 16.5, 53.0, 27.0, 2.0], notes: 'Coastal Mandar province along the Makassar Strait; Types IV and V predominate.' },
  { name: 'Gorontalo', type: 'Province', region: 'Sulawesi', pop: 1240000, fitz: [0.1, 1.6, 18.3, 53.5, 24.5, 2.0], notes: 'Northern Sulawesi peninsula province with predominant Type IV and moderate Type V.' },

  // BALI & NUSA TENGGARA
  { name: 'East Nusa Tenggara', type: 'Province', region: 'Bali & Nusa Tenggara', pop: 5720000, fitz: [0.1, 0.6, 7.3, 35.0, 44.0, 13.0], notes: 'Eastern Wallacea islands (Timor, Flores, Sumba) showing transitional Austronesian-Melanesian Type V and IV dominance.' },
  { name: 'West Nusa Tenggara', type: 'Province', region: 'Bali & Nusa Tenggara', pop: 5690000, fitz: [0.1, 1.2, 14.7, 51.0, 30.0, 3.0], notes: 'Lombok and Sumbawa islands dominated by Types IV and V under high tropical solar exposure.' },
  { name: 'Bali', type: 'Province', region: 'Bali & Nusa Tenggara', pop: 4480000, fitz: [0.1, 1.9, 19.0, 54.0, 23.5, 1.5], notes: 'Tropical island province with predominant Type IV and balanced Type V and III shares.' },

  // MALUKU & PAPUA
  { name: 'Maluku', type: 'Province', region: 'Maluku & Papua', pop: 1960000, fitz: [0.1, 0.6, 7.3, 35.0, 44.0, 13.0], notes: 'Historic Spice Islands with strong Type V and Type IV prevalence alongside elevated Type VI.' },
  { name: 'Central Papua', type: 'Province', region: 'Maluku & Papua', pop: 1490000, fitz: [0.0, 0.2, 2.3, 14.5, 45.0, 38.0], notes: 'Highland and coastal Papuan province with predominantly Type V and Type VI phototypes.' },
  { name: 'Highland Papua', type: 'Province', region: 'Maluku & Papua', pop: 1480000, fitz: [0.0, 0.2, 2.3, 14.5, 45.0, 38.0], notes: 'Central Cordillera highland province with Indonesia’s highest combined Type V and Type VI share.' },
  { name: 'North Maluku', type: 'Province', region: 'Maluku & Papua', pop: 1370000, fitz: [0.1, 0.7, 8.2, 37.0, 42.5, 11.5], notes: 'Northern Moluccan archipelago bridging Sulawesi and Papuan phototype profiles; Type V and IV lead.' },
  { name: 'Papua', type: 'Province', region: 'Maluku & Papua', pop: 1110000, fitz: [0.1, 0.4, 4.5, 22.0, 45.0, 28.0], notes: 'Northern coastal Papuan province anchored by Jayapura; predominantly Types V and VI with urban Type IV.' },
  { name: 'Southwest Papua', type: 'Province', region: 'Maluku & Papua', pop: 635000, fitz: [0.1, 0.4, 4.5, 22.0, 45.0, 28.0], notes: 'Bird’s Head Peninsula province centered on Sorong; strong Type V and VI majority.' },
  { name: 'West Papua', type: 'Province', region: 'Maluku & Papua', pop: 585000, fitz: [0.1, 0.4, 4.5, 22.0, 45.0, 28.0], notes: 'Coastal and peninsula Papuan province dominated by Types V and VI.' },
  { name: 'South Papua', type: 'Province', region: 'Maluku & Papua', pop: 550000, fitz: [0.1, 0.4, 4.5, 22.0, 45.0, 28.0], notes: 'Lowland southern Papuan province centered on Merauke; predominantly Types V and VI.' },
];

const THAILAND_DATA: DivisionRecord[] = [
  // CENTRAL
  { name: 'Bangkok', type: 'Special Admin. Area', region: 'Central', pop: 10850000, fitz: [0.3, 4.7, 36.0, 47.5, 11.0, 0.5], notes: 'Cosmopolitan capital metropolis with strong Thai-Chinese and nationwide demographics; Types IV and III dominate.' },
  { name: 'Samut Prakan', type: 'Province', region: 'Central', pop: 1410000, fitz: [0.2, 3.8, 33.0, 49.0, 13.5, 0.5], notes: 'Industrial Bangkok metropolitan province with predominant Type IV and elevated Type III.' },
  { name: 'Nonthaburi', type: 'Province', region: 'Central', pop: 1340000, fitz: [0.2, 3.8, 33.0, 49.0, 13.5, 0.5], notes: 'Dense urban province northwest of Bangkok; balanced Type IV and Type III profile.' },
  { name: 'Pathum Thani', type: 'Province', region: 'Central', pop: 1240000, fitz: [0.2, 3.8, 33.0, 49.0, 13.5, 0.5], notes: 'Northern Bangkok suburban and university belt dominated by Types IV and III.' },
  { name: 'Nakhon Pathom', type: 'Province', region: 'Central', pop: 950000, fitz: [0.2, 3.8, 33.0, 49.0, 13.5, 0.5], notes: 'Western metropolitan Chao Phraya basin province with strong Type IV and III representation.' },
  { name: 'Phra Nakhon Si Ayutthaya', type: 'Province', region: 'Central', pop: 845000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Historic central plains province dominated by Type IV with moderate Type III and V.' },
  { name: 'Suphan Buri', type: 'Province', region: 'Central', pop: 840000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Agricultural central plains province with classic Type IV majority.' },
  { name: 'Lopburi', type: 'Province', region: 'Central', pop: 745000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Central plains province bridging Bangkok and lower northern Thailand; Type IV leads.' },
  { name: 'Saraburi', type: 'Province', region: 'Central', pop: 660000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Gateway province between central plains and Isan plateau; predominantly Type IV.' },
  { name: 'Samut Sakhon', type: 'Province', region: 'Central', pop: 620000, fitz: [0.2, 3.8, 33.0, 49.0, 13.5, 0.5], notes: 'Coastal seafood and industrial hub southwest of Bangkok; Types IV and III lead.' },
  { name: 'Chai Nat', type: 'Province', region: 'Central', pop: 325000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Chao Phraya river plains province dominated by Type IV.' },
  { name: 'Ang Thong', type: 'Province', region: 'Central', pop: 278000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Lowland rice-growing central province with predominant Type IV.' },
  { name: 'Nakhon Nayok', type: 'Province', region: 'Central', pop: 268000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Foothill province northeast of Bangkok; predominantly Type IV.' },
  { name: 'Sing Buri', type: 'Province', region: 'Central', pop: 204000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Compact central riverine province with Type IV majority.' },
  { name: 'Samut Songkhram', type: 'Province', region: 'Central', pop: 192000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Estuarine coastal province on the Mae Klong river; Types IV and III predominate.' },

  // NORTH
  { name: 'Chiang Mai', type: 'Province', region: 'North', pop: 1840000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Northern Lanna highland hub with Thailand’s highest combined Type II and Type III phototype shares.' },
  { name: 'Chiang Rai', type: 'Province', region: 'North', pop: 1330000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Northernmost mountain province with strong Type III and Type IV prevalence.' },
  { name: 'Nakhon Sawan', type: 'Province', region: 'North', pop: 1045000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Lower northern river-confluence province balancing Type IV and Type III.' },
  { name: 'Phetchabun', type: 'Province', region: 'North', pop: 990000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Valley and mountain province in lower northern Thailand; Type IV dominant.' },
  { name: 'Phitsanulok', type: 'Province', region: 'North', pop: 865000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Lower northern regional hub with predominantly Type IV and Type III populations.' },
  { name: 'Lampang', type: 'Province', region: 'North', pop: 730000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Upper northern Lanna valley province with elevated Type III and Type II.' },
  { name: 'Kamphaeng Phet', type: 'Province', region: 'North', pop: 720000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Lower northern plains province dominated by Type IV and Type III.' },
  { name: 'Sukhothai', type: 'Province', region: 'North', pop: 590000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Historic Yom River valley province with predominantly Type IV and III.' },
  { name: 'Phichit', type: 'Province', region: 'North', pop: 535000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Lower northern agricultural province with Type IV majority.' },
  { name: 'Nan', type: 'Province', region: 'North', pop: 482000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Mountainous upper northern border province with high Type III and IV share.' },
  { name: 'Phayao', type: 'Province', region: 'North', pop: 470000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Northern lake-basin province with elevated Type III and Type II phototypes.' },
  { name: 'Uttaradit', type: 'Province', region: 'North', pop: 452000, fitz: [0.2, 3.8, 33.5, 48.5, 13.4, 0.6], notes: 'Transitional northern valley province between Lanna and lower plains.' },
  { name: 'Phrae', type: 'Province', region: 'North', pop: 440000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Upper northern forested valley province dominated by Types IV and III.' },
  { name: 'Lamphun', type: 'Province', region: 'North', pop: 408000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Compact Lanna province south of Chiang Mai with strong Type III prevalence.' },
  { name: 'Uthai Thani', type: 'Province', region: 'North', pop: 328000, fitz: [0.2, 3.3, 30.5, 50.0, 15.3, 0.7], notes: 'Lower northern foothill province dominated by Type IV.' },
  { name: 'Mae Hong Son', type: 'Province', region: 'North', pop: 292000, fitz: [0.3, 5.2, 39.5, 45.0, 9.6, 0.4], notes: 'Remote highland northwestern province with elevated Type III and Type IV.' },

  // NORTHEAST (ISAN)
  { name: 'Nakhon Ratchasima', type: 'Province', region: 'Northeast', pop: 2680000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Thailand’s second most populous province on the Khorat Plateau; predominantly Type IV with strong Type III and V.' },
  { name: 'Ubon Ratchathani', type: 'Province', region: 'Northeast', pop: 1910000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Eastern Isan province along the Mekong; Type IV majority with substantial Type V and III.' },
  { name: 'Khon Kaen', type: 'Province', region: 'Northeast', pop: 1820000, fitz: [0.1, 2.2, 24.7, 52.5, 19.5, 1.0], notes: 'Major Isan commercial and university center dominated by Type IV.' },
  { name: 'Buri Ram', type: 'Province', region: 'Northeast', pop: 1600000, fitz: [0.1, 1.7, 21.2, 53.5, 22.5, 1.0], notes: 'Southern Isan plateau province with strong Type IV and Type V representation.' },
  { name: 'Udon Thani', type: 'Province', region: 'Northeast', pop: 1590000, fitz: [0.1, 2.2, 24.7, 52.5, 19.5, 1.0], notes: 'Upper Isan urban hub with Type IV majority and balanced Type III and V.' },
  { name: 'Si Sa Ket', type: 'Province', region: 'Northeast', pop: 1475000, fitz: [0.1, 1.7, 21.2, 53.5, 22.5, 1.0], notes: 'Southern Isan agricultural province dominated by Types IV and V.' },
  { name: 'Surin', type: 'Province', region: 'Northeast', pop: 1395000, fitz: [0.1, 1.7, 21.2, 53.5, 22.5, 1.0], notes: 'Southern Khorat Plateau province with Type IV and V majority.' },
  { name: 'Roi Et', type: 'Province', region: 'Northeast', pop: 1310000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Central Isan agricultural heartland dominated by Type IV.' },
  { name: 'Chaiyaphum', type: 'Province', region: 'Northeast', pop: 1135000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Western Isan plateau province with predominant Type IV.' },
  { name: 'Sakon Nakhon', type: 'Province', region: 'Northeast', pop: 1165000, fitz: [0.1, 2.1, 23.8, 53.0, 20.0, 1.0], notes: 'Upper Isan lake-basin province dominated by Type IV.' },
  { name: 'Kalasin', type: 'Province', region: 'Northeast', pop: 985000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Central Isan province with classic Khorat Plateau Type IV and V profile.' },
  { name: 'Maha Sarakham', type: 'Province', region: 'Northeast', pop: 960000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Central Isan university province dominated by Type IV.' },
  { name: 'Nakhon Phanom', type: 'Province', region: 'Northeast', pop: 725000, fitz: [0.1, 2.1, 23.8, 53.0, 20.0, 1.0], notes: 'Mekong river border province in upper Isan; predominantly Type IV.' },
  { name: 'Loei', type: 'Province', region: 'Northeast', pop: 648000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Cooler mountainous northwestern Isan province with elevated Type III.' },
  { name: 'Yasothon', type: 'Province', region: 'Northeast', pop: 540000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Chi River basin province in Isan dominated by Type IV.' },
  { name: 'Nong Khai', type: 'Province', region: 'Northeast', pop: 525000, fitz: [0.1, 2.2, 24.7, 52.5, 19.5, 1.0], notes: 'Mekong river gateway opposite Vientiane; predominantly Type IV and III.' },
  { name: 'Nong Bua Lamphu', type: 'Province', region: 'Northeast', pop: 515000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Upper Isan agricultural province dominated by Type IV.' },
  { name: 'Bueng Kan', type: 'Province', region: 'Northeast', pop: 428000, fitz: [0.1, 2.1, 23.8, 53.0, 20.0, 1.0], notes: 'Thailand’s newest province along the upper Mekong; predominantly Type IV.' },
  { name: 'Amnat Charoen', type: 'Province', region: 'Northeast', pop: 382000, fitz: [0.1, 1.9, 23.0, 53.0, 21.0, 1.0], notes: 'Eastern Isan province with predominant Type IV and moderate Type V.' },
  { name: 'Mukdahan', type: 'Province', region: 'Northeast', pop: 356000, fitz: [0.1, 2.0, 23.4, 53.0, 20.5, 1.0], notes: 'Mekong trade-corridor province dominated by Type IV.' },

  // EAST
  { name: 'Chonburi', type: 'Province', region: 'East', pop: 1680000, fitz: [0.2, 3.5, 31.3, 49.5, 14.8, 0.7], notes: 'Eastern Seaboard industrial and coastal hub (Pattaya, Laem Chabang); strong Type IV and III.' },
  { name: 'Rayong', type: 'Province', region: 'East', pop: 795000, fitz: [0.2, 3.3, 29.5, 50.5, 15.8, 0.7], notes: 'Coastal petrochemical and fruit-growing province dominated by Type IV.' },
  { name: 'Chachoengsao', type: 'Province', region: 'East', pop: 745000, fitz: [0.2, 3.3, 29.5, 50.5, 15.8, 0.7], notes: 'Eastern metropolitan fringe province with Type IV majority.' },
  { name: 'Sa Kaeo', type: 'Province', region: 'East', pop: 575000, fitz: [0.1, 2.2, 24.7, 52.5, 19.5, 1.0], notes: 'Eastern border province with predominantly Type IV and V profile.' },
  { name: 'Chanthaburi', type: 'Province', region: 'East', pop: 545000, fitz: [0.2, 3.3, 29.5, 50.5, 15.8, 0.7], notes: 'Coastal orchard and gemstone province dominated by Types IV and III.' },
  { name: 'Prachinburi', type: 'Province', region: 'East', pop: 510000, fitz: [0.2, 3.3, 29.5, 50.5, 15.8, 0.7], notes: 'Industrial and forest-border eastern province dominated by Type IV.' },
  { name: 'Trat', type: 'Province', region: 'East', pop: 232000, fitz: [0.2, 2.8, 27.0, 51.0, 18.0, 1.0], notes: 'Easternmost coastal and island province with Type IV majority.' },

  // WEST
  { name: 'Kanchanaburi', type: 'Province', region: 'West', pop: 910000, fitz: [0.2, 2.3, 25.5, 52.0, 19.0, 1.0], notes: 'Western river-valley and border province dominated by Type IV.' },
  { name: 'Ratchaburi', type: 'Province', region: 'West', pop: 880000, fitz: [0.2, 2.8, 28.0, 51.0, 17.2, 0.8], notes: 'Western agricultural and pottery hub with strong Type IV and III shares.' },
  { name: 'Tak', type: 'Province', region: 'West', pop: 695000, fitz: [0.2, 2.5, 26.8, 51.5, 18.0, 1.0], notes: 'Mountainous western border province dominated by Type IV and Type III.' },
  { name: 'Prachuap Khiri Khan', type: 'Province', region: 'West', pop: 565000, fitz: [0.2, 2.3, 25.5, 52.0, 19.0, 1.0], notes: 'Narrow coastal province (Hua Hin) transitioning toward southern Thailand’s Type IV–V profile.' },
  { name: 'Phetchaburi', type: 'Province', region: 'West', pop: 492000, fitz: [0.2, 2.5, 26.8, 51.5, 18.0, 1.0], notes: 'Coastal and highland western province dominated by Type IV.' },

  // SOUTH
  { name: 'Nakhon Si Thammarat', type: 'Province', region: 'South', pop: 1575000, fitz: [0.1, 1.4, 17.5, 50.0, 29.0, 2.0], notes: 'Most populous southern Gulf province; predominantly Type IV and Type V.' },
  { name: 'Songkhla', type: 'Province', region: 'South', pop: 1465000, fitz: [0.1, 1.8, 20.1, 49.5, 26.5, 2.0], notes: 'Southern commercial hub (Hat Yai) with Thai, Malay, and Chinese communities; Types IV and V lead.' },
  { name: 'Surat Thani', type: 'Province', region: 'South', pop: 1105000, fitz: [0.1, 1.5, 18.4, 50.0, 28.0, 2.0], notes: 'Upper southern coastal and island province dominated by Types IV and V.' },
  { name: 'Narathiwat', type: 'Province', region: 'South', pop: 830000, fitz: [0.1, 1.3, 16.6, 50.0, 30.0, 2.0], notes: 'Deep southern Malay-Thai border province with strong Type IV and Type V shares.' },
  { name: 'Pattani', type: 'Province', region: 'South', pop: 745000, fitz: [0.1, 1.3, 16.6, 50.0, 30.0, 2.0], notes: 'Southern Gulf coastal province characterized by Type IV and Type V majority.' },
  { name: 'Trang', type: 'Province', region: 'South', pop: 650000, fitz: [0.1, 1.6, 18.8, 50.0, 27.5, 2.0], notes: 'Andaman coastal province with Type IV and Type V dominance.' },
  { name: 'Yala', type: 'Province', region: 'South', pop: 555000, fitz: [0.1, 1.3, 16.6, 50.0, 30.0, 2.0], notes: 'Inland southernmost province dominated by Types IV and V.' },
  { name: 'Phatthalung', type: 'Province', region: 'South', pop: 530000, fitz: [0.1, 1.4, 17.5, 50.0, 29.0, 2.0], notes: 'Songkhla Lake basin southern province with strong Type IV and V.' },
  { name: 'Chumphon', type: 'Province', region: 'South', pop: 518000, fitz: [0.1, 1.6, 19.3, 50.5, 26.5, 2.0], notes: 'Northern gateway to southern Thailand; predominantly Type IV and Type V.' },
  { name: 'Krabi', type: 'Province', region: 'South', pop: 492000, fitz: [0.1, 1.5, 18.4, 50.0, 28.0, 2.0], notes: 'Andaman karst coastal province dominated by Types IV and V.' },
  { name: 'Phuket', type: 'Province', region: 'South', pop: 445000, fitz: [0.2, 2.8, 24.0, 49.0, 22.5, 1.5], notes: 'Cosmopolitan Andaman island with Peranakan and international communities; elevated Type III alongside IV and V.' },
  { name: 'Satun', type: 'Province', region: 'South', pop: 332000, fitz: [0.1, 1.4, 17.5, 50.0, 29.0, 2.0], notes: 'Southwestern Andaman border province dominated by Types IV and V.' },
  { name: 'Phang Nga', type: 'Province', region: 'South', pop: 274000, fitz: [0.1, 1.5, 18.4, 50.0, 28.0, 2.0], notes: 'Andaman coastal province north of Phuket; predominantly Type IV and V.' },
  { name: 'Ranong', type: 'Province', region: 'South', pop: 198000, fitz: [0.1, 1.6, 18.8, 50.0, 27.5, 2.0], notes: 'High-rainfall Andaman coastal province dominated by Types IV and V.' },
];

const SRI_LANKA_DATA: DivisionRecord[] = [
  { name: 'Western', type: 'Province', region: 'West', pop: 6250000, fitz: [0.1, 0.7, 9.2, 38.5, 43.5, 8.0], notes: 'Most populous province anchored by Colombo; predominantly Type V and Type IV with slightly elevated urban Type III.' },
  { name: 'Central', type: 'Province', region: 'Central', pop: 2840000, fitz: [0.1, 0.8, 9.6, 39.5, 42.5, 7.5], notes: 'Cooler hill-country province centered on Kandy and Nuwara Eliya; strong Type V and Type IV balance.' },
  { name: 'Southern', type: 'Province', region: 'South', pop: 2690000, fitz: [0.1, 0.6, 8.3, 36.5, 45.5, 9.0], notes: 'Tropical southern coastal province (Galle, Matara) with high UV irradiance; Type V and Type IV dominate.' },
  { name: 'North Western', type: 'Province', region: 'West', pop: 2610000, fitz: [0.1, 0.6, 8.3, 37.0, 45.0, 9.0], notes: 'Intermediate-zone agricultural and coastal province (Kurunegala, Puttalam); predominantly Types V and IV.' },
  { name: 'Sabaragamuwa', type: 'Province', region: 'Central', pop: 2110000, fitz: [0.1, 0.7, 8.7, 38.0, 44.0, 8.5], notes: 'Wet-zone foothill province (Ratnapura, Kegalle) dominated by Type V and Type IV.' },
  { name: 'Eastern', type: 'Province', region: 'East', pop: 1790000, fitz: [0.1, 0.5, 7.4, 34.5, 47.0, 10.5], notes: 'Dry-zone eastern coastal province (Trincomalee, Batticaloa, Ampara); predominantly Type V with elevated Type VI.' },
  { name: 'Uva', type: 'Province', region: 'Central', pop: 1410000, fitz: [0.1, 0.6, 8.3, 37.5, 44.5, 9.0], notes: 'Southeastern highland and dry-lowland province (Badulla, Monaragala); Types V and IV predominate.' },
  { name: 'North Central', type: 'Province', region: 'North', pop: 1400000, fitz: [0.1, 0.5, 7.4, 35.0, 46.5, 10.5], notes: 'Dry-zone ancient kingdom plains (Anuradhapura, Polonnaruwa) with intense sunshine; Type V and IV dominate.' },
  { name: 'Northern', type: 'Province', region: 'North', pop: 1170000, fitz: [0.1, 0.5, 6.4, 32.0, 49.0, 12.0], notes: 'Jaffna peninsula and Vanni dry-zone plains; predominantly Type V alongside substantial Type IV and Type VI.' },
];

const COUNTRY_DEFINITIONS: CountryDefinition[] = [
  {
    key: 'india',
    name: 'India',
    flag: '🇮🇳',
    unitLabel: 'State / UT',
    unitPlural: 'states & union territories',
    badgeText: 'Projected All-India Total • 28 States & 8 Union Territories',
    searchPlaceholder: 'Search state or UT (e.g., Assam, Kerala, Delhi)...',
    regions: ['North', 'West', 'Central', 'East', 'South', 'Northeast', 'Islands'],
    raw: INDIA_DATA,
  },
  {
    key: 'pakistan',
    name: 'Pakistan',
    flag: '🇵🇰',
    unitLabel: 'Province / Territory',
    unitPlural: 'provinces & territories',
    badgeText: 'Projected Pakistan Total • 4 Provinces & 3 Territories',
    searchPlaceholder: 'Search province or territory (e.g., Punjab, Sindh, KP)...',
    regions: ['North', 'Central', 'South', 'West'],
    raw: PAKISTAN_DATA,
  },
  {
    key: 'afghanistan',
    name: 'Afghanistan',
    flag: '🇦🇫',
    unitLabel: 'Province',
    unitPlural: 'provinces',
    badgeText: 'Projected Afghanistan Total • All 34 Provinces',
    searchPlaceholder: 'Search province (e.g., Kabul, Herat, Badakhshan)...',
    regions: ['Central', 'North', 'Northeast', 'East', 'South', 'West'],
    raw: AFGHANISTAN_DATA,
  },
  {
    key: 'bangladesh',
    name: 'Bangladesh',
    flag: '🇧🇩',
    unitLabel: 'Division',
    unitPlural: 'administrative divisions',
    badgeText: 'Projected Bangladesh Total • All 8 Divisions',
    searchPlaceholder: 'Search division (e.g., Dhaka, Sylhet, Chattogram)...',
    regions: ['Central', 'North', 'Northeast', 'West', 'Southwest', 'South', 'Southeast'],
    raw: BANGLADESH_DATA,
  },
  {
    key: 'china',
    name: 'China',
    flag: '🇨🇳',
    unitLabel: 'Province / Region',
    unitPlural: 'provincial-level divisions',
    badgeText: 'Projected China Total • 33 Provincial-Level Divisions',
    searchPlaceholder: 'Search province or city (e.g., Guangdong, Xinjiang, Beijing)...',
    regions: ['North', 'Northeast', 'East', 'Central', 'South', 'Southwest', 'Northwest'],
    raw: CHINA_DATA,
  },
  {
    key: 'indonesia',
    name: 'Indonesia',
    flag: '🇮🇩',
    unitLabel: 'Province',
    unitPlural: 'provinces',
    badgeText: 'Projected Indonesia Total • All 38 Provinces',
    searchPlaceholder: 'Search province (e.g., West Java, Bali, Papua)...',
    regions: ['Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua'],
    raw: INDONESIA_DATA,
  },
  {
    key: 'thailand',
    name: 'Thailand',
    flag: '🇹🇭',
    unitLabel: 'Province',
    unitPlural: 'provinces & Bangkok',
    badgeText: 'Projected Thailand Total • Bangkok & 76 Provinces',
    searchPlaceholder: 'Search province (e.g., Bangkok, Chiang Mai, Phuket)...',
    regions: ['Central', 'North', 'Northeast', 'East', 'West', 'South'],
    raw: THAILAND_DATA,
  },
  {
    key: 'srilanka',
    name: 'Sri Lanka',
    flag: '🇱🇰',
    unitLabel: 'Province',
    unitPlural: 'provinces',
    badgeText: 'Projected Sri Lanka Total • All 9 Provinces',
    searchPlaceholder: 'Search province (e.g., Western, Central, Northern)...',
    regions: ['West', 'Central', 'South', 'North', 'East'],
    raw: SRI_LANKA_DATA,
  },
];

let uidCounter = 0;
export const ALL_ENTITIES: EnrichedDivision[] = [];

const builtCountries = {} as Record<CountryKey, EnrichedCountry>;

for (const def of COUNTRY_DEFINITIONS) {
  const data: EnrichedDivision[] = def.raw.map((st) => {
    const abs = st.fitz.map((pct) => Math.round((st.pop * pct) / 100)) as FitzpatrickTuple;
    const sumAbs = abs.reduce((a, b) => a + b, 0);
    const diff = st.pop - sumAbs;
    let domIdx: FitzpatrickIndex = 0;
    for (let i = 1; i < 6; i++) {
      if (st.fitz[i] > st.fitz[domIdx]) {
        domIdx = i as FitzpatrickIndex;
      }
    }
    abs[domIdx] += diff;

    const enriched: EnrichedDivision = {
      ...st,
      id: uidCounter++,
      countryKey: def.key,
      countryName: def.name,
      countryFlag: def.flag,
      abs,
      domIdx,
    };
    ALL_ENTITIES.push(enriched);
    return enriched;
  });

  const totalPop = data.reduce((sum, d) => sum + d.pop, 0);
  const nationalAbs = ([0, 1, 2, 3, 4, 5] as const).map((i) =>
    data.reduce((sum, d) => sum + d.abs[i], 0)
  ) as FitzpatrickTuple;
  const nationalPct = nationalAbs.map((v) =>
    Number(((v / totalPop) * 100).toFixed(2))
  ) as FitzpatrickTuple;

  builtCountries[def.key] = {
    key: def.key,
    name: def.name,
    flag: def.flag,
    unitLabel: def.unitLabel,
    unitPlural: def.unitPlural,
    badgeText: def.badgeText,
    searchPlaceholder: def.searchPlaceholder,
    regions: def.regions,
    data,
    totalPop,
    nationalAbs,
    nationalPct,
  };
}

export const COUNTRIES: Record<CountryKey, EnrichedCountry> = builtCountries;
export const COUNTRY_LIST: EnrichedCountry[] = COUNTRY_DEFINITIONS.map((d) => builtCountries[d.key]);
