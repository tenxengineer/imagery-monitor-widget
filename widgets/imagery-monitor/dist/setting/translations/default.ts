export default {
  _widgetLabel: 'Imagery Monitor',
  dataSection: 'Portal services',
  serviceUrl: 'Feature service URLs',
  serviceHint: 'One service with all layers or six separate ones, one URL per line. Layers needed: sites, scenes, planes, shapes, zones, monitoring. Example: https://host/server/rest/services/Hosted/sites/FeatureServer',
  tilesUrl: 'Tile services folder (optional)',
  tilesHint: 'Leave empty if the tile services are in the same folder as the feature services.',
  satelliteUrl: 'Online satellite basemap (optional)',
  satelliteHint: 'Clear this field if the network has no internet access.',
  langSection: 'Language',
  defaultLang: 'Language on first open',
  check: 'Check services',
  checking: 'Checking…',
  found: 'found',
  missing: 'not found',
  canEdit: 'editing is on',
  cantEdit: 'editing is off: enable updates in the layer settings'
}
