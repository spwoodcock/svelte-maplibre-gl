// Main entry point for webcomponent-maplibre-gl
// This file registers all components as custom elements

// Import all components
import Protocol from './lib/global/Protocol.svelte';
import MapLibre from './lib/map/MapLibre.svelte';
import Sky from './lib/map/Sky.svelte';
import Light from './lib/map/Light.svelte';
import Projection from './lib/map/Projection.svelte';
import Terrain from './lib/map/Terrain.svelte';
import Image from './lib/map/Image.svelte';
import Sprite from './lib/map/Sprite.svelte';

// Sources
import VectorTileSource from './lib/sources/VectorTileSource.svelte';
import RasterTileSource from './lib/sources/RasterTileSource.svelte';
import RasterDEMTileSource from './lib/sources/RasterDEMTileSource.svelte';
import GeoJSONSource from './lib/sources/GeoJSONSource.svelte';
import ImageSource from './lib/sources/ImageSource.svelte';
import VideoSource from './lib/sources/VideoSource.svelte';
import CanvasSource from './lib/sources/CanvasSource.svelte';
import RawSource from './lib/sources/RawSource.svelte';
import FeatureState from './lib/sources/FeatureState.svelte';

// Layers
import FillLayer from './lib/layers/FillLayer.svelte';
import LineLayer from './lib/layers/LineLayer.svelte';
import CircleLayer from './lib/layers/CircleLayer.svelte';
import FillExtrusionLayer from './lib/layers/FillExtrusionLayer.svelte';
import SymbolLayer from './lib/layers/SymbolLayer.svelte';
import HeatmapLayer from './lib/layers/HeatmapLayer.svelte';
import RasterLayer from './lib/layers/RasterLayer.svelte';
import HillshadeLayer from './lib/layers/HillshadeLayer.svelte';
import ColorReliefLayer from './lib/layers/ColorReliefLayer.svelte';
import BackgroundLayer from './lib/layers/BackgroundLayer.svelte';
import RawLayer from './lib/layers/RawLayer.svelte';
import CustomLayer from './lib/layers/CustomLayer.svelte';

// Markers
import Marker from './lib/markers/Marker.svelte';
import Popup from './lib/markers/Popup.svelte';

// Controls
import AttributionControl from './lib/controls/AttributionControl.svelte';
import GeolocateControl from './lib/controls/GeolocateControl.svelte';
import GlobeControl from './lib/controls/GlobeControl.svelte';
import NavigationControl from './lib/controls/NavigationControl.svelte';
import FullScreenControl from './lib/controls/FullScreenControl.svelte';
import TerrainControl from './lib/controls/TerrainControl.svelte';
import ScaleControl from './lib/controls/ScaleControl.svelte';
import LogoControl from './lib/controls/LogoControl.svelte';
import CustomControl from './lib/controls/CustomControl.svelte';
import Hash from './lib/controls/Hash.svelte';

// Utilities
import ImageLoader from './lib/utilities/ImageLoader.svelte';
import QuerySourceFeatures from './lib/utilities/QuerySourceFeatures.svelte';
import QueryRenderedFeatures from './lib/utilities/QueryRenderedFeatures.svelte';

// Re-export contexts for programmatic access
export { getMapContext, getSourceContext, getMarkerContext } from './lib/contexts.svelte.js';

// Register all components as custom elements
// Components are automatically registered when imported with customElement: true
// But we need to ensure they're all loaded

// Export all components for tree-shaking support
export {
	Protocol,
	MapLibre,
	Sky,
	Light,
	Projection,
	Terrain,
	Image,
	Sprite,
	VectorTileSource,
	RasterTileSource,
	RasterDEMTileSource,
	GeoJSONSource,
	ImageSource,
	VideoSource,
	CanvasSource,
	RawSource,
	FeatureState,
	FillLayer,
	LineLayer,
	CircleLayer,
	FillExtrusionLayer,
	SymbolLayer,
	HeatmapLayer,
	RasterLayer,
	HillshadeLayer,
	ColorReliefLayer,
	BackgroundLayer,
	RawLayer,
	CustomLayer,
	Marker,
	Popup,
	AttributionControl,
	GeolocateControl,
	GlobeControl,
	NavigationControl,
	FullScreenControl,
	TerrainControl,
	ScaleControl,
	LogoControl,
	CustomControl,
	Hash,
	ImageLoader,
	QuerySourceFeatures,
	QueryRenderedFeatures
};


