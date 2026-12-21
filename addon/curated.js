const curatedRows=[
 {
  "id": "horates:p_type:Feuil1:10",
  "material": "PDPP-3T",
  "doi": "10.1002/aelm.202000249",
  "locator": "Printed p. 5 · Table 1, row 1",
  "condition": {
   "polymer": "PDPP-3T",
   "dopant": "Magic Blue",
   "doping_method": "sequential immersion",
   "dopant_ratio_raw": "sample N_v(UV Vis) = 0.7 × 10^26 m^-3",
   "solvent_dopant": "acetonitrile/chloroform (3:1 v/v)",
   "processing_method_polymer": "spin-coated film",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "charge_carrier_density",
    "value": 0.7,
    "uncertainty": 0.1,
    "raw": "0.7 ± 0.1",
    "unit": "10^26 m^-3",
    "temperature": null,
    "method": "spectroelectrochemistry and chronoamperometry",
    "pairing": "not_assessed"
   },
   {
    "property": "charge_carrier_mobility",
    "value": 0.009,
    "uncertainty": 0.001,
    "raw": "0.009 ± 0.001",
    "unit": "cm^2 V^-1 s^-1",
    "temperature": null,
    "method": "μ = σ/(e N_v(UV Vis)), as reported by the authors",
    "basis": "author_derived_reported_value",
    "pairing": "not_assessed"
   }
  ]
 },
 {
  "id": "horates:p_type:Feuil1:11",
  "material": "PDPP-3T",
  "doi": "10.1002/aelm.202000249",
  "locator": "Printed p. 5 · Table 1, row 2",
  "condition": {
   "polymer": "PDPP-3T",
   "dopant": "Magic Blue",
   "doping_method": "sequential immersion",
   "dopant_ratio_raw": "sample N_v(UV Vis) = 1.6 × 10^26 m^-3",
   "solvent_dopant": "acetonitrile/chloroform (3:1 v/v)",
   "processing_method_polymer": "spin-coated film",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "charge_carrier_density",
    "value": 1.6,
    "uncertainty": 0.2,
    "raw": "1.6 ± 0.2",
    "unit": "10^26 m^-3",
    "temperature": null,
    "method": "spectroelectrochemistry and chronoamperometry",
    "pairing": "not_assessed"
   },
   {
    "property": "charge_carrier_mobility",
    "value": 0.14,
    "uncertainty": 0.02,
    "raw": "0.14 ± 0.02",
    "unit": "cm^2 V^-1 s^-1",
    "temperature": null,
    "method": "μ = σ/(e N_v(UV Vis)), as reported by the authors",
    "basis": "author_derived_reported_value",
    "pairing": "not_assessed"
   }
  ]
 },
 {
  "id": "horates:p_type:Feuil1:12",
  "material": "PDPP-3T",
  "doi": "10.1002/aelm.202000249",
  "locator": "Printed p. 5 · Table 1, row 3",
  "condition": {
   "polymer": "PDPP-3T",
   "dopant": "Magic Blue",
   "doping_method": "sequential immersion",
   "dopant_ratio_raw": "sample N_v(UV Vis) = 2.7 × 10^26 m^-3",
   "solvent_dopant": "acetonitrile/chloroform (3:1 v/v)",
   "processing_method_polymer": "spin-coated film",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "charge_carrier_density",
    "value": 2.7,
    "uncertainty": 0.3,
    "raw": "2.7 ± 0.3",
    "unit": "10^26 m^-3",
    "temperature": null,
    "method": "spectroelectrochemistry and chronoamperometry",
    "pairing": "not_assessed"
   },
   {
    "property": "charge_carrier_mobility",
    "value": 0.51,
    "uncertainty": 0.07,
    "raw": "0.51 ± 0.07",
    "unit": "cm^2 V^-1 s^-1",
    "temperature": null,
    "method": "μ = σ/(e N_v(UV Vis)), as reported by the authors",
    "basis": "author_derived_reported_value",
    "pairing": "not_assessed"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-p21wt",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2484 · Figure 2 · a",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "21 wt% FeCl3",
   "solvent_polymer": "o-dichlorobenzene",
   "solvent_dopant": "nitromethane",
   "processing_method_solvent": "mixed solution dropped on glass and dried at room temperature",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "electrical_conductivity",
    "value": 130.6,
    "raw": "130.6",
    "unit": "S/cm",
    "temperature": "room temperature",
    "method": "film conductivity at room temperature",
    "conditionId": "dpp:wang2021:dppttt:fecl3-21wt",
    "pairing": "paired",
    "role": "p_type_conductivity_maximum"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-p-optimum",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2483 · Supporting Information Figure S7",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "highest p-type PF sample; exact concentration not stated in the main-text sentence",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "power_factor",
    "value": 23.4,
    "raw": "23.4",
    "unit": "μW/(m K^2)",
    "temperature": "room temperature",
    "method": "reported optimum; see Supporting Information Figure S7",
    "conditionId": null,
    "pairing": "condition_incomplete",
    "role": "p_type_power_factor_optimum"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-p10wt",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2484 · Figure 2 · b",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "10 wt% FeCl3",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "seebeck_coefficient",
    "value": 223,
    "raw": "+223",
    "unit": "μV/K",
    "temperature": "room temperature",
    "method": "film Seebeck coefficient at room temperature",
    "conditionId": "dpp:wang2021:dppttt:fecl3-10wt",
    "pairing": "paired",
    "role": "positive_seebeck_extremum"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-n47wt",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2485 · Figure 2 · a,b",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "47 wt% FeCl3",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "n_type",
  "observations": [
   {
    "property": "electrical_conductivity",
    "value": 14.2,
    "raw": "14.2",
    "unit": "S/cm",
    "temperature": "room temperature",
    "method": "film conductivity at room temperature",
    "conditionId": "dpp:wang2021:dppttt:fecl3-47wt-n-type",
    "pairing": "paired",
    "role": "n_type_conductivity_maximum"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-n84wt",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2485 · Figure 2 · b",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "84 wt% FeCl3",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "n_type",
  "observations": [
   {
    "property": "seebeck_coefficient",
    "value": -78.9,
    "raw": "−78.9",
    "unit": "μV/K",
    "temperature": "room temperature",
    "method": "film Seebeck coefficient at room temperature",
    "conditionId": "dpp:wang2021:dppttt:fecl3-84wt-n-type",
    "pairing": "paired",
    "role": "negative_seebeck_extremum"
   }
  ]
 },
 {
  "id": "literature:dpp:wang2021:dppttt-n-optimum",
  "material": "DPPTTT",
  "doi": "10.31635/ccschem.021.202101070",
  "locator": "Printed p. 2483 · Supporting Information Figure S7",
  "condition": {
   "polymer": "DPPTTT",
   "dopant": "FeCl3",
   "dopant_ratio_raw": "highest n-type PF sample; exact concentration not stated in the main-text sentence",
   "doping_method": "mixed-solution drop casting",
   "form_of_sample": "thin film"
  },
  "type": "n_type",
  "observations": [
   {
    "property": "power_factor",
    "value": 0.66,
    "raw": "0.66",
    "unit": "μW/(m K^2)",
    "temperature": "room temperature",
    "method": "reported optimum; see Supporting Information Figure S7",
    "conditionId": null,
    "pairing": "condition_incomplete",
    "role": "n_type_power_factor_optimum"
   }
  ]
 },
 {
  "id": "literature:dpp:chemmater2026:dppt-f4tcnq-before-anneal",
  "material": "DPP-C6C8-T",
  "doi": "10.1021/acs.chemmater.5c02923",
  "locator": "Figure 2 · f",
  "condition": {
   "polymer": "DPP-C6C8-T",
   "dopant": "F4TCNQ",
   "dopant_ratio_raw": "18 mol% F4TCNQ",
   "solvent_polymer": "chlorobenzene",
   "processing_method_polymer": "spin-coated onto Au-patterned substrate",
   "form_of_sample": "thin film",
   "thermal_history": "as-prepared, before annealing",
   "atmosphere_of_te_measurement": "nitrogen glovebox"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "electrical_conductivity",
    "value": 0.046,
    "uncertainty": 0.009,
    "raw": "4.6 ± 0.9 × 10^-2",
    "unit": "S cm^-1",
    "temperature": null,
    "method": "in-plane conductivity, Au-patterned devices; as-prepared film",
    "pairing": "not_assessed"
   }
  ]
 },
 {
  "id": "literature:dpp:chemmater2026:dppt-f4tcnq-after-anneal",
  "material": "DPP-C6C8-T",
  "doi": "10.1021/acs.chemmater.5c02923",
  "locator": "Figure 2 · f",
  "condition": {
   "polymer": "DPP-C6C8-T",
   "dopant": "F4TCNQ",
   "dopant_ratio_raw": "18 mol% F4TCNQ",
   "solvent_polymer": "chlorobenzene",
   "processing_method_polymer": "spin-coated onto Au-patterned substrate",
   "form_of_sample": "thin film",
   "thermal_history": "120 °C for 30 min in N2, then conductivity measurement",
   "atmosphere_of_te_measurement": "nitrogen glovebox"
  },
  "type": "p_type",
  "observations": [
   {
    "property": "electrical_conductivity",
    "value": 0.002,
    "uncertainty": 0.0019,
    "raw": "2.0 ± 1.9 × 10^-3",
    "unit": "S cm^-1",
    "temperature": "annealed at 120 °C; measurement temperature not explicitly stated",
    "method": "in-plane conductivity after 120 °C for 30 min in N2",
    "pairing": "not_assessed"
   }
  ]
 }
];
if(typeof module!=='undefined')module.exports=curatedRows;
