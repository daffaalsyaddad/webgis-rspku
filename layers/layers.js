var wms_layers = [];


        var lyr_CartoDbPositron_0 = new ol.layer.Tile({
            'title': 'CartoDb Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_BatasKecamatanPekanbaru_1 = new ol.format.GeoJSON();
var features_BatasKecamatanPekanbaru_1 = format_BatasKecamatanPekanbaru_1.readFeatures(json_BatasKecamatanPekanbaru_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatanPekanbaru_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatanPekanbaru_1.addFeatures(features_BatasKecamatanPekanbaru_1);
var lyr_BatasKecamatanPekanbaru_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatanPekanbaru_1, 
                style: style_BatasKecamatanPekanbaru_1,
                popuplayertitle: 'Batas Kecamatan Pekanbaru',
                interactive: true,
    title: 'Batas Kecamatan Pekanbaru<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_0.png" /> Binawidya<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_1.png" /> Bukit Raya<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_2.png" /> Kulim<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_3.png" /> Lima Puluh<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_4.png" /> Marpoyan Damai<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_5.png" /> Payung Sekaki<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_6.png" /> Pekanbaru Kota<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_7.png" /> Rumbai<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_8.png" /> Rumbai Barat<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_9.png" /> Rumbai Timur<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_10.png" /> Sail<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_11.png" /> Senapelan<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_12.png" /> Sukajadi<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_13.png" /> Tenayan Raya<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_14.png" /> Tuahmadani<br />\
    <img src="styles/legend/BatasKecamatanPekanbaru_1_15.png" /> <br />' });
var format_Sungai_2 = new ol.format.GeoJSON();
var features_Sungai_2 = format_Sungai_2.readFeatures(json_Sungai_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_2.addFeatures(features_Sungai_2);
var lyr_Sungai_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_2, 
                style: style_Sungai_2,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_2.png" /> Sungai'
            });
var format_Danau_3 = new ol.format.GeoJSON();
var features_Danau_3 = format_Danau_3.readFeatures(json_Danau_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Danau_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Danau_3.addFeatures(features_Danau_3);
var lyr_Danau_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Danau_3, 
                style: style_Danau_3,
                popuplayertitle: 'Danau',
                interactive: true,
                title: '<img src="styles/legend/Danau_3.png" /> Danau'
            });
var format_JaringanJalanArteri_4 = new ol.format.GeoJSON();
var features_JaringanJalanArteri_4 = format_JaringanJalanArteri_4.readFeatures(json_JaringanJalanArteri_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalanArteri_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalanArteri_4.addFeatures(features_JaringanJalanArteri_4);
var lyr_JaringanJalanArteri_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalanArteri_4, 
                style: style_JaringanJalanArteri_4,
                popuplayertitle: 'Jaringan Jalan Arteri',
                interactive: true,
    title: 'Jaringan Jalan Arteri<br />\
    <img src="styles/legend/JaringanJalanArteri_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JaringanJalanArteri_4_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JaringanJalanArteri_4_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/JaringanJalanArteri_4_3.png" /> Jalan Lokal<br />\
    <img src="styles/legend/JaringanJalanArteri_4_4.png" /> <br />' });
var format_TitikPersebaranRumahSakit_5 = new ol.format.GeoJSON();
var features_TitikPersebaranRumahSakit_5 = format_TitikPersebaranRumahSakit_5.readFeatures(json_TitikPersebaranRumahSakit_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPersebaranRumahSakit_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPersebaranRumahSakit_5.addFeatures(features_TitikPersebaranRumahSakit_5);
var lyr_TitikPersebaranRumahSakit_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPersebaranRumahSakit_5, 
                style: style_TitikPersebaranRumahSakit_5,
                popuplayertitle: 'Titik Persebaran Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/TitikPersebaranRumahSakit_5.png" /> Titik Persebaran Rumah Sakit'
            });

