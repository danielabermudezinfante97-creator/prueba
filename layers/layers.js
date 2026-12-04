var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_GIRARDOT_1 = new ol.format.GeoJSON();
var features_GIRARDOT_1 = format_GIRARDOT_1.readFeatures(json_GIRARDOT_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GIRARDOT_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GIRARDOT_1.addFeatures(features_GIRARDOT_1);
var lyr_GIRARDOT_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GIRARDOT_1, 
                style: style_GIRARDOT_1,
                popuplayertitle: 'GIRARDOT',
                interactive: true,
                title: '<img src="styles/legend/GIRARDOT_1.png" /> GIRARDOT'
            });
var format_SPTGIRARDOTspt_girardot_2 = new ol.format.GeoJSON();
var features_SPTGIRARDOTspt_girardot_2 = format_SPTGIRARDOTspt_girardot_2.readFeatures(json_SPTGIRARDOTspt_girardot_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTGIRARDOTspt_girardot_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTGIRARDOTspt_girardot_2.addFeatures(features_SPTGIRARDOTspt_girardot_2);
var lyr_SPTGIRARDOTspt_girardot_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTGIRARDOTspt_girardot_2, 
                style: style_SPTGIRARDOTspt_girardot_2,
                popuplayertitle: 'SPT GIRARDOT — spt_girardot',
                interactive: true,
                title: 'SPT GIRARDOT — spt_girardot'
            });
var format_FUSA_3 = new ol.format.GeoJSON();
var features_FUSA_3 = format_FUSA_3.readFeatures(json_FUSA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FUSA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FUSA_3.addFeatures(features_FUSA_3);
var lyr_FUSA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FUSA_3, 
                style: style_FUSA_3,
                popuplayertitle: 'FUSA',
                interactive: true,
                title: '<img src="styles/legend/FUSA_3.png" /> FUSA'
            });
var format_SPTFUSAspt_fusa_4 = new ol.format.GeoJSON();
var features_SPTFUSAspt_fusa_4 = format_SPTFUSAspt_fusa_4.readFeatures(json_SPTFUSAspt_fusa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTFUSAspt_fusa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTFUSAspt_fusa_4.addFeatures(features_SPTFUSAspt_fusa_4);
var lyr_SPTFUSAspt_fusa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTFUSAspt_fusa_4, 
                style: style_SPTFUSAspt_fusa_4,
                popuplayertitle: 'SPT FUSA — spt_fusa',
                interactive: true,
                title: 'SPT FUSA — spt_fusa'
            });
var format_ZIPA_ORI_5 = new ol.format.GeoJSON();
var features_ZIPA_ORI_5 = format_ZIPA_ORI_5.readFeatures(json_ZIPA_ORI_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZIPA_ORI_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZIPA_ORI_5.addFeatures(features_ZIPA_ORI_5);
var lyr_ZIPA_ORI_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZIPA_ORI_5, 
                style: style_ZIPA_ORI_5,
                popuplayertitle: 'ZIPA_ORI',
                interactive: true,
                title: '<img src="styles/legend/ZIPA_ORI_5.png" /> ZIPA_ORI'
            });
var format_PUNTOS_ZIPA_6 = new ol.format.GeoJSON();
var features_PUNTOS_ZIPA_6 = format_PUNTOS_ZIPA_6.readFeatures(json_PUNTOS_ZIPA_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUNTOS_ZIPA_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUNTOS_ZIPA_6.addFeatures(features_PUNTOS_ZIPA_6);
var lyr_PUNTOS_ZIPA_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUNTOS_ZIPA_6, 
                style: style_PUNTOS_ZIPA_6,
                popuplayertitle: 'PUNTOS_ZIPA',
                interactive: true,
    title: 'PUNTOS_ZIPA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_0.png" /> CDA SERVIZIPA ZIPAQUIRA CUNDINAMARCA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_1.png" /> PAGATODO OR SATELITE CAQUEZA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_2.png" /> PAGATODO OR SATELITE FOMEQUE<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_3.png" /> PAGATODO OR SATELITE MEDINA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_4.png" /> PAGATODO ZI SATELITE CENTRO LA CALERA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_5.png" /> PAGATODO ZI SATELITE CHIA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_6.png" /> PAGATODO ZI SATELITE CHOCONTA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_7.png" /> PAGATODO ZI SATELITE GACHETA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_8.png" /> PAGATODO ZI SATELITE PACHO LA COLINA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_9.png" /> PAGATODO ZI SATELITE SOPO<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_10.png" /> PAGATODO ZI SATELITE TOCANCIPA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_11.png" /> PAGATODO ZI SATELITE UBATE<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_12.png" /> PAGATODO ZI SPT ZIPAQUIRA<br />\
    <img src="styles/legend/PUNTOS_ZIPA_6_13.png" /> <br />' });
