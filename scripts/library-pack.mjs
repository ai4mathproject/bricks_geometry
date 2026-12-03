// Compile with the exact 32-bit Lean used by the game; a native .olean has a different ABI.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFile,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {gzipSync,gunzipSync} from 'node:zlib';
import {runtimeAssets,mirrorCommit} from 'lean4bricks/runtime/asset-manifest.mjs';

const hash=data=>createHash('sha256').update(data).digest('hex');
export async function installGeometryModule(root,engine,site) {
  const scratch=await mkdtemp(join(tmpdir(),'euclid-game-compiler-'));
  const assets=join(site,'engine/assets');
  try {
    await copyFile(join(assets,'lean.js'),join(scratch,'lean.cjs'));
    await writeFile(join(scratch,'lean.wasm'),gunzipSync(await readFile(join(assets,'lean.wasm.gz'))));
    await copyFile(join(root,'lean/EuclidGeometry.lean'),join(scratch,'EuclidGeometry.lean'));
    execFileSync(process.execPath,[join(engine,'scripts/build-packs.mjs'),'--compile',scratch,'EuclidGeometry'],{stdio:'inherit'});
    const entries=[],chunks=[];
    let offset=0;
    for(const suffix of ['.olean','.ir','.ir.sig']){
      const path='EuclidGeometry'+suffix,bytes=await readFile(join(scratch,path));
      entries.push({path,offset,bytes:bytes.length});chunks.push(bytes);offset+=bytes.length;
    }
    const packed=gzipSync(Buffer.concat(chunks)),file='euclid-geometry.pack';
    const manifest=JSON.parse(await readFile(join(assets,'core-layer.json'),'utf8'));
    manifest.packs.push({file,bytes:offset,compressedBytes:packed.length,entries});
    manifest.files.push(...entries.map(e=>e.path));
    manifest.baseModules.push('EuclidGeometry');
    manifest.modules++;manifest.bytes+=offset;manifest.compressedBytes+=packed.length;
    const layer=JSON.stringify(manifest);
    await writeFile(join(assets,'core-lib',file),packed);
    await writeFile(join(assets,'core-layer.json'),layer);
    const pinned=runtimeAssets.filter(a=>a.path!=='core-layer.json').concat(
      {path:'core-layer.json',bytes:Buffer.byteLength(layer),sha256:hash(layer)},
      {path:'core-lib/'+file,bytes:packed.length,sha256:hash(packed)});
    const module='export const mirrorCommit='+JSON.stringify(mirrorCommit)+';\n'+
      'export const runtimeAssets='+JSON.stringify(pinned)+';\n'+
      'export const [glueAsset,wasmAsset]=runtimeAssets;\n'+
      "export const layerAsset=runtimeAssets.find(a=>a.path==='core-layer.json');\n"+
      "export const packAssets=runtimeAssets.filter(a=>a.path.startsWith('core-lib/'));\n"+
      'const libraryBytes=packAssets.reduce((n,a)=>n+a.bytes,layerAsset.bytes);\n'+
      'export const runtimeTotals={wasmBytes:wasmAsset.bytes,libraryBytes,totalBytes:wasmAsset.bytes+libraryBytes};\n';
    await writeFile(join(site,'engine/runtime/asset-manifest.mjs'),module);
  } finally {await rm(scratch,{recursive:true,force:true});}
}