lyr_CartoDbPositron_0.setVisible(true);lyr_BatasKecamatanPekanbaru_1.setVisible(true);lyr_Sungai_2.setVisible(true);lyr_Danau_3.setVisible(true);lyr_JaringanJalanArteri_4.setVisible(true);lyr_TitikPersebaranRumahSakit_5.setVisible(true);
var layersList = [lyr_CartoDbPositron_0,lyr_BatasKecamatanPekanbaru_1,lyr_Sungai_2,lyr_Danau_3,lyr_JaringanJalanArteri_4,lyr_TitikPersebaranRumahSakit_5];
lyr_BatasKecamatanPekanbaru_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDBBPS': 'Kode BPS Kabupaten/Kota', 'KDCBPS': 'Kode BPS Kecamatan/Distrik', 'KDCPUM': 'Kode PUM Kecamatan/Distrik', 'KDEBPS': 'Kode BPS Kelurahan/Desa', 'KDEPUM': 'Kode PUM Kelurahan/Desa', 'KDPBPS': 'Kode BPS Provinsi', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKC': 'Nama wilayah administrasi Kecamatan/Distrik', 'WADMKD': 'Nama wilayah administrasi Kelurahan/Desa', 'WADMKK': 'Nama wilayah administrasi Kabupaten/Kota', 'WADMPR': 'Nama wilayah administrasi Provinsi', 'WIADKC': 'Nama wilayah induk administrasi Kecamatan/Distrik', 'WIADKK': 'Nama wilayah induk administrasi Kabupaten/Kota', 'WIADPR': 'Nama wilayah induk administrasi Provinsi', 'WIADKD': 'Nama wilayah induk administrasi Kelurahan/Desa', 'UUPP': 'Referensi Peraturan', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Sungai_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ADATGL': 'ADATGL', 'FNGAIR': 'FNGAIR', 'JNSSNG': 'JNSSNG', 'KLSSNG': 'KLSSNG', 'LTKSGI': 'LTKSGI', 'UKRSGI': 'UKRSGI', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Danau_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'CRH': 'CRH', 'FNGAIR': 'FNGAIR', 'OTODAN': 'OTODAN', 'QUAAR': 'QUAAR', 'SDN': 'SDN', 'TIPTYP': 'TIPTYP', 'VLCSDN': 'VLCSDN', 'VOLTAP': 'VOLTAP', 'DTA': 'DTA', 'KPTS': 'KPTS', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JaringanJalanArteri_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ARHRJL': 'ARHRJL', 'AUTRJL': 'AUTRJL', 'FGSRJL': 'FGSRJL', 'JARRJL': 'JARRJL', 'JPARJL': 'JPARJL', 'KLLRJL': 'KLLRJL', 'KONRJL': 'KONRJL', 'KPMSTR': 'KPMSTR', 'LKONOF': 'LKONOF', 'LKSBSP': 'LKSBSP', 'LKSRTA': 'LKSRTA', 'LLHRRT': 'LLHRRT', 'LOCRJL': 'LOCRJL', 'LBRBHJ': 'LBRBHJ', 'LBRJLN': 'LBRJLN', 'MATRJL': 'MATRJL', 'MEDRJL': 'MEDRJL', 'SPCRJL': 'SPCRJL', 'STARJL': 'STARJL', 'TOLRJL': 'TOLRJL', 'UTKRJL': 'UTKRJL', 'VLCPRT': 'VLCPRT', 'WLYRJL': 'WLYRJL', 'TGL_SK': 'TGL_SK', 'JLNLYG': 'JLNLYG', 'KLSRJL': 'KLSRJL', 'Shape_Length': 'Shape_Length', });
lyr_TitikPersebaranRumahSakit_5.set('fieldAliases', {'fid': 'fid', 'Nama Fasilitas Kesehatan': 'Nama Fasilitas Kesehatan', 'BKK': 'BKK', 'Provinsi': 'Provinsi', 'Kabupaten/Kota': 'Kabupaten/Kota', 'Kelas': 'Kelas', 'Jenis': 'Jenis', 'Alamat': 'Alamat', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'WADMKC': 'WADMKC', });
lyr_BatasKecamatanPekanbaru_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'ValueMap', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Sungai_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ADATGL': 'Range', 'FNGAIR': 'Range', 'JNSSNG': 'Range', 'KLSSNG': 'Range', 'LTKSGI': 'Range', 'UKRSGI': 'Range', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Danau_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'CRH': 'TextEdit', 'FNGAIR': 'Range', 'OTODAN': 'Range', 'QUAAR': 'Range', 'SDN': 'Range', 'TIPTYP': 'Range', 'VLCSDN': 'TextEdit', 'VOLTAP': 'TextEdit', 'DTA': 'TextEdit', 'KPTS': 'TextEdit', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JaringanJalanArteri_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ARHRJL': 'Range', 'AUTRJL': 'Range', 'FGSRJL': 'Range', 'JARRJL': 'Range', 'JPARJL': 'Range', 'KLLRJL': 'TextEdit', 'KONRJL': 'Range', 'KPMSTR': 'TextEdit', 'LKONOF': 'TextEdit', 'LKSBSP': 'TextEdit', 'LKSRTA': 'TextEdit', 'LLHRRT': 'TextEdit', 'LOCRJL': 'Range', 'LBRBHJ': 'TextEdit', 'LBRJLN': 'TextEdit', 'MATRJL': 'Range', 'MEDRJL': 'Range', 'SPCRJL': 'Range', 'STARJL': 'Range', 'TOLRJL': 'Range', 'UTKRJL': 'Range', 'VLCPRT': 'TextEdit', 'WLYRJL': 'Range', 'TGL_SK': 'DateTime', 'JLNLYG': 'Range', 'KLSRJL': 'Range', 'Shape_Length': 'TextEdit', });
lyr_TitikPersebaranRumahSakit_5.set('fieldImages', {'fid': 'TextEdit', 'Nama Fasilitas Kesehatan': 'TextEdit', 'BKK': 'TextEdit', 'Provinsi': 'TextEdit', 'Kabupaten/Kota': 'TextEdit', 'Kelas': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'WADMKC': 'TextEdit', });
lyr_BatasKecamatanPekanbaru_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_Sungai_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ADATGL': 'no label', 'FNGAIR': 'no label', 'JNSSNG': 'no label', 'KLSSNG': 'no label', 'LTKSGI': 'no label', 'UKRSGI': 'no label', 'LAYER': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_Danau_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'CRH': 'no label', 'FNGAIR': 'no label', 'OTODAN': 'no label', 'QUAAR': 'no label', 'SDN': 'no label', 'TIPTYP': 'no label', 'VLCSDN': 'no label', 'VOLTAP': 'no label', 'DTA': 'no label', 'KPTS': 'no label', 'LAYER': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_JaringanJalanArteri_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'inline label - always visible', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ARHRJL': 'no label', 'AUTRJL': 'no label', 'FGSRJL': 'no label', 'JARRJL': 'no label', 'JPARJL': 'no label', 'KLLRJL': 'no label', 'KONRJL': 'no label', 'KPMSTR': 'no label', 'LKONOF': 'no label', 'LKSBSP': 'no label', 'LKSRTA': 'no label', 'LLHRRT': 'no label', 'LOCRJL': 'no label', 'LBRBHJ': 'no label', 'LBRJLN': 'no label', 'MATRJL': 'no label', 'MEDRJL': 'no label', 'SPCRJL': 'no label', 'STARJL': 'no label', 'TOLRJL': 'no label', 'UTKRJL': 'no label', 'VLCPRT': 'no label', 'WLYRJL': 'no label', 'TGL_SK': 'no label', 'JLNLYG': 'no label', 'KLSRJL': 'no label', 'Shape_Length': 'no label', });
lyr_TitikPersebaranRumahSakit_5.set('fieldLabels', {'fid': 'no label', 'Nama Fasilitas Kesehatan': 'inline label - always visible', 'BKK': 'no label', 'Provinsi': 'inline label - always visible', 'Kabupaten/Kota': 'inline label - always visible', 'Kelas': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Latitude': 'no label', 'Longitude': 'no label', 'WADMKC': 'inline label - always visible', });
lyr_TitikPersebaranRumahSakit_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});