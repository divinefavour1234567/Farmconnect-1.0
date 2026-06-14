/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserType = "Farmer" | "Buyer" | "Transporter" | "Admin";

export type CropType = "Maize" | "Cassava" | "Tomatoes" | "Rice" | "Yam" | "Pepper" | "Beans";

export type ListingStatus = "Available" | "Pending" | "Sold";

export type OfferStatus = "Pending" | "Accepted" | "Declined";

export interface Offer {
  id: string;
  buyerName: string;
  price: number; // Offered unit price per unit (kg or tons)
  quantityNeeded: number;
  contactPhone: string;
  date: string;
  status: OfferStatus;
}

export interface ProduceListing {
  id: string;
  farmerName: string;
  farmerPhone: string;
  crop: CropType;
  quantity: number;
  unit: "kg" | "Tons";
  state: string;
  lga: string;
  nearestHub?: string; // Nearest logistics pickup hub
  harvestDate: string;
  askingPrice: number; // Price per unit
  status: ListingStatus;
  suggestedPriceMin?: number;
  suggestedPriceMax?: number;
  aiExplanation?: string;
  offers: Offer[];
  matchedTransporterId?: string;
}

export interface Transporter {
  id: string;
  name: string;
  phone: string;
  vehicleType: "Open Truck" | "Refrigerated Truck" | "Box Truck" | "Motorcycle with Rack";
  capacity: string;
  distanceKm: number;
  costEstimate: number;
  rating: number;
}

export interface LogisticsCompany {
  name: string;
  hubs: string[];
  type: string;
}

// Available languages in FarmConnect
export type Language = string;

export interface TranslationSet {
  welcome: string;
  tagline: string;
  farmerDashboard: string;
  buyerDashboard: string;
  transporterDashboard: string;
  cropType: string;
  quantity: string;
  location: string;
  harvestDate: string;
  askingPrice: string;
  aiPriceSuggest: string;
  activeListings: string;
  available: string;
  sold: string;
  pending: string;
  browseListings: string;
  makeOffer: string;
  aiDemandInsight: string;
  findTransport: string;
  priceTrends: string;
  nairaSymbol: string;
}

export interface Message {
  id: string;
  listingId: string;
  senderName: string;
  senderRole: UserType;
  content: string;
  timestamp: string;
}

export interface Review {
  id: string;
  listingId: string;
  buyerName: string;
  targetId: string; // e.g., representing "farmer" or transporter id
  targetType: "Farmer" | "Transporter";
  rating: number;
  comment: string;
  date: string;
}

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserType;
  password?: string; // Client-side simulated hashed passcode
  vehicleType?: "Open Truck" | "Refrigerated Truck" | "Box Truck" | "Motorcycle with Rack";
  capacity?: string;
  verificationStatus: "Unverified" | "Pending" | "Verified";
  idType?: "NIN" | "Voter's Card" | "Driver's License" | "Cooperative Membership ID";
  idNumber?: string;
  businessVerification?: string; // CAC Registration Number OR Market Association ID
  businessEmail?: string;
  companyEmail?: string;
  verificationReason?: string;
  adminRoleRequested?: boolean;
  adminId?: string;
  adminOrganization?: string;
}

export const ALL_AFRICAN_COUNTRIES = [
  "Nigeria", "South Africa", "Kenya", "Ghana", "Algeria", "Angola", "Benin", "Itswana", "Burkina Faso", 
  "Burundi", "Cabo Verde", "Cameroon", "Central African Republic", "Chad", "Comoros", "Congo", "DR Congo", "Djibouti", 
  "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia", "Gabon", "Gambia", "Guinea", "Guinea-Bissau", 
  "Lesotho", "Liberia", "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", 
  "Mozambique", "Namibia", "Niger", "Rwanda", "Sao Tome and Principe", "Senegal", "Seychelles", "Sierra Leone", 
  "Somalia", "South Sudan", "Sudan", "Tanzania", "Togo", "Tunisia", "Uganda", "Zambia", "Zimbabwe"
];

