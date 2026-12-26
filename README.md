# GeoEvidence Gate — private submission candidate
A compact original Lane 3 pack for reviewing requests for metre distances before an AI assistant chooses a GIS calculation method. Synthetic points only; no surveying, private datasets, measured accuracy, or actual geodesic evaluation claimed. Source documentation is paraphrased with direct links inside SKILL.md. Original code and text proposed under Apache-2.0 subject to the entrant's authorization. Test with Node 22+ using `node --test gate.test.mjs`.
Knolo receipts will attest retrieval integrity, not factual correctness or survey accuracy. Do not submit before owner authorizes public release and accepts license; award is competitive, not guaranteed.

## Evidence and replay
- Node test result: all 14 synthetic decision cases passed.
- The image was built by official Box 0.1.4, CLI 6.2.13 and MCP 0.2.6 with an isolated synthetic HOME, only the skill directory, empty managed skills and no transcript or memory inputs. The export reported no findings. Verify output is in evidence/image-verify.json.
- Image SHA-256: f193e22e4087bc5c5546a75b05b2b8543e673280682aa23928f09dae1d4d87a7; state root sha256-aa34c6680bff50258b08619d6d9261deda1f1cb247b87c28599a24e5cb628222.
- Three live stdio searches produced first hits GEO-AXIS-01, GEO-UNIT-02 and GEO-PROV-03, logged in evidence/mcp-query-3/4/5.json. All three caller-redacted receipt bundles passed official replay verification and citation; output is under evidence/receipts. No model calls were used for these queries.
- Reproduce checks: with Node 22+ run (cd runtime && npm ci --ignore-scripts --no-audit --no-fund), then bash replay.sh. The second command runs the synthetic checks and official local verification/citation; no registry publish, API key, or model service is used. For rebuilding or asking the server, follow the official pack-share-mount and receipt-bundle guides.
- A verified receipt confirms which rule the image returned and authorization replay, not that the rule or an actual survey is correct. The gate does not compute or validate real-world distances; the provenance and projection suitability flags must be established externally.

## References and provenance
Facts originally paraphrased from RFC 7946, PROJ's axis order/geodesic FAQ, and the PostGIS ST_Distance documentation linked in the skill. No third-party source text or code is copied. All coordinates, cases, policy text and reference code are synthetic/original. The image contains only the skill. The official runtime is represented by a locked dependency list and is not bundled. No private data or transcripts are included.
AI disclosure: OpenAI Dot designed, authored, built and tested this candidate. A natural-person entrant must authorize publication and confirm rights before submission. The draft Apache-2.0 license is provided for review, not yet offered publicly.