var format_VILLETA_7 = new ol.format.GeoJSON();
var features_VILLETA_7 = format_VILLETA_7.readFeatures(json_VILLETA_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VILLETA_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VILLETA_7.addFeatures(features_VILLETA_7);
var lyr_VILLETA_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VILLETA_7, 
                style: style_VILLETA_7,
                popuplayertitle: 'VILLETA',
                interactive: true,
                title: '<img src="styles/legend/VILLETA_7.png" /> VILLETA'
            });
var format_SPTVILLETAspt_villeta_8 = new ol.format.GeoJSON();
var features_SPTVILLETAspt_villeta_8 = format_SPTVILLETAspt_villeta_8.readFeatures(json_SPTVILLETAspt_villeta_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTVILLETAspt_villeta_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTVILLETAspt_villeta_8.addFeatures(features_SPTVILLETAspt_villeta_8);
var lyr_SPTVILLETAspt_villeta_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTVILLETAspt_villeta_8, 
                style: style_SPTVILLETAspt_villeta_8,
                popuplayertitle: 'SPT VILLETA — spt_villeta',
                interactive: true,
                title: 'SPT VILLETA — spt_villeta'
            });
var format_FACA_9 = new ol.format.GeoJSON();
var features_FACA_9 = format_FACA_9.readFeatures(json_FACA_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FACA_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FACA_9.addFeatures(features_FACA_9);
var lyr_FACA_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FACA_9, 
                style: style_FACA_9,
                popuplayertitle: 'FACA',
                interactive: true,
                title: '<img src="styles/legend/FACA_9.png" /> FACA'
            });
var format_SPTFACAspt_faca_10 = new ol.format.GeoJSON();
var features_SPTFACAspt_faca_10 = format_SPTFACAspt_faca_10.readFeatures(json_SPTFACAspt_faca_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTFACAspt_faca_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTFACAspt_faca_10.addFeatures(features_SPTFACAspt_faca_10);
var lyr_SPTFACAspt_faca_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTFACAspt_faca_10, 
                style: style_SPTFACAspt_faca_10,
                popuplayertitle: 'SPT FACA — spt_faca',
                interactive: true,
                title: 'SPT FACA — spt_faca'
            });
var format_SOACHA_11 = new ol.format.GeoJSON();
var features_SOACHA_11 = format_SOACHA_11.readFeatures(json_SOACHA_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SOACHA_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SOACHA_11.addFeatures(features_SOACHA_11);
var lyr_SOACHA_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SOACHA_11, 
                style: style_SOACHA_11,
                popuplayertitle: 'SOACHA',
                interactive: true,
                title: '<img src="styles/legend/SOACHA_11.png" /> SOACHA'
            });
var format_SPTSOACHAspt_soacha_12 = new ol.format.GeoJSON();
var features_SPTSOACHAspt_soacha_12 = format_SPTSOACHAspt_soacha_12.readFeatures(json_SPTSOACHAspt_soacha_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTSOACHAspt_soacha_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTSOACHAspt_soacha_12.addFeatures(features_SPTSOACHAspt_soacha_12);
var lyr_SPTSOACHAspt_soacha_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTSOACHAspt_soacha_12, 
                style: style_SPTSOACHAspt_soacha_12,
                popuplayertitle: 'SPT SOACHA — spt_soacha',
                interactive: true,
                title: 'SPT SOACHA — spt_soacha'
            });