export const NIGERIAN_STATES_AND_LGAS: Record<string, string[]> = {
  "Abia": ["Aba South", "Umuahia North", "Ohafia"],
  "Adamawa": ["Yola North", "Mubi South", "Numan"],
  "Akwa Ibom": ["Uyo", "Eket", "Ikot Ekpene"],
  "Anambra": ["Awka South", "Onitsha North", "Nnewi North"],
  "Bauchi": ["Bauchi", "Katagum", "Misau"],
  "Bayelsa": ["Yenagoa", "Ogbia", "Sagbama"],
  "Benue": ["Gboko", "Makurdi", "Otukpo", "Katsina-Ala", "Vandeikya"],
  "Borno": ["Maiduguri", "Biye", "Bama"],
  "Cross River": ["Calabar Municipal", "Ogoja", "Obudu"],
  "Delta": ["Warri South", "Asaba/Oshimili South", "Uvwie"],
  "Ebonyi": ["Abakaliki", "Afikpo North", "Onicha"],
  "Edo": ["Oredo (Benin City)", "Esan West", "Etsako West"],
  "Ekiti": ["Ado Ekiti", "Ikere", "Oye"],
  "Enugu": ["Enugu East", "Enugu North", "Nsukka"],
  "Gombe": ["Gombe", "Kaltungo", "Dukku"],
  "Imo": ["Owerri Municipal", "Orlu", "Okigwe"],
  "Jigawa": ["Dutse", "Hadejia", "Kazaure"],
  "Kaduna": ["Zaria", "Birnin Gwari", "Sabo", "Kachia", "Giwa"],
  "Kano": ["Bebeji", "Tofa", "Kura", "Bichi", "Dala", "Nassarawa"],
  "Katsina": ["Katsina", "Daura", "Funtua"],
  "Kebbi": ["Birnin Kebbi", "Argungu", "Yauri"],
  "Kogi": ["Lokoja", "Okene", "Idah"],
  "Kwara": ["Ilorin West", "Offa", "Edu"],
  "Lagos": ["Ikeja", "Lagos Island", "Surulere", "Ikorodu", "Epe", "Badagry", "Alimosho", "Ojo"],
  "Nasarawa": ["Lafia", "Karu", "Nasarawa"],
  "Niger": ["Minna", "Bida", "Suleja"],
  "Ogun": ["Abeokuta South", "Ijebu Ode", "Ota/Ado-Odo"],
  "Ondo": ["Akure South", "Ondo West", "Okitipupa"],
  "Osun": ["Osogbo", "Ile-Ife/Ife Central", "Ilesa East"],
  "Oyo": ["Iseyin", "Saki", "Ibadan North", "Ogbomoso", "Afijio"],
  "Plateau": ["Barkin Ladi", "Bassa", "Jos South", "Mangu", "Pankshin"],
  "Rivers": ["Obio-Akpor", "Port Harcourt", "Eleme", "Etche", "Ahoada East"],
  "Sokoto": ["Sokoto North", "Wamako", "Gwadabawa"],
  "Taraba": ["Jalingo", "Wukari", "Bali"],
  "Yobe": ["Damaturu", "Potiskum", "Gashua"],
  "Zamfara": ["Gusau", "Kaura Namoda", "Talata Mafara"],
  "FCT": ["Abuja Municipal", "Bwari", "Gwagwalada"]
};

export const SOUTH_AFRICAN_PROVINCES: Record<string, string[]> = {
  "Gauteng": ["Johannesburg", "Pretoria", "Midrand", "Soweto"],
  "Western Cape": ["Cape Town", "Stellenbosch", "George", "Knysna"],
  "Eastern Cape": ["Gqeberha (Port Elizabeth)", "East London", "Mthatha"],
  "KwaZulu-Natal": ["Durban", "Pietermaritzburg", "Richards Bay"],
  "Free State": ["Bloemfontein", "Welkom", "Sasolburg"],
  "Limpopo": ["Polokwane", "Thohoyandou", "Tzaneen"],
  "Mpumalanga": ["Mbombela (Nelspruit)", "eMalahleni (Witbank)", "Secunda"],
  "North West": ["Mahikeng", "Rustenburg", "Klerksdorp"],
  "Northern Cape": ["Kimberley", "Upington", "Kuruman"]
};

