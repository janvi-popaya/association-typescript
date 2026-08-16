// import express from "express";
// const app = express();
// const PORT = 3000;

// app.get("/api/test", (req, res) => {
//   res.json({
//     success: true,
//     message: "TypeScript API is working!",
//   });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on Port: ${PORT}`);
// });

// {  "listing_type": "office",  "listing_details": {    "listing_status": "Approved",    "listing_location": "Chakala, Andheri East",    "region": "Western Suburbs",    "sub_region": "Andheri East",    "subregion": "Andheri East",    "locality": "Chakala",    "listing_city": "Mumbai",    "project": "6521275e15b8bfca74a83283",    "tower": "65671c3c8eb9d2295cb73777",    "unit_no": "6a1ded13eef52fc5023b32d9",    "floor_no": "4",    "combine_unit_no": [6a1ded13eef52fc5023b32d9],    "UnitFloorPosition": "Upper Floor",    "towerHide": false,    "projectHide": false,    "unitHide": true,    "floorHide": false,    "priceHide": true,    "isCustomUnit": false,    "is_custom_unit": false,    "selected_unit_id": "6a1ded13eef52fc5023b32d9",    "selected_unit_no": "110",    "share": true,    "building_status": "construction done",    "building_age": 18,    "area": 1021,    "area_type": "Rera Carpet",    "listing_name": "A - 101, Oberoi Splendor",
//     "entry_direction": "NE",    "exit_direction": "SE",
//     "view": "Neighborhood Building",
//     "project_type": "Standalone",    "unit_type": "Independent Floor",    "property_sub_type": "Independent Floor",
//     "area_unit_type": "sqft",    "plot_area_unit_type": "acre",
//     "plot_area": "8",
//     "property_status": "Under Construction",    "possession_timeline": "1 Years",    "completion_date": "2027-09-02T05:30:00.000Z",
//     "passenger_lifts": 4,    "service_lifts": 0,    "total_floor": "28",
//     "flooring": "64df3efcb26256a7533d9565",    "bhk": "64de06494f5f0ae6e602328e",
//     "no_of_balconies": "2",    "no_of_bathrooms": "2",    "no_of_lifts": "4",    "no_of_parkings": "1",
//     "parking_details": "1 covered parking"  },
//   "commercial_details": {    "property_purpose": "sale",
//     "availability_status": "659302fcd10433fa2dbb7c8a",
//     "available_from": "2027-07-29T12:33:34.066Z",
//     "current_occupation_status": "Under Construction",
//     "visit_day": "Particular Day",    "particular_day": Monday,

//     "start_time": "2026-07-29T10:00:00.000Z",    "end_time": "2026-07-29T20:00:00.000Z",
//     "parking_type": "67c1ac3fb8bf4110cf157284",
//     "monthly_rent": 40000,    "discount_price": 1000,    "security_amount": 120000,
//     "property_price": 500000,
//     "sale_considration": 500000,    "sale_consideration": 500000,
//     "avg_rate_per_sqft": 490,
//     "brokerage_charge": 20000,
//     "furnishing": "650eb6b2a1a78c56b3fac96e",    "tenantsPreferred": "650ec485a1a78c56b3facb67",
//     "transfer_charges": 50000,    "move_in_charges": 0,    "registration_charges": 50000,    "stamp_duty": 30000,
//     "pets_allowed": "yes",    "brokerage_terms": "Side by side",
//     "ceiling_height": "10",    "ceiling_height_side": "10",
//     "maintain_charges": 8000,    "maintenance_included": "",
//     "notice_needed": "1 Day",    "vastu_compliant": "Yes",    "cross_ventilation": "Yes",    "natural_light": "Yes",
//     "boundary_wall_type": "Concrete",    "boundary_wall_height": " Society Boundry Wall",    "boundary_wall_height_side": "8",
//     "gate_type": "",    "gate_height": "",    "gate_height_side": "",
//     "servant_quarters": "",    "lawn_area": "",
//     "internal_notes": "",
//     "availablility_status": "659302fcd10433fa2dbb7c8a"  },
//   "lastUpdate": "2026-07-29T12:35:02.604Z",
//   "people_associated": {},
//   "broker_and_agent": {    "broker_id": "66fba749bb9133e2ac402dff",    "firm_id": "6565ec75ea6c68622ab04574"  },
//   "buildstone": {},
//   "key_features": [    "Cosmopolitan Community",    "Building with Amenities",    "Double Heighted Lobby",    "Pet Friendly",    "Secure Gated Entry",    "Quiet Neighborhood"  ],
//   "amenities": [],
//   "furnishingAmenities": [],
//   "apartmentAmenities": [    "Airconditioning",    "Gas Leak Detector",    "Intercom",    "Mosquito Net",    "Pigeon Net",    "Piped Gas"  ],
//   "status": [    {      "code": "approved",      "remark": "",      "updated_by": {        "name": "Sumit Singh",        "user_id": "6762ab756ea518af5042104e"      },      "timestamp": "2026-07-29T07:56:56.935Z"    },    {      "code": "pending",      "remark": "",      "updated_by": {        "name": "Sumit gj",        "user_id": "66fba749bb9133e2ac402dff"      },      "timestamp": "2026-07-29T07:05:02.710Z"    }  ],
//   "onboarding_type": "normal",
//   "isCustomUnit": false,  "is_custom_unit": false,
//   "selected_unit_id": "6a1ded13eef52fc5023b32d9",  "selected_unit_no": "101",
//   "property_details": {    "unit_no": "101",    "project_name": "Oberoi Splendor",    "tower": "A"  },
//   "listing_address": {    "line_1": "",    "region": "Western Suburbs",    "sub_region": "Andheri East",    "subregion": "Andheri East",    "locality": "Chakala",    "city": "Mumbai",    "listing_city": "Mumbai",    "pincode": null  },
//   "coverImageKey": "6a1ded13eef52fc5033b32d9",
//   "firm_name": "Popaya Test Case",
//   "broker_name": "Sumit gj",
//   "video": 6a1dee13eef52fc5023b32d9,
//   "vrTour": "",
//   "is_personalized": true,
//   "seo": {},
//   "live": true,
//   "listing_id": "0SOLEEVS"}