import { readFileSync, writeFileSync } from 'fs';
import { glob } from 'glob';
import { join } from 'path';

const tagMap = {
	// Global
	'global/Protocol.svelte': 'maplibre-protocol',
	// Map
	'map/MapLibre.svelte': 'maplibre-map',
	'map/Sky.svelte': 'maplibre-sky',
	'map/Light.svelte': 'maplibre-light',
	'map/Projection.svelte': 'maplibre-projection',
	'map/Terrain.svelte': 'maplibre-terrain',
	'map/Image.svelte': 'maplibre-image',
	'map/Sprite.svelte': 'maplibre-sprite',
	// Sources
	'sources/VectorTileSource.svelte': 'maplibre-vector-tile-source',
	'sources/RasterTileSource.svelte': 'maplibre-raster-tile-source',
	'sources/RasterDEMTileSource.svelte': 'maplibre-raster-dem-tile-source',
	'sources/GeoJSONSource.svelte': 'maplibre-geojson-source',
	'sources/ImageSource.svelte': 'maplibre-image-source',
	'sources/VideoSource.svelte': 'maplibre-video-source',
	'sources/CanvasSource.svelte': 'maplibre-canvas-source',
	'sources/RawSource.svelte': 'maplibre-raw-source',
	'sources/FeatureState.svelte': 'maplibre-feature-state',
	// Layers
	'layers/FillLayer.svelte': 'maplibre-fill-layer',
	'layers/LineLayer.svelte': 'maplibre-line-layer',
	'layers/CircleLayer.svelte': 'maplibre-circle-layer',
	'layers/FillExtrusionLayer.svelte': 'maplibre-fill-extrusion-layer',
	'layers/SymbolLayer.svelte': 'maplibre-symbol-layer',
	'layers/HeatmapLayer.svelte': 'maplibre-heatmap-layer',
	'layers/RasterLayer.svelte': 'maplibre-raster-layer',
	'layers/HillshadeLayer.svelte': 'maplibre-hillshade-layer',
	'layers/ColorReliefLayer.svelte': 'maplibre-color-relief-layer',
	'layers/BackgroundLayer.svelte': 'maplibre-background-layer',
	'layers/RawLayer.svelte': 'maplibre-raw-layer',
	'layers/CustomLayer.svelte': 'maplibre-custom-layer',
	// Markers
	'markers/Marker.svelte': 'maplibre-marker',
	'markers/Popup.svelte': 'maplibre-popup',
	// Controls
	'controls/AttributionControl.svelte': 'maplibre-attribution-control',
	'controls/GeolocateControl.svelte': 'maplibre-geolocate-control',
	'controls/GlobeControl.svelte': 'maplibre-globe-control',
	'controls/NavigationControl.svelte': 'maplibre-navigation-control',
	'controls/FullScreenControl.svelte': 'maplibre-fullscreen-control',
	'controls/TerrainControl.svelte': 'maplibre-terrain-control',
	'controls/ScaleControl.svelte': 'maplibre-scale-control',
	'controls/LogoControl.svelte': 'maplibre-logo-control',
	'controls/CustomControl.svelte': 'maplibre-custom-control',
	'controls/Hash.svelte': 'maplibre-hash',
	// Utilities
	'utilities/ImageLoader.svelte': 'maplibre-image-loader',
	'utilities/QuerySourceFeatures.svelte': 'maplibre-query-source-features',
	'utilities/QueryRenderedFeatures.svelte': 'maplibre-query-rendered-features'
};

const libDir = join(process.cwd(), 'src/lib');
const files = glob.sync('**/*.svelte', { cwd: libDir });

for (const file of files) {
	const filePath = join(libDir, file);
	const content = readFileSync(filePath, 'utf-8');
	
	// Skip if already has svelte:options
	if (content.includes('<svelte:options')) {
		console.log(`Skipping ${file} - already has svelte:options`);
		continue;
	}
	
	const tagName = tagMap[file];
	if (!tagName) {
		console.log(`Warning: No tag name mapped for ${file}`);
		continue;
	}
	
	// Add svelte:options at the very beginning
	const newContent = `<svelte:options customElement="${tagName}" />\n${content}`;
	writeFileSync(filePath, newContent, 'utf-8');
	console.log(`Added custom element tag to ${file}: ${tagName}`);
}

console.log('Done!');


