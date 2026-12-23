// Cheaper drawing that looks the same: soft shadows from 5 lookups instead of 17, and big meshes cut into pieces so the parts behind you are skipped.
import { join } from './joined.js';
import * as THREE from 'three';
{
  const C = THREE.ShaderChunk, s = C.shadowmap_pars_fragment, a = s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'), b = s.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )', a);
  if (a > 0 && b > a) C.shadowmap_pars_fragment = s.slice(0, a) + `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize; float an = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853; vec2 r1 = vec2( cos( an ), sin( an ) ) * texelSize * 1.25, r2 = vec2( - r1.y, r1.x );
			shadow = ( texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) + texture2DCompare( shadowMap, shadowCoord.xy + r1, shadowCoord.z ) + texture2DCompare( shadowMap, shadowCoord.xy - r1, shadowCoord.z ) + texture2DCompare( shadowMap, shadowCoord.xy + r2, shadowCoord.z ) + texture2DCompare( shadowMap, shadowCoord.xy - r2, shadowCoord.z ) ) * 0.2;
		` + s.slice(b);
}
// same vertices, one index list per map square
export function split(mesh, cell) {
  const g = mesh.geometry, P = g.attributes.position.array, I = g.index ? g.index.array : null, n = I ? I.length : g.attributes.position.count, by = new Map(), out = new THREE.Group(), v = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) { const a = I ? I[i] : i, b = I ? I[i + 1] : i + 1, c = I ? I[i + 2] : i + 2, k = Math.floor((P[a * 3] + P[b * 3] + P[c * 3]) / 3 / cell) * 1000 + Math.floor((P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]) / 3 / cell); let l = by.get(k); if (!l) by.set(k, l = []); l.push(a, b, c); }
  for (const l of by.values()) { const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new THREE.BufferAttribute(new Uint32Array(l), 1)); const x = new THREE.Box3(); for (const i of l) x.expandByPoint(v.fromArray(P, i * 3)); q.boundingBox = x; q.boundingSphere = x.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(q, mesh.material); m.castShadow = mesh.castShadow; m.receiveShadow = mesh.receiveShadow; m.renderOrder = mesh.renderOrder; m.matrixAutoUpdate = false; out.add(m); }
  return join(out);
}
// Night vision: an exposure above 50 switches the last color step to an amplified green picture with a little noise. Nothing else has to change, and it costs almost nothing.
{ const C = THREE.ShaderChunk, a = 'vec3 ACESFilmicToneMapping( vec3 color ) {'; C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace(a, a + `
	if ( toneMappingExposure > 50.0 ) { float l = dot( color, vec3( 0.34, 0.5, 0.16 ) ) * ( toneMappingExposure - 100.0 ); l = 1.0 - exp( - l * 1.5 ); float n = fract( sin( dot( floor( gl_FragCoord.xy ), vec2( 12.9898, 78.233 ) ) + fract( toneMappingExposure * 50.0 ) * 91.7 ) * 43758.5453 ); l = max( 0.0, l + ( n - 0.5 ) * 0.045 ); return vec3( l * l * 0.42 + l * 0.04, l * 0.86 + 0.012, l * l * 0.36 + l * 0.12 ); }`); }
