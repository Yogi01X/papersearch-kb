// Build a small offline evidence registry. Keep source text and local file paths out of the plugin.
const fs=require("node:fs");
const base="../paper-workbench/data/curation/";
const records=require(base+"dpp_literature_records.json").records;
const pairing=require(base+"dpp_condition_pairings.json").observations;
const rows=records.map(r=>{
 const a=r.source_anchor;
 const doi=r.source.doi[0].toLowerCase();
 const locator=[a.printed_page&&"Printed p. "+a.printed_page,a.table_id,a.figure_id,a.panel].filter(Boolean).join(" · ");
 const observations=r.observations.map(o=>{
   const found=pairing.filter(p=>p.source_doi===doi&&p.property_id===o.property_id&&p.expected_value===o.value);
   if(found.length>1)throw Error("Ambiguous condition "+r.record_id);
   const p=found[0];
   return {property:o.property_id,value:o.value,uncertainty:o.uncertainty,raw:o.value_raw,unit:o.unit,
     temperature:o.temperature_raw,method:o.method_raw,basis:o.value_basis,conditionId:p?.sample_condition_id,
     pairing:p?.pairing_status||"not_assessed",role:p?.value_role};
 });
 return {id:r.record_id,material:r.material,doi,locator,condition:r.condition,type:r.dataset_type,observations};
});
if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error("Duplicate source IDs");
fs.writeFileSync("addon/curated.js","const curatedRows="+JSON.stringify(rows,null,1)+";\nif(typeof module!=='undefined')module.exports=curatedRows;\n");
