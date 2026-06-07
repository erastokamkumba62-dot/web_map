var wms_layers = [];

var format_DistrictsandTCas2020_0 = new ol.format.GeoJSON();
var features_DistrictsandTCas2020_0 = format_DistrictsandTCas2020_0.readFeatures(json_DistrictsandTCas2020_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistrictsandTCas2020_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistrictsandTCas2020_0.addFeatures(features_DistrictsandTCas2020_0);
var lyr_DistrictsandTCas2020_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistrictsandTCas2020_0, 
                style: style_DistrictsandTCas2020_0,
                popuplayertitle: 'Districts and TC as 2020',
                interactive: true,
                title: '<img src="styles/legend/DistrictsandTCas2020_0.png" /> Districts and TC as 2020'
            });

lyr_DistrictsandTCas2020_0.setVisible(true);
var layersList = [lyr_DistrictsandTCas2020_0];
lyr_DistrictsandTCas2020_0.set('fieldAliases', {'Region_Nam': 'Region_Nam', 'Region_Cod': 'Region_Cod', 'District_C': 'District_C', 'NewDist20': 'NewDist20', });
lyr_DistrictsandTCas2020_0.set('fieldImages', {'Region_Nam': '', 'Region_Cod': '', 'District_C': '', 'NewDist20': '', });
lyr_DistrictsandTCas2020_0.set('fieldLabels', {'Region_Nam': 'inline label - always visible', 'Region_Cod': 'inline label - always visible', 'District_C': 'inline label - visible with data', 'NewDist20': 'no label', });
lyr_DistrictsandTCas2020_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});