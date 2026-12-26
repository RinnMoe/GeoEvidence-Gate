import test from 'node:test';
import assert from 'node:assert/strict';
import {gate} from './gate.mjs';
const a={xy:[22,44],crs:'EPSG:4326',units:'degree',axis:'lonlat',format:'GeoJSON',provenance:'synthetic'};
const b={...a,xy:[23,45]};
const u={xy:[500000,4000000],crs:'EPSG:32635',units:'m',axis:'eastnorth',provenance:'synthetic',areaVerified:true,distortionVerified:true};
const v={...u,xy:[500300,4000400]};
const cases=[
['valid angular route',a,b,'ellipsoidal-geodesic','READY_FOR_GEODESIC'],
['degrees planar',a,b,'projected-planar','HOLD'],
['wrong GeoJSON order',{...a,axis:'latlon'},b,'ellipsoidal-geodesic','HOLD'],
['ambiguous axis',{...a,axis:undefined},b,'ellipsoidal-geodesic','HOLD'],
['latitude range',{...a,xy:[30,120]},b,'ellipsoidal-geodesic','HOLD'],
['NaN',{...a,xy:[NaN,1]},b,'ellipsoidal-geodesic','HOLD'],
['authority axis',{...a,format:'CSV',axis:'latlon',xy:[44,22]},b,'ellipsoidal-geodesic','READY_FOR_GEODESIC'],
['untagged provenance',{...a,provenance:null},b,'ellipsoidal-geodesic','HOLD'],
['CRS mismatch',a,u,'projected-planar','HOLD'],
['UTM qualified',u,v,'projected-planar','READY_FOR_PROJECTED'],
['UTM unknown distortion',{...u,distortionVerified:false},v,'projected-planar','HOLD'],
['UTM wrong units',{...u,units:'degree'},v,'projected-planar','HOLD'],
['Web Mercator',{...u,crs:'EPSG:3857'},{...v,crs:'EPSG:3857'},'projected-planar','HOLD'],
['UTM carried as GeoJSON',{...u,format:'GeoJSON'},v,'projected-planar','HOLD']
];
for(const [name,x,y,op,expected] of cases)test(name,()=>assert.equal(gate(x,y,op).decision,expected));