export const KENYAN_COUNTIES: Record<string, string[]> = {
  "Mombasa": ["Mombasa Island", "Nyali", "Changamwe", "Likoni", "Kisauni", "Mvita"],
  "Kwale": ["Matuga", "Msambweni", "Lunga Lunga"],
  "Kilifi": ["Maereni", "Kilifi South", "Malindi", "Magarini"],
  "Tana River": ["Hola", "Bura", "Garsen"],
  "Lamu": ["Lamu East", "Lamu West"],
  "Taita/Taveta": ["Voi", "Wundanyi", "Taveta", "Mwatate"],
  "Garissa": ["Garissa Central", "Dadaab", "Fafi"],
  "Wajir": ["Wajir East", "Wajir West", "Wajir South"],
  "Mandera": ["Mandera East", "Mandera West", "Banissa"],
  "Marsabit": ["Saku", "Laisamis", "Moyale"],
  "Isiolo": ["Isiolo Town", "Garbatulla", "Merti"],
  "Meru": ["Meru Town", "Maua", "Nkubu", "Imenti Central", "Tigania"],
  "Tharaka-Nithi": ["Chuka", "Chogoria", "Tharaka"],
  "Embu": ["Manyatta", "Runyenjes", "Mbeere"],
  "Kitui": ["Kitui Central", "Mwingi Central", "Mutomo"],
  "Machakos": ["Machakos Town", "Athi River", "Kangundo", "Yatta"],
  "Makueni": ["Wote", "Kibwezi", "Mbooni"],
  "Nyandarua": ["Ol Kalou", "Nyahururu", "Kinangop"],
  "Nyeri": ["Nyeri Town", "Karatina", "Othaya", "Tetu"],
  "Kirinyaga": ["Kerugoya", "Kutus", "Mwea"],
  "Murang'a": ["Murang'a Town", "Kangema", "Gatanga"],
  "Kiambu": ["Thika", "Kiambu Town", "Ruiru", "Limuru", "Githunguri"],
  "Turkana": ["Lodwar", "Turkana West", "Kakuma"],
  "West Pokot": ["Kapenguria", "Sigor", "Pokot South"],
  "Samburu": ["Maralal", "Samburu East", "Samburu North"],
  "Trans Nzoia": ["Kitale", "Saboti", "Kwanza"],
  "Uasin Gishu": ["Eldoret Town", "Turbo", "Soy", "Kesses"],
  "Elgeyo/Marakwet": ["Iten", "Marakwet West", "Keiyo South"],
  "Nandi": ["Kapsabet", "Nandi Hills", "Kabiyet"],
  "Baringo": ["Kabarnet", "Eldama Ravine", "Marigat"],
  "Laikipia": ["Nanyuki", "Rumuruti", "Laikipia West"],
  "Nakuru": ["Nakuru Town", "Naivasha", "Molo", "Gilgil", "Bahati"],
  "Narok": ["Narok Town", "Kilgoris", "Narok West"],
  "Kajiado": ["Kajiado Town", "Kitengela", "Ngong"],
  "Kericho": ["Kericho Town", "Bureti", "Belgut"],
  "Bomet": ["Bomet Town", "Sotik", "Konoin"],
  "Kakamega": ["Kakamega Town", "Mumias", "Butere", "Likuyani"],
  "Vihiga": ["Mbale", "Hamisi", "Luanda"],
  "Bungoma": ["Bungoma Town", "Webuye", "Kimilili"],
  "Busia": ["Busia Town", "Nambale", "Teso North"],
  "Siaya": ["Siaya Town", "Bondo", "Ugenya"],
  "Kisumu": ["Kisumu Central", "Kisumu West", "Nyakach", "Muhoroni"],
  "Homa Bay": ["Homa Bay Town", "Mbita", "Ndhiwa"],
  "Migori": ["Migori Town", "Kuria East", "Awendo"],
  "Kisii": ["Kisii Town", "Ogembo", "Nyamache"],
  "Nyamira": ["Nyamira Town", "Keroka", "Manga"],
  "Nairobi": ["Nairobi Central", "Westlands", "Kasarani", "Kibra", "Embakasi"]
};

export const GHANAIAN_REGIONS: Record<string, string[]> = {
  "Greater Accra": ["Accra Metropolitan", "Tema", "Ga West", "Madina", "Adenta"],
  "Ashanti": ["Kumasi Metropolitan", "Obuasi", "Mampong", "Konongo", "Bekwai"],
  "Western": ["Sekondi-Takoradi", "Tarkwa", "Axim", "Nzema East"],
  "Eastern": ["Koforidua", "Nkawkaw", "Oda", "Suhum"],
  "Central": ["Cape Coast", "Winneba", "Elmina", "Kasoa"],
  "Northern": ["Tamale", "Yendi", "Savelugu", "Bimbilla"],
  "Volta": ["Ho", "Keta", "Hohoe", "Aflao"],
  "Bono": ["Sunyani", "Berekum", "Dormaa Ahenkro"],
  "Bono East": ["Techiman", "Kintampo", "Nkoranza"],
  "Ahafo": ["Goaso", "Duayaw Nkwanta", "Mim"],
  "Western North": ["Sefwi Wiawso", "Bibiani", "Enchi"],
  "Oti": ["Dambai", "Nkwanta", "Jasikan"],
  "Savannah": ["Damongo", "Bole", "Salaga"],
  "North East": ["Nalerigu", "Walewale", "Gushiegu"],
  "Upper East": ["Bolgatanga", "Navrongo", "Bawku"],
  "Upper West": ["Wa", "Lawra", "Tumu"]
};

