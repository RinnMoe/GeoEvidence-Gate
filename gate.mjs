const isPair = x => Array.isArray(x)&&x.length===2&&x.every(Number.isFinite);
export function gate(a,b,operation){
  const hold=(rule,reason)=>({decision:'HOLD',rule,reason});
  if(!a||!b||!isPair(a.xy)||!isPair(b.xy))return hold('GEO-AXIS-01','invalid pair');
  if(!a.provenance||!b.provenance||a.crs!==b.crs)return hold('GEO-PROV-03','missing provenance or CRS mismatch');
  if(a.crs==='EPSG:4326'){
    for(const p of [a,b]){
      if(p.units!=='degree')return hold('GEO-UNIT-02','angular unit required');
      if(!['lonlat','latlon'].includes(p.axis)|| (p.format==='GeoJSON'&&p.axis!=='lonlat'))return hold('GEO-AXIS-01','axis unknown or incompatible');
      const [lon,lat]=p.axis==='lonlat'?p.xy:[p.xy[1],p.xy[0]];
      if(Math.abs(lon)>180||Math.abs(lat)>90)return hold('GEO-AXIS-01','degree range');
    }
    if(operation!=='ellipsoidal-geodesic')return hold('GEO-UNIT-02','never planar degrees');
    return {decision:'READY_FOR_GEODESIC',rule:'GEO-UNIT-02'};
  }
  if(!/^EPSG:32[67](0[1-9]|[1-5][0-9]|60)$/.test(a.crs||''))return hold('GEO-PROV-03','unsupported projection');
  if([a,b].some(p=>p.format==='GeoJSON'||p.axis!=='eastnorth'||p.units!=='m'))return hold('GEO-AXIS-01','projected metadata inconsistent');
  if([a,b].some(p=>p.areaVerified!==true||p.distortionVerified!==true))return hold('GEO-PROV-03','area or accuracy suitability unknown');
  if(operation!=='projected-planar')return hold('GEO-UNIT-02','unsupported operation');
  return {decision:'READY_FOR_PROJECTED',rule:'GEO-PROV-03'};
}
