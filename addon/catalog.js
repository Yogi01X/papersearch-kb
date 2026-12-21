// RDKit 2026.09.1 | Morgan radius 2, sparse counts, chirality
const catalog=[
 {
  "key": "poly:p3ht",
  "name": "P3HT",
  "aliases": [
   "rr-P3HT",
   "poly(3-hexylthiophene)"
  ],
  "description": "P3HT (regioregular)",
  "art": "ref-poly-p3ht",
  "smiles": "[*]c1sc([*])cc1CCCCCC",
  "kind": "material",
  "review": "pending_literature_verification",
  "core": "*c1ccc(*)s1",
  "chains": [
   6
  ],
  "coreArt": "ref-poly-p3ht-core",
  "coreScores": {
   "PBTTT-C12": 0.18462,
   "P3DDT": 1.0,
   "PDPP3T-2HD": 0.23077,
   "PDPPTT-2OD": 0.17978,
   "PDPPene-2OD": 0.18182,
   "PBTTT-C14": 0.18462
  },
  "ringScores": {
   "PBTTT-C12": 0.1129,
   "PEDOT": 0.16667,
   "P3DDT": 1.0,
   "PSS": 0.1,
   "PANI": 0.1,
   "PTV": 0.25,
   "PDPP3T-2HD": 0.09091,
   "PDPPTT-2OD": 0.10714,
   "PDPPene-2OD": 0.07609,
   "PBTTT-C14": 0.1129
  },
  "scores": {
   "PBTTT-C12": 0.20588,
   "PEDOT": 0.17544,
   "P3DDT": 0.66667,
   "PSS": 0.08955,
   "PANI": 0.10909,
   "PTV": 0.17308,
   "PDPP3T-2HD": 0.13889,
   "PDPPTT-2OD": 0.12796,
   "PDPPene-2OD": 0.11111,
   "PBTTT-C14": 0.18919
  }
 },
 {
  "key": "material:horates:pbttt",
  "name": "PBTTT-C12",
  "aliases": [],
  "description": "PBTTT-C12",
  "art": "ref-material-horates-pbttt",
  "smiles": "[*]c1c(CCCCCCCCCCCC)csc1c2sc3ccsc3c2c2scc(CCCCCCCCCCCC)c2[*]",
  "kind": "material",
  "review": "pending_literature_verification",
  "core": "*c1ccsc1-c1sc2ccsc2c1-c1sccc1*",
  "chains": [
   12,
   12
  ],
  "coreArt": "ref-material-horates-pbttt-core",
  "coreScores": {
   "P3HT": 0.18462,
   "P3DDT": 0.18462,
   "PDPP3T-2HD": 0.22727,
   "PDPPTT-2OD": 0.23077,
   "PDPPene-2OD": 0.2,
   "PBTTT-C14": 1.0
  },
  "ringScores": {
   "P3HT": 0.1129,
   "PEDOT": 0.08,
   "P3DDT": 0.1129,
   "PSS": 0.10769,
   "PANI": 0.10769,
   "PTV": 0.1129,
   "PDPP3T-2HD": 0.18269,
   "PDPPTT-2OD": 0.18919,
   "PDPPene-2OD": 0.16949,
   "PBTTT-C14": 1.0
  },
  "scores": {
   "P3HT": 0.20588,
   "PEDOT": 0.06711,
   "P3DDT": 0.33824,
   "PSS": 0.06452,
   "PANI": 0.06993,
   "PTV": 0.06993,
   "PDPP3T-2HD": 0.36239,
   "PDPPTT-2OD": 0.36929,
   "PDPPene-2OD": 0.34646,
   "PBTTT-C14": 0.91429
  }
 },
 {
  "key": "material:horates:pedot",
  "name": "PEDOT",
  "aliases": [
   "poly(3,4-ethylenedioxythiophene)",
   "PEDOT:PSS",
   "PEDOT/PSS",
   "PEDOT-PSS"
  ],
  "description": "PEDOT",
  "art": "ref-material-horates-pedot",
  "smiles": "[*]c1sc([*])c2c1OCCO2",
  "kind": "material",
  "review": "pending_literature_verification",
  "ringScores": {
   "P3HT": 0.16667,
   "PBTTT-C12": 0.08,
   "P3DDT": 0.16667,
   "PSS": 0.04651,
   "PANI": 0.04651,
   "PTV": 0.10526,
   "PDPP3T-2HD": 0.06667,
   "PDPPTT-2OD": 0.06061,
   "PDPPene-2OD": 0.05714,
   "PBTTT-C14": 0.08
  },
  "scores": {
   "P3HT": 0.17544,
   "PBTTT-C12": 0.06711,
   "P3DDT": 0.13333,
   "PSS": 0.0625,
   "PANI": 0.09804,
   "PTV": 0.14286,
   "PDPP3T-2HD": 0.05263,
   "PDPPTT-2OD": 0.04484,
   "PDPPene-2OD": 0.04255,
   "PBTTT-C14": 0.06211
  }
 },
 {
  "key": "material:horates:rr-p3ddt-sc-swnt",
  "name": "P3DDT",
  "aliases": [
   "poly(3-dodecylthiophene)"
  ],
  "description": "P3DDT",
  "art": "ref-material-horates-rr-p3ddt-sc-swnt",
  "smiles": "[*]c1sc([*])cc1CCCCCCCCCCCC",
  "kind": "material",
  "review": "pending_literature_verification",
  "core": "*c1ccc(*)s1",
  "chains": [
   12
  ],
  "coreArt": "ref-material-horates-rr-p3ddt-sc-swnt-core",
  "coreScores": {
   "P3HT": 1.0,
   "PBTTT-C12": 0.18462,
   "PDPP3T-2HD": 0.23077,
   "PDPPTT-2OD": 0.17978,
   "PDPPene-2OD": 0.18182,
   "PBTTT-C14": 0.18462
  },
  "ringScores": {
   "P3HT": 1.0,
   "PBTTT-C12": 0.1129,
   "PEDOT": 0.16667,
   "PSS": 0.1,
   "PANI": 0.1,
   "PTV": 0.25,
   "PDPP3T-2HD": 0.09091,
   "PDPPTT-2OD": 0.10714,
   "PDPPene-2OD": 0.07609,
   "PBTTT-C14": 0.1129
  },
  "scores": {
   "P3HT": 0.66667,
   "PBTTT-C12": 0.33824,
   "PEDOT": 0.13333,
   "PSS": 0.07059,
   "PANI": 0.08219,
   "PTV": 0.12857,
   "PDPP3T-2HD": 0.23889,
   "PDPPTT-2OD": 0.21327,
   "PDPPene-2OD": 0.19111,
   "PBTTT-C14": 0.31081
  }
 },
 {
  "key": "material:curated:pss",
  "name": "PSS",
  "aliases": [
   "polystyrene sulfonic acid"
  ],
  "description": "PSS",
  "art": "ref-material-curated-pss",
  "smiles": "[*]CC([*])c1ccc(S(=O)(=O)O)cc1",
  "kind": "material",
  "review": "pending_literature_verification",
  "ringScores": {
   "P3HT": 0.1,
   "PBTTT-C12": 0.10769,
   "PEDOT": 0.04651,
   "P3DDT": 0.1,
   "PANI": 0.38462,
   "PTV": 0.22222,
   "PDPP3T-2HD": 0.12987,
   "PDPPTT-2OD": 0.11628,
   "PDPPene-2OD": 0.1087,
   "PBTTT-C14": 0.10769
  },
  "scores": {
   "P3HT": 0.08955,
   "PBTTT-C12": 0.06452,
   "PEDOT": 0.0625,
   "P3DDT": 0.07059,
   "PANI": 0.24,
   "PTV": 0.14815,
   "PDPP3T-2HD": 0.08421,
   "PDPPTT-2OD": 0.07175,
   "PDPPene-2OD": 0.06809,
   "PBTTT-C14": 0.05988
  }
 },
 {
  "key": "material:horates:pani",
  "name": "PANI",
  "aliases": [
   "polyaniline"
  ],
  "description": "PANI (leucoemeraldine repeat)",
  "art": "ref-material-horates-pani",
  "smiles": "[*]c1ccc(N[*])cc1",
  "kind": "material",
  "review": "pending_literature_verification",
  "ringScores": {
   "P3HT": 0.1,
   "PBTTT-C12": 0.10769,
   "PEDOT": 0.04651,
   "P3DDT": 0.1,
   "PSS": 0.38462,
   "PTV": 0.22222,
   "PDPP3T-2HD": 0.12987,
   "PDPPTT-2OD": 0.11628,
   "PDPPene-2OD": 0.1087,
   "PBTTT-C14": 0.10769
  },
  "scores": {
   "P3HT": 0.10909,
   "PBTTT-C12": 0.06993,
   "PEDOT": 0.09804,
   "P3DDT": 0.08219,
   "PSS": 0.24,
   "PTV": 0.21951,
   "PDPP3T-2HD": 0.07182,
   "PDPPTT-2OD": 0.06075,
   "PDPPene-2OD": 0.05752,
   "PBTTT-C14": 0.06452
  }
 },
 {
  "key": "material:curated:ptv",
  "name": "PTV",
  "aliases": [],
  "description": "PTV",
  "art": "ref-material-curated-ptv",
  "smiles": "[*]/C=C/c1sc([*])cc1",
  "kind": "material",
  "review": "pending_literature_verification",
  "ringScores": {
   "P3HT": 0.25,
   "PBTTT-C12": 0.1129,
   "PEDOT": 0.10526,
   "P3DDT": 0.25,
   "PSS": 0.22222,
   "PANI": 0.22222,
   "PDPP3T-2HD": 0.15068,
   "PDPPTT-2OD": 0.13415,
   "PDPPene-2OD": 0.17857,
   "PBTTT-C14": 0.1129
  },
  "scores": {
   "P3HT": 0.17308,
   "PBTTT-C12": 0.06993,
   "PEDOT": 0.14286,
   "P3DDT": 0.12857,
   "PSS": 0.14815,
   "PANI": 0.21951,
   "PDPP3T-2HD": 0.07778,
   "PDPPTT-2OD": 0.06573,
   "PDPPene-2OD": 0.09633,
   "PBTTT-C14": 0.06452
  }
 },
 {
  "key": "dopant:fecl3",
  "name": "FeCl3",
  "aliases": [
   "iron(III) chloride"
  ],
  "description": "FeCl3",
  "art": "ref-dopant-fecl3",
  "smiles": "Cl[Fe](Cl)Cl",
  "kind": "dopant",
  "review": "verified",
  "scores": {
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.03659,
   "Tosylate": 0.0,
   "TDAE": 0.0,
   "TFSI": 0.0,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.0,
   "TMHQ": 0.0,
   "NOPF6": 0.0,
   "TiCl4": 0.2,
   "AuCl3": 0.23077
  }
 },
 {
  "key": "dopant:f4tcnq",
  "name": "F4TCNQ",
  "aliases": [
   "F4-TCNQ"
  ],
  "description": "F4TCNQ",
  "art": "ref-dopant-f4tcnq",
  "smiles": "N#CC(C#N)=C1C(F)=C(F)C(F)=C(F)C1=C(C#N)C#N",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F6TCNNQ": 0.66667,
   "Magic Blue": 0.04878,
   "Tosylate": 0.02532,
   "TDAE": 0.02381,
   "TFSI": 0.04819,
   "Benzyl viologen": 0.03175,
   "BCF": 0.16807,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.01282,
   "TMHQ": 0.07895,
   "NOPF6": 0.07812,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:f6tcnnq",
  "name": "F6TCNNQ",
  "aliases": [
   "F6-TCNNQ"
  ],
  "description": "F6TCNNQ",
  "art": "ref-dopant-f6tcnnq",
  "smiles": "C(#N)C(=C1C(=C2C(=C(C(=C(C#N)C#N)C(=C2F)F)F)C(=C1F)F)F)C#N",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.66667,
   "Magic Blue": 0.04317,
   "Tosylate": 0.02105,
   "TDAE": 0.02,
   "TFSI": 0.06186,
   "Benzyl viologen": 0.02817,
   "BCF": 0.22047,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.01064,
   "TMHQ": 0.06522,
   "NOPF6": 0.08974,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:magic-blue",
  "name": "Magic Blue",
  "aliases": [],
  "description": "Magic Blue",
  "art": "ref-dopant-magic-blue",
  "smiles": "[N+](C1=CC=C(Br)C=C1)(C2=CC=C(Br)C=C2)C3=CC=C(Br)C=C3.[Sb-](Cl)(Cl)(Cl)(Cl)(Cl)Cl",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.03659,
   "F4TCNQ": 0.04878,
   "F6TCNNQ": 0.04317,
   "Tosylate": 0.10417,
   "TDAE": 0.0,
   "TFSI": 0.0,
   "Benzyl viologen": 0.18321,
   "BCF": 0.03797,
   "Nitric acid": 0.0119,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.00971,
   "TMHQ": 0.05941,
   "NOPF6": 0.0,
   "TiCl4": 0.04819,
   "AuCl3": 0.03659
  }
 },
 {
  "key": "dopant:tos",
  "name": "Tosylate",
  "aliases": [],
  "description": "Tos",
  "art": "ref-dopant-tos",
  "smiles": "CC1=CC=C(S(=O)(=O)[O-])C=C1",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.02532,
   "F6TCNNQ": 0.02105,
   "Magic Blue": 0.10417,
   "TDAE": 0.01613,
   "TFSI": 0.08475,
   "Benzyl viologen": 0.10309,
   "BCF": 0.01754,
   "Nitric acid": 0.05714,
   "Sulfuric acid": 0.14706,
   "Ammonium persulfate": 0.14583,
   "TBAF": 0.01316,
   "DMSO": 0.05714,
   "PVP": 0.03704,
   "TMHQ": 0.07273,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:tdae",
  "name": "TDAE",
  "aliases": [],
  "description": "TDAE",
  "art": "ref-dopant-tdae",
  "smiles": "CN(C)C(=C(N(C)C)N(C)C)N(C)C",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.02381,
   "F6TCNNQ": 0.02,
   "Magic Blue": 0.0,
   "Tosylate": 0.01613,
   "TFSI": 0.0,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.05128,
   "DMSO": 0.05,
   "PVP": 0.0,
   "TMHQ": 0.06667,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:tfsi",
  "name": "TFSI",
  "aliases": [],
  "description": "TFSI",
  "art": "ref-dopant-tfsi",
  "smiles": "O=S(=O)([N-]S(=O)(=O)C(F)(F)F)C(F)(F)F",
  "kind": "dopant",
  "review": "verified",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.04819,
   "F6TCNNQ": 0.06186,
   "Magic Blue": 0.0,
   "Tosylate": 0.08475,
   "TDAE": 0.0,
   "Benzyl viologen": 0.0,
   "BCF": 0.05172,
   "Nitric acid": 0.02381,
   "Sulfuric acid": 0.125,
   "Ammonium persulfate": 0.19608,
   "TBAF": 0.0,
   "DMSO": 0.02381,
   "PVP": 0.01639,
   "TMHQ": 0.0,
   "NOPF6": 0.13043,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:benzyl-viologen",
  "name": "Benzyl viologen",
  "aliases": [],
  "description": "Benzyl viologen",
  "art": "ref-dopant-benzyl-viologen",
  "smiles": "C1=CC=CC=C1C[N+]2=CC=C(C=C2)C3=CC=[N+](CC4=CC=CC=C4)C=C3",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.03175,
   "F6TCNNQ": 0.02817,
   "Magic Blue": 0.18321,
   "Tosylate": 0.10309,
   "TDAE": 0.0,
   "TFSI": 0.0,
   "BCF": 0.02484,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.01613,
   "DMSO": 0.0,
   "PVP": 0.01942,
   "TMHQ": 0.03846,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:bcf",
  "name": "BCF",
  "aliases": [
   "tris(pentafluorophenyl)borane"
  ],
  "description": "BCF",
  "art": "ref-dopant-bcf",
  "smiles": "B(C1=C(F)C(F)=C(F)C(F)=C1F)(C2=C(F)C(F)=C(F)C(F)=C2F)C3=C(F)C(F)=C(F)C(F)=C3F",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.16807,
   "F6TCNNQ": 0.22047,
   "Magic Blue": 0.03797,
   "Tosylate": 0.01754,
   "TDAE": 0.0,
   "TFSI": 0.05172,
   "Benzyl viologen": 0.02484,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.00885,
   "TMHQ": 0.05405,
   "NOPF6": 0.06122,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:nitric-acid",
  "name": "Nitric acid",
  "aliases": [
   "HNO3"
  ],
  "description": "Nitric acid",
  "art": "ref-dopant-nitric-acid",
  "smiles": "O=[N+]([O-])O",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.0119,
   "Tosylate": 0.05714,
   "TDAE": 0.0,
   "TFSI": 0.02381,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Sulfuric acid": 0.125,
   "Ammonium persulfate": 0.0625,
   "TBAF": 0.0,
   "DMSO": 0.06667,
   "PVP": 0.02941,
   "TMHQ": 0.02703,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:sulfuric-acid",
  "name": "Sulfuric acid",
  "aliases": [
   "H2SO4"
  ],
  "description": "Sulfuric acid",
  "art": "ref-dopant-sulfuric-acid",
  "smiles": "O=S(=O)(O)O",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.0,
   "Tosylate": 0.14706,
   "TDAE": 0.0,
   "TFSI": 0.125,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.125,
   "Ammonium persulfate": 0.16129,
   "TBAF": 0.0,
   "DMSO": 0.05882,
   "PVP": 0.02778,
   "TMHQ": 0.05263,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:aps",
  "name": "Ammonium persulfate",
  "aliases": [
   "Ammonium peroxodisulfate"
  ],
  "description": "Ammonium peroxodisulfate (APS)",
  "art": "ref-dopant-aps",
  "smiles": "[NH4+].[NH4+].[O-]S(=O)(=O)OOS(=O)(=O)[O-]",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.0,
   "Tosylate": 0.14583,
   "TDAE": 0.0,
   "TFSI": 0.19608,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.0625,
   "Sulfuric acid": 0.16129,
   "TBAF": 0.0,
   "DMSO": 0.0303,
   "PVP": 0.01923,
   "TMHQ": 0.0,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:tbaf",
  "name": "TBAF",
  "aliases": [],
  "description": "TBAF",
  "art": "ref-dopant-tbaf",
  "smiles": "[F-].CCCC[N+](CCCC)(CCCC)CCCC",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.0,
   "Tosylate": 0.01316,
   "TDAE": 0.05128,
   "TFSI": 0.0,
   "Benzyl viologen": 0.01613,
   "BCF": 0.0,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "DMSO": 0.03704,
   "PVP": 0.01351,
   "TMHQ": 0.05405,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:dmso",
  "name": "DMSO",
  "aliases": [
   "dimethyl sulfoxide"
  ],
  "description": "DMSO",
  "art": "ref-dopant-dmso",
  "smiles": "CS(=O)C",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.0,
   "Tosylate": 0.05714,
   "TDAE": 0.05,
   "TFSI": 0.02381,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.06667,
   "Sulfuric acid": 0.05882,
   "Ammonium persulfate": 0.0303,
   "TBAF": 0.03704,
   "PVP": 0.02941,
   "TMHQ": 0.05556,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:pvp",
  "name": "PVP",
  "aliases": [],
  "description": "PVP",
  "art": "ref-dopant-pvp",
  "smiles": "[*]CC([*])N1C(=O)CCC1",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.01282,
   "F6TCNNQ": 0.01064,
   "Magic Blue": 0.00971,
   "Tosylate": 0.03704,
   "TDAE": 0.0,
   "TFSI": 0.01639,
   "Benzyl viologen": 0.01942,
   "BCF": 0.00885,
   "Nitric acid": 0.02941,
   "Sulfuric acid": 0.02778,
   "Ammonium persulfate": 0.01923,
   "TBAF": 0.01351,
   "DMSO": 0.02941,
   "TMHQ": 0.01786,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:tmhq",
  "name": "TMHQ",
  "aliases": [
   "tetramethylhydroquinone"
  ],
  "description": "tetramethylhydroquinone",
  "art": "ref-dopant-tmhq",
  "smiles": "CC1=C(O)C(C)=C(C)C(O)=C1C",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.07895,
   "F6TCNNQ": 0.06522,
   "Magic Blue": 0.05941,
   "Tosylate": 0.07273,
   "TDAE": 0.06667,
   "TFSI": 0.0,
   "Benzyl viologen": 0.03846,
   "BCF": 0.05405,
   "Nitric acid": 0.02703,
   "Sulfuric acid": 0.05263,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.05405,
   "DMSO": 0.05556,
   "PVP": 0.01786,
   "NOPF6": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:nopf6",
  "name": "NOPF6",
  "aliases": [],
  "description": "NOPF6",
  "art": "ref-dopant-nopf6",
  "smiles": "N#[O+].F[P-](F)(F)(F)(F)F",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.0,
   "F4TCNQ": 0.07812,
   "F6TCNNQ": 0.08974,
   "Magic Blue": 0.0,
   "Tosylate": 0.0,
   "TDAE": 0.0,
   "TFSI": 0.13043,
   "Benzyl viologen": 0.0,
   "BCF": 0.06122,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.0,
   "TMHQ": 0.0,
   "TiCl4": 0.0,
   "AuCl3": 0.0
  }
 },
 {
  "key": "dopant:ticl4",
  "name": "TiCl4",
  "aliases": [],
  "description": "TiCl4",
  "art": "ref-dopant-ticl4",
  "smiles": "Cl[Ti](Cl)(Cl)Cl",
  "kind": "dopant",
  "review": "pending_literature_verification",
  "scores": {
   "FeCl3": 0.2,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.04819,
   "Tosylate": 0.0,
   "TDAE": 0.0,
   "TFSI": 0.0,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.0,
   "TMHQ": 0.0,
   "NOPF6": 0.0,
   "AuCl3": 0.2
  }
 },
 {
  "key": "dopant:aucl3",
  "name": "AuCl3",
  "aliases": [],
  "description": "AuCl3",
  "art": "ref-dopant-aucl3",
  "smiles": "Cl[Au](Cl)Cl",
  "kind": "dopant",
  "review": "verified",
  "scores": {
   "FeCl3": 0.23077,
   "F4TCNQ": 0.0,
   "F6TCNNQ": 0.0,
   "Magic Blue": 0.03659,
   "Tosylate": 0.0,
   "TDAE": 0.0,
   "TFSI": 0.0,
   "Benzyl viologen": 0.0,
   "BCF": 0.0,
   "Nitric acid": 0.0,
   "Sulfuric acid": 0.0,
   "Ammonium persulfate": 0.0,
   "TBAF": 0.0,
   "DMSO": 0.0,
   "PVP": 0.0,
   "TMHQ": 0.0,
   "NOPF6": 0.0,
   "TiCl4": 0.2
  }
 },
 {
  "key": "material:dpp:pdpp3t-2hd",
  "name": "PDPP3T-2HD",
  "aliases": [
   "PDPP3T",
   "PDPP-3T",
   "DPP3T"
  ],
  "description": "PDPP3T (N,N'-bis(2-hexyldecyl))",
  "art": "ref-material-dpp-pdpp3t-2hd",
  "smiles": "O=C1N(CC(CCCCCCCC)CCCCCC)C(c3ccc(-c4ccc([*])s4)s3)=C2C(=O)N(CC(CCCCCCCC)CCCCCC)C(c5ccc([*])s5)=C12",
  "kind": "material",
  "review": "verified",
  "scopeRules": [
   {
    "aliases": [
     "pdpp3t"
    ],
    "dois": [
     "10.1038/srep44704",
     "10.1039/d0tc04094k"
    ]
   },
   {
    "aliases": [
     "pdpp-3t"
    ],
    "dois": [
     "10.1002/aelm.202000249"
    ]
   }
  ],
  "core": "*c1ccc(C2=C3C(=O)NC(c4ccc(-c5ccc(*)s5)s4)=C3C(=O)N2)s1",
  "chains": [
   16,
   16
  ],
  "coreArt": "ref-material-dpp-pdpp3t-2hd-core",
  "coreScores": {
   "P3HT": 0.23077,
   "PBTTT-C12": 0.22727,
   "P3DDT": 0.23077,
   "PDPPTT-2OD": 0.75269,
   "PDPPene-2OD": 0.76768,
   "PBTTT-C14": 0.22727
  },
  "ringScores": {
   "P3HT": 0.09091,
   "PBTTT-C12": 0.18269,
   "PEDOT": 0.06667,
   "P3DDT": 0.09091,
   "PSS": 0.12987,
   "PANI": 0.12987,
   "PTV": 0.15068,
   "PDPPTT-2OD": 0.72941,
   "PDPPene-2OD": 0.8,
   "PBTTT-C14": 0.18269
  },
  "scores": {
   "P3HT": 0.13889,
   "PBTTT-C12": 0.36239,
   "PEDOT": 0.05263,
   "P3DDT": 0.23889,
   "PSS": 0.08421,
   "PANI": 0.07182,
   "PTV": 0.07778,
   "PDPPTT-2OD": 0.77512,
   "PDPPene-2OD": 0.7814,
   "PBTTT-C14": 0.36726
  }
 },
 {
  "key": "material:dpp:pdpptt-2od",
  "name": "PDPPTT-2OD",
  "aliases": [
   "PDPPTT",
   "PDPP-TT",
   "DPPDTT",
   "DPP-DTT",
   "DPPTTT"
  ],
  "description": "PDPP-TT (N,N'-bis(2-octyldodecyl))",
  "art": "ref-material-dpp-pdpptt-2od",
  "smiles": "O=C1N(CC(CCCCCCCCCC)CCCCCCCC)C(c3ccc(-c4cc5sc([*])cc5s4)s3)=C2C(=O)N(CC(CCCCCCCCCC)CCCCCCCC)C(c6ccc([*])s6)=C12",
  "kind": "material",
  "review": "verified",
  "scopeRules": [
   {
    "aliases": [
     "pdpptt",
     "pdpp-tt"
    ],
    "dois": [
     "10.1002/aelm.202000249",
     "10.1002/adfm.202004378"
    ]
   },
   {
    "aliases": [
     "dppttt"
    ],
    "dois": [
     "10.31635/ccschem.021.202101070"
    ]
   },
   {
    "aliases": [
     "dppdtt"
    ],
    "dois": [
     "10.1002/adfm.202212825"
    ]
   }
  ],
  "core": "*c1ccc(C2=C3C(=O)NC(c4ccc(-c5cc6sc(*)cc6s5)s4)=C3C(=O)N2)s1",
  "chains": [
   20,
   20
  ],
  "coreArt": "ref-material-dpp-pdpptt-2od-core",
  "coreScores": {
   "P3HT": 0.17978,
   "PBTTT-C12": 0.23077,
   "P3DDT": 0.17978,
   "PDPP3T-2HD": 0.75269,
   "PDPPene-2OD": 0.67273,
   "PBTTT-C14": 0.23077
  },
  "ringScores": {
   "P3HT": 0.10714,
   "PBTTT-C12": 0.18919,
   "PEDOT": 0.06061,
   "P3DDT": 0.10714,
   "PSS": 0.11628,
   "PANI": 0.11628,
   "PTV": 0.13415,
   "PDPP3T-2HD": 0.72941,
   "PDPPene-2OD": 0.6875,
   "PBTTT-C14": 0.18919
  },
  "scores": {
   "P3HT": 0.12796,
   "PBTTT-C12": 0.36929,
   "PEDOT": 0.04484,
   "P3DDT": 0.21327,
   "PSS": 0.07175,
   "PANI": 0.06075,
   "PTV": 0.06573,
   "PDPP3T-2HD": 0.77512,
   "PDPPene-2OD": 0.84071,
   "PBTTT-C14": 0.40741
  }
 },
 {
  "key": "material:dpp:pdppene-2od",
  "name": "PDPPene-2OD",
  "aliases": [
   "PDPPene",
   "PDPP-ene"
  ],
  "description": "PDPP-ene (N,N'-bis(2-octyldodecyl), E-vinylene)",
  "art": "ref-material-dpp-pdppene-2od",
  "smiles": "O=C1N(CC(CCCCCCCCCC)CCCCCCCC)C(c3ccc(-c4ccc(/C=C/c5ccc([*])s5)s4)s3)=C2C(=O)N(CC(CCCCCCCCCC)CCCCCCCC)C(c6ccc([*])s6)=C12",
  "kind": "material",
  "review": "verified",
  "scopeRules": [
   {
    "aliases": [
     "pdppene",
     "pdpp-ene"
    ],
    "dois": [
     "10.1002/aelm.202000249"
    ]
   }
  ],
  "core": "*c1ccc(/C=C/c2ccc(-c3ccc(C4=C5C(=O)NC(c6ccc(*)s6)=C5C(=O)N4)s3)s2)s1",
  "chains": [
   20,
   20
  ],
  "coreArt": "ref-material-dpp-pdppene-2od-core",
  "coreScores": {
   "P3HT": 0.18182,
   "PBTTT-C12": 0.2,
   "P3DDT": 0.18182,
   "PDPP3T-2HD": 0.76768,
   "PDPPTT-2OD": 0.67273,
   "PBTTT-C14": 0.2
  },
  "ringScores": {
   "P3HT": 0.07609,
   "PBTTT-C12": 0.16949,
   "PEDOT": 0.05714,
   "P3DDT": 0.07609,
   "PSS": 0.1087,
   "PANI": 0.1087,
   "PTV": 0.17857,
   "PDPP3T-2HD": 0.8,
   "PDPPTT-2OD": 0.6875,
   "PBTTT-C14": 0.16949
  },
  "scores": {
   "P3HT": 0.11111,
   "PBTTT-C12": 0.34646,
   "PEDOT": 0.04255,
   "P3DDT": 0.19111,
   "PSS": 0.06809,
   "PANI": 0.05752,
   "PTV": 0.09633,
   "PDPP3T-2HD": 0.7814,
   "PDPPTT-2OD": 0.84071,
   "PBTTT-C14": 0.38281
  }
 },
 {
  "key": "material:model:pbttt-c14",
  "name": "PBTTT-C14",
  "aliases": [],
  "description": "PBTTT-C14 (modelled from C12, unverified)",
  "art": "ref-material-model-pbttt-c14",
  "smiles": "[*]c1c(CCCCCCCCCCCCCC)csc1c2sc3ccsc3c2c2scc(CCCCCCCCCCCCCC)c2[*]",
  "kind": "material",
  "review": "modelled_unverified",
  "core": "*c1ccsc1-c1sc2ccsc2c1-c1sccc1*",
  "chains": [
   14,
   14
  ],
  "coreArt": "ref-material-model-pbttt-c14-core",
  "coreScores": {
   "P3HT": 0.18462,
   "PBTTT-C12": 1.0,
   "P3DDT": 0.18462,
   "PDPP3T-2HD": 0.22727,
   "PDPPTT-2OD": 0.23077,
   "PDPPene-2OD": 0.2
  },
  "ringScores": {
   "P3HT": 0.1129,
   "PBTTT-C12": 1.0,
   "PEDOT": 0.08,
   "P3DDT": 0.1129,
   "PSS": 0.10769,
   "PANI": 0.10769,
   "PTV": 0.1129,
   "PDPP3T-2HD": 0.18269,
   "PDPPTT-2OD": 0.18919,
   "PDPPene-2OD": 0.16949
  },
  "scores": {
   "P3HT": 0.18919,
   "PBTTT-C12": 0.91429,
   "PEDOT": 0.06211,
   "P3DDT": 0.31081,
   "PSS": 0.05988,
   "PANI": 0.06452,
   "PTV": 0.06452,
   "PDPP3T-2HD": 0.36726,
   "PDPPTT-2OD": 0.40741,
   "PDPPene-2OD": 0.38281
  }
 }
];
if(typeof module!=="undefined")module.exports=catalog;
