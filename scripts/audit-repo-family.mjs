// Validate the source inventory and canonical topology; never read or emit secret values.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const inventory=JSON.parse(readFileSync(new URL('../repo-family.inventory.json',import.meta.url),'utf8'));
const topology=JSON.parse(readFileSync(new URL('../network.manifest.json',import.meta.url),'utf8'));
const repos=inventory.repositories;
assert.equal(topology.runtimeNodeCount,2);
assert.equal(new Set(repos.map(r=>r.repository)).size,repos.length);
const runtime=repos.filter(r=>r.role==='canonical-runtime');
assert.deepEqual(Object.fromEntries(runtime.map(r=>[r.canonicalOrigin,r.repository])),{
 'https://api.qrv.network':'ohi-stack/qrv-api',
 'https://qrv.network':'ohi-stack/qrv-node'
});
for(const repo of repos){
 assert.match(repo.revision,/^[0-9a-f]{40}$/);
 assert.match(repo.tree,/^[0-9a-f]{40}$/);
 assert.equal(repo.files.length,repo.trackedFileCount);
 assert.equal(new Set(repo.files.map(f=>f.path)).size,repo.files.length);
 for(const file of repo.files){assert.match(file.blob,/^[0-9a-f]{40}$/);assert.ok(file.path&&!file.path.startsWith('/')&&!file.path.split('/').includes('..'));}
 if(repo.role!=='canonical-runtime')assert.equal(repo.canonicalOrigin,null);
}
console.log(JSON.stringify({scope:inventory.scope,repositoryCount:repos.length,trackedFiles:repos.reduce((n,r)=>n+r.trackedFileCount,0),runtimeNodes:runtime.map(r=>({repository:r.repository,origin:r.canonicalOrigin,revision:r.revision})),archiveImports:inventory.archiveImports,note:'Source snapshot only; does not certify deployments, credentials, database or verification results.'},null,2));
