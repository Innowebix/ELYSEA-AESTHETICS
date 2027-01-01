/**
 * Starting cities for visits to the clinic in Bharuch. These are places
 * patients may travel from, not clinic locations.
 *
 * Drive times are Google Maps estimates from the city (Ankleshwar) or its main
 * railway station to Zadeshwar, rounded up. Checked on the date below.
 */
export const TRAVEL_CHECKED_ON = "2027-01-01";

export const TRAVEL_CITIES: readonly {
    city: string;
    state: string;
    drive: string;
}[] = [
    { city: "Ankleshwar", state: "Gujarat", drive: "30 min" },
    { city: "Vadodara", state: "Gujarat", drive: "1½ hr" },
    { city: "Surat", state: "Gujarat", drive: "1¾ hr" },
    { city: "Anand", state: "Gujarat", drive: "2 hr" },
    { city: "Nadiad", state: "Gujarat", drive: "2¼ hr" },
    { city: "Ahmedabad", state: "Gujarat", drive: "3 hr" },
    { city: "Mumbai", state: "Maharashtra", drive: "6½ hr" },
];
