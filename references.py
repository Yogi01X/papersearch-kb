"""Regenerate reference SVGs and similarities from Paper Workbench, using RDKit."""
import json
from pathlib import Path
from rdkit import Chem, DataStructs, rdBase
from rdkit.Chem import rdFingerprintGenerator
from rdkit.Chem.Draw import rdMolDraw2D
root = Path(__file__).resolve().parent
source = root.parent / 'paper-workbench/data/curation/structures.json'
data = json.loads(source.read_text(encoding='utf8'))
labels = {
 'poly:p3ht':'P3HT|rr-P3HT|poly(3-hexylthiophene)',
 'material:horates:pbttt':'PBTTT-C12',
 'material:model:pbttt-c14':'PBTTT-C14',
 'material:horates:pedot':'PEDOT|poly(3,4-ethylenedioxythiophene)|PEDOT:PSS|PEDOT/PSS|PEDOT-PSS',
 'material:horates:rr-p3ddt-sc-swnt':'P3DDT|poly(3-dodecylthiophene)',
 'material:curated:pss':'PSS|polystyrene sulfonic acid',
 'material:horates:pani':'PANI|polyaniline',
 'material:curated:ptv':'PTV',
 'material:dpp:pdpp3t-2hd':'PDPP3T-2HD|PDPP3T|PDPP-3T|DPP3T',
 'material:dpp:pdpptt-2od':'PDPPTT-2OD|PDPPTT|PDPP-TT|DPPDTT|DPP-DTT|DPPTTT',
 'material:dpp:pdppene-2od':'PDPPene-2OD|PDPPene|PDPP-ene',
 **{'dopant:'+key:value for key,value in {
 'fecl3':'FeCl3|iron(III) chloride','f4tcnq':'F4TCNQ|F4-TCNQ','f6tcnnq':'F6TCNNQ|F6-TCNNQ',
 'magic-blue':'Magic Blue','tfsi':'TFSI','tdae':'TDAE','bcf':'BCF|tris(pentafluorophenyl)borane',
 'nitric-acid':'Nitric acid|HNO3','sulfuric-acid':'Sulfuric acid|H2SO4','aps':'Ammonium persulfate|Ammonium peroxodisulfate',
 'tbaf':'TBAF','dmso':'DMSO|dimethyl sulfoxide','pvp':'PVP','tmhq':'TMHQ|tetramethylhydroquinone',
 'nopf6':'NOPF6','ticl4':'TiCl4','aucl3':'AuCl3','tos':'Tosylate','benzyl-viologen':'Benzyl viologen'
 }.items()}
}
parent=next(x for x in data['structures'] if x['entity_id']=='material:horates:pbttt')
assert parent['smiles'].count('('+'C'*12+')')==2
data['structures'].append(dict(parent,entity_id='material:model:pbttt-c14',
    canonical_name='PBTTT-C14 (modelled from C12, unverified)',
    smiles=parent['smiles'].replace('('+'C'*12+')','('+'C'*14+')'),
    review_status='modelled_unverified'))
entries=[]
ring=[]
cores=[]
fps=[]
def alkyl_core(mol):
    """Remove only pendant acyclic saturated alkyl groups bonded to a ring."""
    if sum(a.GetAtomicNum()==0 for a in mol.GetAtoms())!=2:
        return None,[]
    remove=set()
    chains=[]
    for anchor in mol.GetAtoms():
        if not anchor.IsInRing(): continue
        for first in anchor.GetNeighbors():
            if first.IsInRing(): continue
            stack=[first]
            group=set()
            while stack:
                atom=stack.pop()
                idx=atom.GetIdx()
                if idx in group: continue
                if atom.IsInRing() or atom.GetAtomicNum()!=6 or atom.GetHybridization()!=Chem.HybridizationType.SP3:
                    break
                group.add(idx)
                stack.extend(n for n in atom.GetNeighbors() if n.GetIdx()!=anchor.GetIdx())
            else:
                if len(group)>=2:
                    remove.update(group)
                    chains.append(len(group))
    if not remove: return None,[]
    rw=Chem.RWMol(mol)
    for idx in sorted(remove,reverse=True): rw.RemoveAtom(idx)
    core=rw.GetMol()
    Chem.SanitizeMol(core)
    assert len(Chem.GetMolFrags(core))==1
    return core,chains
gen=rdFingerprintGenerator.GetMorganGenerator(radius=2,includeChirality=True)
for x in data['structures']:
    key=x['entity_id']
    if key not in labels or x['review_status']=='rejected': continue
    mol=Chem.MolFromSmiles(x['smiles'])
    assert mol, key
    fps.append(gen.GetSparseCountFingerprint(mol))
    core,chains=alkyl_core(mol)
    cores.append(gen.GetSparseCountFingerprint(core) if core else None)
    centers=[a.GetIdx() for a in mol.GetAtoms() if a.IsInRing()]
    ring.append(gen.GetSparseCountFingerprint(mol,fromAtoms=centers) if centers and x['kind']=='material' else None)
    name,*aliases=labels[key].split('|')
    art='ref-'+key.replace(':','-')
    drawer=rdMolDraw2D.MolDraw2DSVG(640,300)
    drawer.drawOptions().padding=0.07
    drawer.DrawMolecule(mol)
    drawer.FinishDrawing()
    (root/'addon/art'/(art+'.svg')).write_text(drawer.GetDrawingText(),encoding='utf8')
    entries.append(dict(key=key,name=name,aliases=aliases,description=x['canonical_name'],
                        art=art,smiles=x['smiles'],kind=x['kind'],review=x['review_status']))
    if x.get('source_scope',{}).get('mode')=='name_and_doi_allowlist':
        entries[-1]['scopeRules']=x['source_scope']['rules']
    if core:
        entries[-1].update(core=Chem.MolToSmiles(core),chains=chains,coreArt=art+'-core')
        drawer=rdMolDraw2D.MolDraw2DSVG(640,300)
        drawer.DrawMolecule(core)
        drawer.FinishDrawing()
        (root/'addon/art'/(art+'-core.svg')).write_text(drawer.GetDrawingText(),encoding='utf8')
for i,row in enumerate(entries):
    if cores[i] is not None:
        row['coreScores']={r['name']:round(DataStructs.TanimotoSimilarity(cores[i],cores[j]),5)
                           for j,r in enumerate(entries) if i!=j and cores[j] is not None}
    if ring[i] is not None:
        row['ringScores']={r['name']:round(DataStructs.TanimotoSimilarity(ring[i],ring[j]),5)
                           for j,r in enumerate(entries) if i!=j and ring[j] is not None}
    row['scores']={r['name']:round(DataStructs.TanimotoSimilarity(fps[i],fps[j]),5)
                   for j,r in enumerate(entries) if i!=j and r['kind']==row['kind']}
assert len(entries)==len(labels)
(root/'addon/catalog.js').write_text('// RDKit '+rdBase.rdkitVersion+' | Morgan radius 2, sparse counts, chirality\nconst catalog='+
 json.dumps(entries,indent=1)+';\nif(typeof module!=="undefined")module.exports=catalog;\n',encoding='utf8')

