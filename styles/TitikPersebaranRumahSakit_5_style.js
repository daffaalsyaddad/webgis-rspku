var size = 0;
var placement = 'point';

var style_TitikPersebaranRumahSakit_5 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "9.1px \'Proxima Nova Rg\', sans-serif";
    var labelFill = "#111827";
    var bufferColor = "#fefce8";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("Nama Fasilitas Kesehatan") !== null && resolution > 0 && resolution < 22) {
        labelText = String(feature.get("Nama Fasilitas Kesehatan"));
    }
    var style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 4.8 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(255,255,255,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 3.8}), fill: new ol.style.Fill({color: 'rgba(20,184,166,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];

    return style;
};
