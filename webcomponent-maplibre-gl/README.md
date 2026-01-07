# webcomponent-maplibre-gl

MapLibre GL Web Components built with Svelte. This library exports all `svelte-maplibre-gl` components as custom elements that can be used in pure HTML/HTMX applications.

## Installation

```bash
npm install webcomponent-maplibre-gl maplibre-gl
```

## Usage

### Basic Example

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.css" />
  <script type="module">
    import 'webcomponent-maplibre-gl';
  </script>
</head>
<body>
  <maplibre-map
    style="width: 100%; height: 400px;"
    style="https://demotiles.maplibre.org/style.json"
    center="[0, 0]"
    zoom="2"
  >
    <maplibre-vector-tile-source id="osm" url="https://demotiles.maplibre.org/tiles/tiles.json">
      <maplibre-fill-layer id="water" source="osm" source-layer="water" />
    </maplibre-vector-tile-source>
  </maplibre-map>
</body>
</html>
```

### With HTMX

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/htmx.org@1"></script>
  <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.css" />
  <script type="module">
    import 'webcomponent-maplibre-gl';
  </script>
</head>
<body>
  <div hx-get="/map-content" hx-trigger="load">
    <maplibre-map
      style="width: 100%; height: 400px;"
      access-token="your-token"
      style="https://demotiles.maplibre.org/style.json"
    />
  </div>
</body>
</html>
```

## Available Components

### Map Components
- `<maplibre-map>` - Main map component
- `<maplibre-sky>` - Sky layer
- `<maplibre-light>` - Light configuration
- `<maplibre-projection>` - Map projection
- `<maplibre-terrain>` - Terrain configuration
- `<maplibre-image>` - Add image to map
- `<maplibre-sprite>` - Sprite configuration

### Source Components
- `<maplibre-vector-tile-source>` - Vector tile source
- `<maplibre-raster-tile-source>` - Raster tile source
- `<maplibre-raster-dem-tile-source>` - Raster DEM tile source
- `<maplibre-geojson-source>` - GeoJSON source
- `<maplibre-image-source>` - Image source
- `<maplibre-video-source>` - Video source
- `<maplibre-canvas-source>` - Canvas source
- `<maplibre-raw-source>` - Raw source
- `<maplibre-feature-state>` - Feature state

### Layer Components
- `<maplibre-fill-layer>` - Fill layer
- `<maplibre-line-layer>` - Line layer
- `<maplibre-circle-layer>` - Circle layer
- `<maplibre-fill-extrusion-layer>` - Fill extrusion layer
- `<maplibre-symbol-layer>` - Symbol layer
- `<maplibre-heatmap-layer>` - Heatmap layer
- `<maplibre-raster-layer>` - Raster layer
- `<maplibre-hillshade-layer>` - Hillshade layer
- `<maplibre-color-relief-layer>` - Color relief layer
- `<maplibre-background-layer>` - Background layer
- `<maplibre-raw-layer>` - Raw layer
- `<maplibre-custom-layer>` - Custom layer

### Marker Components
- `<maplibre-marker>` - Map marker
- `<maplibre-popup>` - Popup

### Control Components
- `<maplibre-attribution-control>` - Attribution control
- `<maplibre-geolocate-control>` - Geolocate control
- `<maplibre-globe-control>` - Globe control
- `<maplibre-navigation-control>` - Navigation control
- `<maplibre-fullscreen-control>` - Fullscreen control
- `<maplibre-terrain-control>` - Terrain control
- `<maplibre-scale-control>` - Scale control
- `<maplibre-logo-control>` - Logo control
- `<maplibre-custom-control>` - Custom control
- `<maplibre-hash>` - Hash control

### Utility Components
- `<maplibre-image-loader>` - Image loader
- `<maplibre-query-source-features>` - Query source features
- `<maplibre-query-rendered-features>` - Query rendered features

## Attributes

All component props are exposed as HTML attributes. For camelCase props, use kebab-case in HTML:

- `accessToken` → `access-token`
- `beforeId` → `before-id`
- `showTileBoundaries` → `show-tile-boundaries`

Complex objects (like `center`, `padding`, etc.) should be passed as JSON strings or set as properties via JavaScript.

## Building

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

(MIT OR Apache-2.0)


