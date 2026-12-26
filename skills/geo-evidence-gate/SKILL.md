---
name: geo-evidence-gate
description: Fail-closed spatial distance evidence triage for agents using GeoJSON or explicitly described projected coordinates.
---
# Spatial distance evidence gate
This original teaching policy is deliberately narrower than a GIS engine. It gates requests for a distance in metres and never claims survey precision. First retrieve the rule matching the proposed operation, then examine independent input metadata. Unknown facts warrant HOLD, not guessed CRS or coordinates.

## Axis rule GEO-AXIS-01
A standard GeoJSON position is expressed as longitude then latitude, in decimal degrees. A generic EPSG:4326 interface may expose authority-axis order instead. Never infer ordering because values are in range: both permutations can be numerically plausible. Require the actual input interface declaration and normalize to longitude/latitude before geodesic processing. Reject mismatched format/order, non-finite coordinates and out-of-range normalized degree values. Do not silently swap. Reference: RFC 7946 §§3.1.1, 4 (https://www.rfc-editor.org/rfc/rfc7946.html); PROJ FAQ, axis ordering (https://proj.org/en/stable/faq.html#why-is-the-axis-ordering-in-proj-not-consistent).

## Unit rule GEO-UNIT-02
For a metre distance, do not use planar Euclidean arithmetic on angular coordinates, or take planar Web Mercator metres as ground distance. For documented WGS84 geographic points choose an ellipsoidal geodesic engine. If projected coordinates are used, require identical explicit CRS, metre units, documented area of use and distortion/error suitability; otherwise HOLD. Merely assigning metadata is not a transformation. Reference: PostGIS ST_Distance description and examples (https://postgis.net/docs/ST_Distance.html); PROJ FAQ, geodesic calculations (https://proj.org/en/stable/faq.html#how-do-i-calculate-distances-directions-on-the-surface-of-the-earth).

## Provenance rule GEO-PROV-03
A coordinate reference tag is insufficient unless origin and any transformation are documented. Missing datum/axis, unknown provenance, unsupported CRS, or undocumented suitability of the projected area must HOLD. A known degree interface may be approved for *routing* to a geodesic engine, not certified for any required survey error tolerance. For this compact demonstration, only GeoJSON/WGS84 and explicitly declared EPSG:4326 degree input and UTM-zone metre input are supported. A review gate can return READY_FOR_GEODESIC or READY_FOR_PROJECTED as a routing choice, not a validated distance. Use separate numeric tests and real survey quality control for actual accuracy.