// Major cities and structures for other top African countries
export const TANZANIAN_REGIONS: Record<string, string[]> = {
  "Dar es Salaam": ["Ilala", "Kinondoni", "Temeke", "Ubungo", "Kigamboni"],
  "Arusha": ["Arusha City", "Meru", "Karatu", "Monduli"],
  "Dodoma": ["Dodoma Municipal", "Kondoa", "Kongwa", "Mpwapwa"],
  "Mwanza": ["Nyamagana", "Ilemela", "Sengerema", "Misungwi"],
  "Kilimanjaro": ["Moshi", "Hai", "Rombo", "Same"],
  "Zanzibar": ["Urban District", "West District", "Chake Chake", "Wete"],
  "Mbeya": ["Mbeya City", "Chunya", "Mbarali", "Rungwe"]
};

export const ETHIOPIAN_REGIONS: Record<string, string[]> = {
  "Addis Ababa": ["Bole", "Yeka", "Kirkos", "Arada", "Kolfe Keranio"],
  "Amhara": ["Bahir Dar", "Gondar", "Dessie", "Debre Birhan"],
  "Oromia": ["Adama", "Jimma", "Bishoftu", "Shashemene", "Nekemte"],
  "Tigray": ["Mekelle", "Adigrat", "Shire", "Axum"]
};

export const UGANDAN_DISTRICTS: Record<string, string[]> = {
  "Kampala": ["Central Division", "Kawempe", "Makindye", "Lubaga", "Nakawa"],
  "Entebbe": ["Entebbe Town", "Katabi", "Kigungu"],
  "Gulu": ["Gulu Municipal", "Bardege", "Layibi"],
  "Jinja": ["Jinja Municipal", "Mpumudde", "Walukuba"]
};

export const EGYPTIAN_GOVERNORATES: Record<string, string[]> = {
  "Cairo": ["Zamalek", "Maadi", "Nasr City", "Heliopolis"],
  "Alexandria": ["East District", "Central District", "Montaza"],
  "Giza": ["Dokki", "Mohandessin", "Pyramids Area", "Haram"]
};

export const RWANDAN_PROVINCES: Record<string, string[]> = {
  "Kigali": ["Nyarugenge", "Gasabo", "Kicukiro"],
  "Northern Province": ["Musanze", "Gicumbi", "Rulindo"],
  "Eastern Province": ["Rwamagana", "Nyagatare", "Kayonza"]
};

export function getStatesAndProvinces(country: string): Record<string, string[]> {
  if (country === "Nigeria") return NIGERIAN_STATES_AND_LGAS;
  if (country === "South Africa") return SOUTH_AFRICAN_PROVINCES;
  if (country === "Kenya") return KENYAN_COUNTIES;
  if (country === "Ghana") return GHANAIAN_REGIONS;
  if (country === "Tanzania") return TANZANIAN_REGIONS;
  if (country === "Ethiopia") return ETHIOPIAN_REGIONS;
  if (country === "Uganda") return UGANDAN_DISTRICTS;
  if (country === "Egypt") return EGYPTIAN_GOVERNORATES;
  if (country === "Rwanda") return RWANDAN_PROVINCES;
  return {
    [`${country} Central`]: ["District A", "District B", "District C"],
    [`${country} Northern Province`]: ["District D", "District E"],
    [`${country} Southern Province`]: ["District F", "District G"]
  };
}

export function getCountryStates(country: string): string[] {
  return Object.keys(getStatesAndProvinces(country));
}

// Keep core compatible exports
export const STATE_HUBS: Record<string, string[]> = {
  "Kano": ["Kano Hub", "Kura Hub"],
  "Oyo": ["Ibadan Hub", "Iseyin Hub"],
  "Benue": ["Makurdi Hub", "Gboko Hub"],
  "Kaduna": ["Kaduna Hub", "Zaria Hub"],
  "Plateau": ["Jos Hub", "Bassa Hub"],
  "Lagos": ["Lagos Hub", "Ikorodu Hub"],
  "Rivers": ["Port Harcourt Hub", "Eleme Hub"]
};

export const STATE_LGA_DATA: Record<string, string[]> = NIGERIAN_STATES_AND_LGAS;