var format_SUR_13 = new ol.format.GeoJSON();
var features_SUR_13 = format_SUR_13.readFeatures(json_SUR_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SUR_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUR_13.addFeatures(features_SUR_13);
var lyr_SUR_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUR_13, 
                style: style_SUR_13,
                popuplayertitle: 'SUR',
                interactive: true,
                title: '<img src="styles/legend/SUR_13.png" /> SUR'
            });
var format_SPTSURspt_sur_of_14 = new ol.format.GeoJSON();
var features_SPTSURspt_sur_of_14 = format_SPTSURspt_sur_of_14.readFeatures(json_SPTSURspt_sur_of_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTSURspt_sur_of_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTSURspt_sur_of_14.addFeatures(features_SPTSURspt_sur_of_14);
var lyr_SPTSURspt_sur_of_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTSURspt_sur_of_14, 
                style: style_SPTSURspt_sur_of_14,
                popuplayertitle: 'SPT SUR — spt_sur_of',
                interactive: true,
                title: 'SPT SUR — spt_sur_of'
            });
var format_SUROCCIDENTE_15 = new ol.format.GeoJSON();
var features_SUROCCIDENTE_15 = format_SUROCCIDENTE_15.readFeatures(json_SUROCCIDENTE_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SUROCCIDENTE_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUROCCIDENTE_15.addFeatures(features_SUROCCIDENTE_15);
var lyr_SUROCCIDENTE_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUROCCIDENTE_15, 
                style: style_SUROCCIDENTE_15,
                popuplayertitle: 'SUR OCCIDENTE',
                interactive: true,
                title: '<img src="styles/legend/SUROCCIDENTE_15.png" /> SUR OCCIDENTE'
            });
var format_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16 = new ol.format.GeoJSON();
var features_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16 = format_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.readFeatures(json_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.addFeatures(features_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16);
var lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16, 
                style: style_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16,
                popuplayertitle: 'SPT SUR OCCIDENTE — spt_sur_occidente_ofxlsx',
                interactive: true,
                title: 'SPT SUR OCCIDENTE — spt_sur_occidente_ofxlsx'
            });
var format_OCCIDENTE_17 = new ol.format.GeoJSON();
var features_OCCIDENTE_17 = format_OCCIDENTE_17.readFeatures(json_OCCIDENTE_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OCCIDENTE_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OCCIDENTE_17.addFeatures(features_OCCIDENTE_17);
var lyr_OCCIDENTE_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OCCIDENTE_17, 
                style: style_OCCIDENTE_17,
                popuplayertitle: 'OCCIDENTE',
                interactive: true,
                title: '<img src="styles/legend/OCCIDENTE_17.png" /> OCCIDENTE'
            });
var format_SPTOCCIDENTEspt_occidente_of_18 = new ol.format.GeoJSON();
var features_SPTOCCIDENTEspt_occidente_of_18 = format_SPTOCCIDENTEspt_occidente_of_18.readFeatures(json_SPTOCCIDENTEspt_occidente_of_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTOCCIDENTEspt_occidente_of_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTOCCIDENTEspt_occidente_of_18.addFeatures(features_SPTOCCIDENTEspt_occidente_of_18);
var lyr_SPTOCCIDENTEspt_occidente_of_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTOCCIDENTEspt_occidente_of_18, 
                style: style_SPTOCCIDENTEspt_occidente_of_18,
                popuplayertitle: 'SPT OCCIDENTE — spt_occidente_of',
                interactive: true,
                title: 'SPT OCCIDENTE — spt_occidente_of'
            });
var format_ORIENTE_19 = new ol.format.GeoJSON();
var features_ORIENTE_19 = format_ORIENTE_19.readFeatures(json_ORIENTE_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ORIENTE_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ORIENTE_19.addFeatures(features_ORIENTE_19);
var lyr_ORIENTE_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ORIENTE_19, 
                style: style_ORIENTE_19,
                popuplayertitle: 'ORIENTE',
                interactive: true,
                title: '<img src="styles/legend/ORIENTE_19.png" /> ORIENTE'
            });
