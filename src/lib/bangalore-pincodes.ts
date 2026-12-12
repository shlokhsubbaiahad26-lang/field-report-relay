/** Bangalore pincodes with the main areas each one covers (India Post office names). */
export interface PincodeArea {
  pincode: string;
  /** Centre of the pincode area (OpenStreetMap postal boundaries). */
  lat: number;
  lng: number;
  areas: readonly string[];
}

export const BANGALORE_PINCODES: readonly PincodeArea[] = [
  {
    pincode: "560001",
    lat: 12.9797,
    lng: 77.5947,
    areas: ["Bangalore GPO", "Bangalore Bazaar", "CMM Court Complex", "Dr. Ambedkar Veedhi"],
  },
  {
    pincode: "560002",
    lat: 12.9627,
    lng: 77.5806,
    areas: ["Bangalore City", "Bangalore Corporation Building"],
  },
  {
    pincode: "560003",
    lat: 13.0011,
    lng: 77.5725,
    areas: ["Malleswaram", "Palace Guttahalli", "Swimming Pool Extn", "Vyalikaval Extn"],
  },
  {
    pincode: "560004",
    lat: 12.9452,
    lng: 77.5759,
    areas: ["Basavanagudi", "Mavalli", "Pampamahakavi Road", "Thyagarajnagar"],
  },
  { pincode: "560005", lat: 12.9968, lng: 77.619, areas: ["Fraser Town"] },
  { pincode: "560006", lat: 13.0106, lng: 77.5912, areas: ["J.C.Nagar", "Training Command IAF"] },
  { pincode: "560007", lat: 12.9575, lng: 77.6291, areas: ["Agram", "Air Force Hospital"] },
  { pincode: "560008", lat: 12.9773, lng: 77.635, areas: ["H.A.L II Stage", "Hulsur Bazaar"] },
  {
    pincode: "560009",
    lat: 12.9786,
    lng: 77.5763,
    areas: ["K. G. Road", "Bangalore Dist Offices Bldg"],
  },
  {
    pincode: "560010",
    lat: 12.9906,
    lng: 77.5514,
    areas: ["Rajajinagar", "Industrial Estate", "Rajajinagar IVth Block"],
  },
  {
    pincode: "560011",
    lat: 12.9302,
    lng: 77.5851,
    areas: ["Jayanagar III Block", "Madhavan Park"],
  },
  { pincode: "560012", lat: 13.0193, lng: 77.5675, areas: ["Science Institute"] },
  { pincode: "560013", lat: 13.0494, lng: 77.5522, areas: ["Jalahalli"] },
  { pincode: "560014", lat: 13.0726, lng: 77.5445, areas: ["Jalahalli East"] },
  { pincode: "560015", lat: 13.0629, lng: 77.5261, areas: ["Jalahalli West"] },
  {
    pincode: "560016",
    lat: 13.0186,
    lng: 77.6765,
    areas: ["Doorvaninagar", "Krishnarajapuram R S", "Ramamurthy Nagar"],
  },
  { pincode: "560017", lat: 12.9542, lng: 77.6639, areas: ["Vimanapura", "NAL"] },
  { pincode: "560018", lat: 12.9583, lng: 77.5639, areas: ["Chamrajpet"] },
  { pincode: "560019", lat: 12.9471, lng: 77.5624, areas: ["Gaviopuram Extension"] },
  { pincode: "560020", lat: 12.9916, lng: 77.5771, areas: ["Seshadripuram"] },
  { pincode: "560021", lat: 12.9919, lng: 77.5632, areas: ["Srirampuram", "Gayathrinagar"] },
  { pincode: "560022", lat: 13.0255, lng: 77.5458, areas: ["Yeswanthpura", "Yeshwanthpur Bazar"] },
  { pincode: "560023", lat: 12.9743, lng: 77.5583, areas: ["Magadi Road"] },
  {
    pincode: "560024",
    lat: 13.0453,
    lng: 77.5978,
    areas: ["H.A. Farm", "Anandnagar", "Hebbal Kempapura"],
  },
  {
    pincode: "560025",
    lat: 12.9642,
    lng: 77.607,
    areas: ["Museum Road", "Bangalore Sub Foreign Post", "CMP Centre And School", "Richmond Town"],
  },
  {
    pincode: "560026",
    lat: 12.9547,
    lng: 77.5462,
    areas: ["Government Electric Factory", "Deepanjalinagar"],
  },
  {
    pincode: "560027",
    lat: 12.9594,
    lng: 77.5931,
    areas: ["Wilson Garden", "Sampangiramnagar", "Shanthinagar"],
  },
  { pincode: "560028", lat: 12.9329, lng: 77.5627, areas: ["Tyagrajnagar"] },
  { pincode: "560029", lat: 12.9297, lng: 77.6047, areas: ["Dharmaram College", "Tavarekere"] },
  { pincode: "560030", lat: 12.9453, lng: 77.6074, areas: ["Adugodi"] },
  { pincode: "560032", lat: 13.0277, lng: 77.6003, areas: ["R T Nagar", "Kavalbyrasandra"] },
  { pincode: "560033", lat: 12.998, lng: 77.6462, areas: ["Maruthi Sevanagar"] },
  {
    pincode: "560034",
    lat: 12.9254,
    lng: 77.6314,
    areas: ["Koramangala", "Koramangala I Block", "St. John's Medical College", "Agara"],
  },
  { pincode: "560035", lat: 12.896, lng: 77.6998, areas: ["Carmelram"] },
  { pincode: "560036", lat: 13.0122, lng: 77.6967, areas: ["Krishnarajapuram", "Devasandra"] },
  {
    pincode: "560037",
    lat: 12.9597,
    lng: 77.6991,
    areas: ["Marathahalli Colony", "Doddanekkundi", "Kundalahalli", "Rameshnagar"],
  },
  { pincode: "560038", lat: 12.9797, lng: 77.6417, areas: ["Indiranagar"] },
  { pincode: "560039", lat: 12.9397, lng: 77.5247, areas: ["Nayandahalli"] },
  {
    pincode: "560040",
    lat: 12.9666,
    lng: 77.5333,
    areas: ["Vijayanagar", "Chandra Lay Out", "Vijayanagar East"],
  },
  { pincode: "560041", lat: 12.9234, lng: 77.5924, areas: ["Jayanagar", "Tilaknagar"] },
  { pincode: "560042", lat: 12.9818, lng: 77.617, areas: ["Sivan Chetty Gardens"] },
  {
    pincode: "560043",
    lat: 13.0239,
    lng: 77.6442,
    areas: ["Kalyananagar", "Horamavu", "Banaswadi", "Jalavayuvihar"],
  },
  { pincode: "560045", lat: 13.0367, lng: 77.6214, areas: ["Arabic College", "Venkateshapura"] },
  { pincode: "560046", lat: 13.0003, lng: 77.6014, areas: ["Benson Town", "Jayamahal Road"] },
  { pincode: "560047", lat: 12.9567, lng: 77.6166, areas: ["Viveknagar", "Austin Town"] },
  { pincode: "560048", lat: 12.9901, lng: 77.7119, areas: ["Mahadevapura", "Hoodi"] },
  {
    pincode: "560049",
    lat: 13.06,
    lng: 77.731,
    areas: ["Virgonagar", "Bidrahalli", "Mundur", "Bhattarahalli"],
  },
  {
    pincode: "560050",
    lat: 12.9414,
    lng: 77.5548,
    areas: ["Banashankari", "Ashoknagar", "Srinagar", "State Bank Of Mysore Colony"],
  },
  { pincode: "560051", lat: 12.9877, lng: 77.6032, areas: ["H.K.P. Road"] },
  { pincode: "560052", lat: 12.9908, lng: 77.5921, areas: ["Vasanthnagar"] },
  { pincode: "560053", lat: 12.9686, lng: 77.571, areas: ["Chickpet"] },
  {
    pincode: "560054",
    lat: 13.0343,
    lng: 77.5573,
    areas: ["MSRIT", "Mathikere", "Sri Chowdeshwari"],
  },
  { pincode: "560055", lat: 13.0077, lng: 77.5599, areas: ["Malleswaram West"] },
  {
    pincode: "560056",
    lat: 12.9477,
    lng: 77.497,
    areas: ["Bangalore University", "Mallathahalli"],
  },
  { pincode: "560057", lat: 13.046, lng: 77.5131, areas: ["Peenya Dasarahalli"] },
  {
    pincode: "560058",
    lat: 13.0233,
    lng: 77.5136,
    areas: ["Peenya Small Industries", "Laggere", "Peenya I Stage"],
  },
  { pincode: "560059", lat: 12.9238, lng: 77.4958, areas: ["RV Niketan"] },
  { pincode: "560060", lat: 12.9071, lng: 77.4597, areas: ["Kengeri", "Chudenapura", "Sulikere"] },
  { pincode: "560061", lat: 12.9036, lng: 77.54, areas: ["Subramanyapura", "Chikkalasandra"] },
  { pincode: "560062", lat: 12.8671, lng: 77.5209, areas: ["Doddakallasandra", "Konanakunte"] },
  {
    pincode: "560063",
    lat: 13.1312,
    lng: 77.6112,
    areas: ["A F Station Yelahanka", "BSF Campus Yelahanka"],
  },
  {
    pincode: "560064",
    lat: 13.1402,
    lng: 77.5723,
    areas: ["Yelahanka", "Jakkur", "Rajanakunte", "Singanayakanahalli"],
  },
  { pincode: "560065", lat: 13.0853, lng: 77.5778, areas: ["G.K.V.K."] },
  { pincode: "560066", lat: 12.9692, lng: 77.7439, areas: ["Whitefield", "EPIP"] },
  {
    pincode: "560067",
    lat: 12.9557,
    lng: 77.8129,
    areas: ["Kadugodi", "Devanagundi", "Kalkunte", "Kannamangala"],
  },
  {
    pincode: "560068",
    lat: 12.8942,
    lng: 77.6423,
    areas: ["Bommanahalli", "Madivala", "Begur", "Singasandra"],
  },
  { pincode: "560069", lat: 12.9407, lng: 77.5878, areas: ["Jayanagar East"] },
  {
    pincode: "560070",
    lat: 12.9225,
    lng: 77.5668,
    areas: ["Banashankari II Stage", "Jayanagar West", "Padmanabhnagar", "Tyagrajnagar"],
  },
  { pincode: "560071", lat: 12.9562, lng: 77.6398, areas: ["Domlur"] },
  { pincode: "560072", lat: 12.9657, lng: 77.5141, areas: ["Nagarbhavi"] },
  {
    pincode: "560073",
    lat: 13.0432,
    lng: 77.4867,
    areas: ["Nagasandra", "Chikkabidarkal", "Bagalgunte", "Nelakadiranahalli"],
  },
  {
    pincode: "560074",
    lat: 12.8823,
    lng: 77.4267,
    areas: ["Kumbalagodu", "Kumbalgodu Gollahalli", "Ramohalli"],
  },
  {
    pincode: "560075",
    lat: 12.9702,
    lng: 77.6563,
    areas: ["New Thippasandra", "Jeevanbhimanagar"],
  },
  {
    pincode: "560076",
    lat: 12.8806,
    lng: 77.6039,
    areas: ["Bannerghatta Road", "Hulimavu", "JP Nagar VIII phase", "Mico Layout"],
  },
  {
    pincode: "560077",
    lat: 13.0625,
    lng: 77.653,
    areas: ["Dr. Shivarama Karanth Nagar", "Doddagubbi", "Kothanur"],
  },
  {
    pincode: "560078",
    lat: 12.8996,
    lng: 77.582,
    areas: ["J P Nagar", "JP Nagar III Phase", "Kumaraswamy Layout", "Yelachenahalli"],
  },
  {
    pincode: "560079",
    lat: 12.9882,
    lng: 77.5326,
    areas: ["Basaveshwaranagar", "K H B Colony", "Kamakshipalya"],
  },
  { pincode: "560080", lat: 13.0103, lng: 77.579, areas: ["Sadashivanagar"] },
  { pincode: "560081", lat: 12.7981, lng: 77.712, areas: ["Chandapura"] },
  {
    pincode: "560082",
    lat: 12.8262,
    lng: 77.4673,
    areas: ["Udaypura", "Bolare", "Kagalipura", "Somanhalli"],
  },
  {
    pincode: "560083",
    lat: 12.8223,
    lng: 77.5729,
    areas: ["Bannerghatta", "Kalkere", "Ragihalli", "Sakalavara"],
  },
  { pincode: "560084", lat: 13.0116, lng: 77.6276, areas: ["St. Thomas Town", "Lingarajapuram"] },
  {
    pincode: "560085",
    lat: 12.9299,
    lng: 77.5441,
    areas: ["Banashankari III Stage", "Girinagar", "Kathriguppe"],
  },
  {
    pincode: "560086",
    lat: 13.0044,
    lng: 77.5399,
    areas: ["Mahalakshmipuram Layout", "West of Chord Road II stage"],
  },
  { pincode: "560087", lat: 12.9286, lng: 77.7372, areas: ["Vartur", "Gunjur", "Muthusandra"] },
  { pincode: "560088", lat: 13.1213, lng: 77.4953, areas: ["Hessarghatta"] },
  {
    pincode: "560089",
    lat: 13.1774,
    lng: 77.5015,
    areas: ["Hessarghatta Lake", "Byatha", "Kakolu", "Shivakote"],
  },
  {
    pincode: "560090",
    lat: 13.0899,
    lng: 77.5187,
    areas: ["Chikkabanavara", "Silvepura", "Tarabanahalli"],
  },
  {
    pincode: "560091",
    lat: 12.9944,
    lng: 77.4819,
    areas: ["Viswaneedam", "Bapagrama", "Kodigehalli", "Herohalli"],
  },
  {
    pincode: "560092",
    lat: 13.0617,
    lng: 77.5929,
    areas: ["Sahakaranagar", "Amruthahalli", "Byatarayanapura", "Kodigehalli"],
  },
  { pincode: "560093", lat: 12.9835, lng: 77.6684, areas: ["C.V.Raman Nagar"] },
  {
    pincode: "560094",
    lat: 13.0408,
    lng: 77.5736,
    areas: ["R.M.V. Extension II Stage", "ISRO Anthariksha Bhavan"],
  },
  { pincode: "560095", lat: 12.9388, lng: 77.6299, areas: ["Koramangala VI Block"] },
  { pincode: "560096", lat: 13.0145, lng: 77.5339, areas: ["Nandini Layout"] },
  { pincode: "560097", lat: 13.0786, lng: 77.5552, areas: ["Vidyaranyapura"] },
  { pincode: "560098", lat: 12.9157, lng: 77.516, areas: ["Rajarajeshwarinagar"] },
  {
    pincode: "560099",
    lat: 12.8216,
    lng: 77.6891,
    areas: ["Bommasandra Industrial Estate", "Chandapura", "Huskur", "Muthanallur"],
  },
  { pincode: "560100", lat: 12.846, lng: 77.6613, areas: ["Electronics City", "Wipro Limited"] },
  { pincode: "560102", lat: 12.9151, lng: 77.6505, areas: ["HSR Layout"] },
  { pincode: "560103", lat: 12.9233, lng: 77.6789, areas: ["Bellandur", "Panathur"] },
  { pincode: "560104", lat: 12.9623, lng: 77.538, areas: ["Hampinagar"] },
  {
    pincode: "560105",
    lat: 12.7864,
    lng: 77.6346,
    areas: ["Jigani", "Haragadde", "Hennagara", "Hulimangala"],
  },
  { pincode: "560107", lat: 13.0851, lng: 77.4894, areas: ["Achitnagar"] },
  { pincode: "560108", lat: 12.8571, lng: 77.5568, areas: ["Anjanapura"] },
  { pincode: "560109", lat: 12.8664, lng: 77.5235, areas: ["Thalaghattapura"] },
  { pincode: "560110", lat: 12.9517, lng: 77.4764, areas: ["Ullalu Upanagar"] },
  { pincode: "560112", lat: 12.9735, lng: 77.4561, areas: ["Kodigehalli"] },
  { pincode: "560300", lat: 13.1991, lng: 77.7029, areas: ["Bangalore International Airport"] },
];

/** The location text stored on a report, e.g. "560034 - Koramangala". */
export function pincodeLocation(entry: PincodeArea): string {
  const main = entry.areas[0];
  return main === undefined ? entry.pincode : `${entry.pincode} - ${main}`;
}

/** Beyond this distance from every pincode centre, a position counts as outside Bangalore. */
export const MAX_PINCODE_DISTANCE_KM = 10;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function distanceKm(latA: number, lngA: number, latB: number, lngB: number): number {
  const dLat = toRad(latB - latA);
  const dLng = toRad(lngB - lngA);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(latA)) * Math.cos(toRad(latB)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** The Bangalore pincode whose centre is closest to a GPS position, or null when outside the city. */
export function nearestPincode(lat: number, lng: number): PincodeArea | null {
  let best: PincodeArea | null = null;
  let bestDistance = MAX_PINCODE_DISTANCE_KM;
  for (const entry of BANGALORE_PINCODES) {
    const distance = distanceKm(lat, lng, entry.lat, entry.lng);
    if (distance <= bestDistance) {
      best = entry;
      bestDistance = distance;
    }
  }
  return best;
}