var format_SPTORIENTEspt_oriente_of_20 = new ol.format.GeoJSON();
var features_SPTORIENTEspt_oriente_of_20 = format_SPTORIENTEspt_oriente_of_20.readFeatures(json_SPTORIENTEspt_oriente_of_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTORIENTEspt_oriente_of_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTORIENTEspt_oriente_of_20.addFeatures(features_SPTORIENTEspt_oriente_of_20);
var lyr_SPTORIENTEspt_oriente_of_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTORIENTEspt_oriente_of_20, 
                style: style_SPTORIENTEspt_oriente_of_20,
                popuplayertitle: 'SPT ORIENTE — spt_oriente_of',
                interactive: true,
                title: 'SPT ORIENTE — spt_oriente_of'
            });
var format_NORTE_21 = new ol.format.GeoJSON();
var features_NORTE_21 = format_NORTE_21.readFeatures(json_NORTE_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NORTE_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NORTE_21.addFeatures(features_NORTE_21);
var lyr_NORTE_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NORTE_21, 
                style: style_NORTE_21,
                popuplayertitle: 'NORTE',
                interactive: true,
                title: '<img src="styles/legend/NORTE_21.png" /> NORTE'
            });
var format_SPTNORTEspt_norte_of_22 = new ol.format.GeoJSON();
var features_SPTNORTEspt_norte_of_22 = format_SPTNORTEspt_norte_of_22.readFeatures(json_SPTNORTEspt_norte_of_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPTNORTEspt_norte_of_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPTNORTEspt_norte_of_22.addFeatures(features_SPTNORTEspt_norte_of_22);
var lyr_SPTNORTEspt_norte_of_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPTNORTEspt_norte_of_22, 
                style: style_SPTNORTEspt_norte_of_22,
                popuplayertitle: 'SPT NORTE — spt_norte_of',
                interactive: true,
                title: 'SPT NORTE — spt_norte_of'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_GIRARDOT_1.setVisible(true);lyr_SPTGIRARDOTspt_girardot_2.setVisible(true);lyr_FUSA_3.setVisible(true);lyr_SPTFUSAspt_fusa_4.setVisible(true);lyr_ZIPA_ORI_5.setVisible(true);lyr_PUNTOS_ZIPA_6.setVisible(true);lyr_VILLETA_7.setVisible(true);lyr_SPTVILLETAspt_villeta_8.setVisible(true);lyr_FACA_9.setVisible(true);lyr_SPTFACAspt_faca_10.setVisible(true);lyr_SOACHA_11.setVisible(true);lyr_SPTSOACHAspt_soacha_12.setVisible(true);lyr_SUR_13.setVisible(true);lyr_SPTSURspt_sur_of_14.setVisible(true);lyr_SUROCCIDENTE_15.setVisible(true);lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.setVisible(true);lyr_OCCIDENTE_17.setVisible(true);lyr_SPTOCCIDENTEspt_occidente_of_18.setVisible(true);lyr_ORIENTE_19.setVisible(true);lyr_SPTORIENTEspt_oriente_of_20.setVisible(true);lyr_NORTE_21.setVisible(true);lyr_SPTNORTEspt_norte_of_22.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_GIRARDOT_1,lyr_SPTGIRARDOTspt_girardot_2,lyr_FUSA_3,lyr_SPTFUSAspt_fusa_4,lyr_ZIPA_ORI_5,lyr_PUNTOS_ZIPA_6,lyr_VILLETA_7,lyr_SPTVILLETAspt_villeta_8,lyr_FACA_9,lyr_SPTFACAspt_faca_10,lyr_SOACHA_11,lyr_SPTSOACHAspt_soacha_12,lyr_SUR_13,lyr_SPTSURspt_sur_of_14,lyr_SUROCCIDENTE_15,lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16,lyr_OCCIDENTE_17,lyr_SPTOCCIDENTEspt_occidente_of_18,lyr_ORIENTE_19,lyr_SPTORIENTEspt_oriente_of_20,lyr_NORTE_21,lyr_SPTNORTEspt_norte_of_22];
lyr_GIRARDOT_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTGIRARDOTspt_girardot_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_FUSA_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTFUSAspt_fusa_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_ZIPA_ORI_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_PUNTOS_ZIPA_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_VILLETA_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTVILLETAspt_villeta_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_FACA_9.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTFACAspt_faca_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_SOACHA_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTSOACHAspt_soacha_12.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_SUR_13.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTSURspt_sur_of_14.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_SUROCCIDENTE_15.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_OCCIDENTE_17.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTOCCIDENTEspt_occidente_of_18.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_ORIENTE_19.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTORIENTEspt_oriente_of_20.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_NORTE_21.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SPTNORTEspt_norte_of_22.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Tipo': 'Tipo', 'PDV': 'PDV', 'Geo_Longitud (CX)': 'Geo_Longitud (CX)', 'Geo_ Latitud (CY)': 'Geo_ Latitud (CY)', 'Municipio': 'Municipio', 'SPT': 'SPT', 'Cod.Zona': 'Cod.Zona', 'Nombre.Zona': 'Nombre.Zona', 'DIRECCION ACTUALIZADA': 'DIRECCION ACTUALIZADA', 'NOMBRE AGENCIA GIROS': 'NOMBRE AGENCIA GIROS', });
lyr_GIRARDOT_1.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTGIRARDOTspt_girardot_2.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_FUSA_3.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTFUSAspt_fusa_4.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_ZIPA_ORI_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_PUNTOS_ZIPA_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Tipo': 'TextEdit', 'PDV': 'TextEdit', 'Geo_Longitud (CX)': 'TextEdit', 'Geo_ Latitud (CY)': 'TextEdit', 'Municipio': 'TextEdit', 'SPT': 'TextEdit', 'Cod.Zona': 'TextEdit', 'Nombre.Zona': 'TextEdit', 'DIRECCION ACTUALIZADA': 'TextEdit', 'NOMBRE AGENCIA GIROS': 'TextEdit', });
lyr_VILLETA_7.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTVILLETAspt_villeta_8.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_FACA_9.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTFACAspt_faca_10.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_SOACHA_11.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTSOACHAspt_soacha_12.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_SUR_13.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTSURspt_sur_of_14.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_SUROCCIDENTE_15.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_OCCIDENTE_17.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTOCCIDENTEspt_occidente_of_18.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_ORIENTE_19.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTORIENTEspt_oriente_of_20.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_NORTE_21.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_SPTNORTEspt_norte_of_22.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Tipo': '', 'PDV': '', 'Geo_Longitud (CX)': '', 'Geo_ Latitud (CY)': '', 'Municipio': '', 'SPT': '', 'Cod.Zona': '', 'Nombre.Zona': '', 'DIRECCION ACTUALIZADA': '', 'NOMBRE AGENCIA GIROS': '', });
lyr_GIRARDOT_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTGIRARDOTspt_girardot_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_FUSA_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTFUSAspt_fusa_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_ZIPA_ORI_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_PUNTOS_ZIPA_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_VILLETA_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTVILLETAspt_villeta_8.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_FACA_9.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTFACAspt_faca_10.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_SOACHA_11.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTSOACHAspt_soacha_12.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_SUR_13.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTSURspt_sur_of_14.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_SUROCCIDENTE_15.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTSUROCCIDENTEspt_sur_occidente_ofxlsx_16.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_OCCIDENTE_17.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTOCCIDENTEspt_occidente_of_18.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_ORIENTE_19.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTORIENTEspt_oriente_of_20.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_NORTE_21.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SPTNORTEspt_norte_of_22.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Tipo': 'no label', 'PDV': 'no label', 'Geo_Longitud (CX)': 'no label', 'Geo_ Latitud (CY)': 'no label', 'Municipio': 'no label', 'SPT': 'no label', 'Cod.Zona': 'no label', 'Nombre.Zona': 'no label', 'DIRECCION ACTUALIZADA': 'no label', 'NOMBRE AGENCIA GIROS': 'no label', });
lyr_SPTNORTEspt_norte_of_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});