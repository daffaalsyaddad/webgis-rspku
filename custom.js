(function () {
  "use strict";

  var app = (window.WebGISApp = window.WebGISApp || {});
  var INITIAL_EXTENT = [
    11262250.162592, 43417.551462, 11328759.08972, 78467.964647,
  ];
  var ALL_DISTRICTS = "all";
  var THEME_STORAGE_KEY = "webgis-pekanbaru-theme";
  var hospitalImages = {
  "Aulia Hospital": "assets/src/hospital/AULIA-HOSPITAL.jpg",
  "Eka Hospital": "assets/src/hospital/EKA-HOSPITAL.jpg",
  "RSUD Petala Bumi": "assets/src/hospital/rsud-petala-bumi.jpg",
  "RS Prima Pekanbaru": "assets/src/hospital/rs-prima-pekanbaru.png",
  "RS Hermina Pekanbaru": "assets/src/hospital/rs-hermina-pekanbaru.png",
  "RS Jiwa Tampan": "assets/src/hospital/rs-jiwa-tampan.jpg",
  "RS AWAL BROS PEKANBARU": "assets/src/hospital/rs-awal-bros-pekanbaru.jpeg",
  "RS AWAL BROS A.YANI": "assets/src/hospital/rs-awal-bros-ahmad-yani.png",
  "RS Awal Bros Hangtuah": "assets/src/hospital/rs-awal-bros-hangtuah.png",
  "RS Awal Bros Panam": "assets/src/hospital/RS-AWAL-BROS-PANAM.jpg",
  "RS Santa Maria": "assets/src/hospital/RS Santa Maria.jpg",
  "RS Pekanbaru Medical Center (PMC)": "assets/src/hospital/RS Pekanbaru Medical Centre (PMC).jpg",
  "Rumah Sakit Syafira Riau": "assets/src/hospital/Rumah Sakit Syafira Riau.jpeg",
  "Rumah Sakit Sansani": "assets/src/hospital/RUMAH-SAKIT-SANSANI.jpg",
  "RS Universitas Riau": "assets/src/hospital/RS-UNIVERSITAS-RIAU.jpg",
  "RS Khusus Mata SMEC Pekanbaru": "assets/src/hospital/RS-KHUSUS-MATA-SMEC-PEKANBARU.jpg",
  "RS Khusus Mata Pekanbaru Eye Center": "assets/src/hospital/RS-KHUSUS-MATA-PEKANBARU-EYE-CENTER.jpg",
  "RSIA ANNISA PEKANBARU": "assets/src/hospital/RSIA-ANNISA-PEKANBARU.jpg",
  "RSIA Budhi Mulia": "assets/src/hospital/RSIA-BUDHI-MULIA.jpg",
  "RSIA Zainab": "assets/src/hospital/RSIA Zainab.jpg",
  "RSIA ANDINI": "assets/src/hospital/RSIA-ANDINI.jpg",
  "RUMAH SAKIT ISLAM IBNUSINA PEKANBARU": "assets/src/hospital/RUMAH SAKIT ISLAM IBNUSINA PEKANBARU.jpg",
  "RS Prof. Dr. Tabrani": "assets/src/hospital/RS Prof Dr.Tabrani.jpg",
  "RS Tk. IV Pekanbaru": "assets/src/hospital/RS Tk IV Pekanbaru.jpg",
  "RSUD Madani": "assets/src/hospital/RSUD-madani.jpg",
  "RS Lancang Kuning": "assets/src/hospital/RS Lancang Kuning.jpg",
  "RS Bina Kasih": "assets/src/hospital/RS Bina Kasih.jpg",
  "RS dr. Sukirman Lanud Roesmin Nurjadin": "assets/src/hospital/RS-DR.SUKIRMAN-LANUD-ROESMIN-NURJADIN.jpg",
  "RSUD Arifin Achmad": "assets/src/hospital/RSUD Arifin Achmad.jpeg"
};
  var SVG_ICONS = {
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path></svg>',
    "chevron-down":
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>',
    dashboard:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="8" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="15" width="7" height="6" rx="1.5"></rect></svg>',
    reset:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 3v6h6"></path></svg>',
    location:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3"></path><path d="M12 19v3"></path><path d="M2 12h3"></path><path d="M19 12h3"></path><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5"></circle></svg>',
    nearest:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 19c3-6 9 0 12-6"></path><circle cx="5" cy="19" r="2"></circle><circle cx="19" cy="5" r="2"></circle><path d="M19 7v6h-6"></path></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a7 7 0 1 0 11 11Z"></path></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"></path><path d="m3 12 9 5 9-5"></path><path d="m3 16 9 5 9-5"></path></svg>',
    basemap:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z"></path><path d="M9 3v15"></path><path d="M15 6v15"></path></svg>',
    districts:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path><path d="M15 9v12"></path></svg>',
    hospitals:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"></path><path d="M9 21v-5h6v5"></path><path d="M10 8h4"></path><path d="M12 6v4"></path></svg>',
    roads:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20 10 4"></path><path d="m14 4 4 16"></path><path d="M12 8v2"></path><path d="M12 14v2"></path></svg>',
    water:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"></path><path d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"></path><path d="M8 11a4 4 0 1 1 8 0"></path></svg>',
    "map-pin":
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
    filter:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"></path><path d="M7 12h10"></path><path d="M10 18h4"></path></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><path d="M12 8h.01"></path></svg>',
    success:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path></svg>',
    error:
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.8 19h18.4L12 3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>',
  };

  app.phase = 6;
  app.map = typeof map !== "undefined" ? map : null;
  app.layers = {
    basemap:
      typeof lyr_CartoDbPositron_0 !== "undefined"
        ? lyr_CartoDbPositron_0
        : null,
    districts:
      typeof lyr_BatasKecamatanPekanbaru_1 !== "undefined"
        ? lyr_BatasKecamatanPekanbaru_1
        : null,
    rivers: typeof lyr_Sungai_2 !== "undefined" ? lyr_Sungai_2 : null,
    lakes: typeof lyr_Danau_3 !== "undefined" ? lyr_Danau_3 : null,
    arterialRoads:
      typeof lyr_JaringanJalanArteri_4 !== "undefined"
        ? lyr_JaringanJalanArteri_4
        : null,
    hospitals:
      typeof lyr_TitikPersebaranRumahSakit_5 !== "undefined"
        ? lyr_TitikPersebaranRumahSakit_5
        : null,
  };
  app.sources = {
    districts:
      typeof jsonSource_BatasKecamatanPekanbaru_1 !== "undefined"
        ? jsonSource_BatasKecamatanPekanbaru_1
        : null,
    hospitals:
      typeof jsonSource_TitikPersebaranRumahSakit_5 !== "undefined"
        ? jsonSource_TitikPersebaranRumahSakit_5
        : null,
  };
  app.popup = {
    container: document.getElementById("popup"),
    content: document.getElementById("popup-content"),
    closer: document.getElementById("popup-closer"),
  };
  app.ui = {
    shell: document.getElementById("webgis-ui"),
    navbar: document.querySelector(".webgis-navbar"),
    searchPanel: document.querySelector(".webgis-search-panel"),
    searchInput: document.getElementById("hospital-search"),
    searchResults: document.getElementById("hospital-search-results"),
    districtFilter: document.getElementById("district-filter"),
    resetFilter: document.getElementById("reset-district-filter"),
    sidebar: document.getElementById("webgis-sidebar"),
    sidebarToggle: document.getElementById("webgis-sidebar-toggle"),
    sidebarBackdrop: document.getElementById("webgis-sidebar-backdrop"),
    accordions: Array.prototype.slice.call(
      document.querySelectorAll("[data-accordion]"),
    ),
    layerPanel: document.getElementById("webgis-layer-panel"),
    layerToggles: Array.prototype.slice.call(
      document.querySelectorAll("[data-layer-key]"),
    ),
    loader: document.getElementById("webgis-loader"),
    ambientCanvas: document.getElementById("webgis-ambient"),
    statCards: Array.prototype.slice.call(
      document.querySelectorAll(".webgis-stat-card"),
    ),
    actionButtons: Array.prototype.slice.call(
      document.querySelectorAll(".webgis-action-button"),
    ),
    statTotalHospitals: document.getElementById("stat-total-hospitals"),
    statTotalHospitalsCaption: document.getElementById(
      "stat-total-hospitals-caption",
    ),
    statActiveDistricts: document.getElementById("stat-active-districts"),
    statActiveDistrictsCaption: document.getElementById(
      "stat-active-districts-caption",
    ),
    statActiveLayers: document.getElementById("stat-active-layers"),
    infoVisibleHospitals: document.getElementById("info-visible-hospitals"),
    infoActiveDistrict: document.getElementById("info-active-district"),
    infoZoomLevel: document.getElementById("info-zoom-level"),
    infoNearestHospital: document.getElementById("info-nearest-hospital"),
    actionResetView: document.getElementById("action-reset-view"),
    actionLocateUser: document.getElementById("action-locate-user"),
    actionNearestHospital: document.getElementById("action-nearest-hospital"),
    actionDarkMode: document.getElementById("action-dark-mode"),
    actionLayerPanel: document.getElementById("action-layer-panel"),
    toastRegion: document.getElementById("webgis-toast-region"),
    detailPanel: document.getElementById("hospital-detail-panel"),
    detailEmpty: document.getElementById("detail-empty"),
    detailContent: document.getElementById("detail-content"),
    detailName: document.getElementById("detail-name"),
    detailClass: document.getElementById("detail-class"),
    detailType: document.getElementById("detail-type"),
    detailDistrict: document.getElementById("detail-district"),
    detailAddress: document.getElementById("detail-address"),
    detailDistance: document.getElementById("detail-distance"),
    detailFocus: document.getElementById("detail-focus"),
    detailCopy: document.getElementById("detail-copy"),
    detailMaps: document.getElementById("detail-maps"),
    detailStreetView: document.getElementById("detail-street-view"),
    analyticsPanel: document.getElementById("analytics-panel"),
    analyticsTotalVisible: document.getElementById("analytics-total-visible"),
    analyticsActiveFilter: document.getElementById("analytics-active-filter"),
    classDonut: document.getElementById("class-donut"),
    classList: document.getElementById("class-list"),
    typeBadges: document.getElementById("type-badges"),
    districtBarChart: document.getElementById("district-bar-chart"),
    analyticsInsight: document.getElementById("analytics-insight"),
    copyAnalyticsSummary: document.getElementById("copy-analytics-summary"),
  };

  app.state = {
    activeDistrict: ALL_DISTRICTS,
    searchTerm: "",
    selectedFeature: null,
    hospitalIndex: [],
    districts: [],
    originalHospitalStyle: null,
    theme: "light",
    userLocation: null,
    selectedHospitalItem: null,
    nearestHospitalItem: null,
    analytics: null,
  };

  function hasRuntime() {
    return Boolean(app.map && app.sources.hospitals && app.layers.hospitals);
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function canAnimate() {
    return typeof gsap !== "undefined" && !prefersReducedMotion();
  }

  function setInlineIcon(element, iconName) {
    if (element && SVG_ICONS[iconName]) {
      element.innerHTML = SVG_ICONS[iconName];
    }
  }

  function initInlineIcons() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-icon]"))
      .forEach(function (element) {
        setInlineIcon(element, element.getAttribute("data-icon"));
      });
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      return;
    }
  }

  function updateThemeButton(theme) {
    var button = app.ui.actionDarkMode;
    if (!button) {
      return;
    }

    var icon = button.querySelector(".webgis-icon");
    var label = button.querySelector("span:not(.webgis-icon)");
    var isDark = theme === "dark";

    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Mode Terang" : "Mode Gelap");

    if (icon) {
      icon.setAttribute("data-icon", isDark ? "sun" : "moon");
      setInlineIcon(icon, isDark ? "sun" : "moon");
    }

    if (label) {
      label.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    }
  }

  function setTheme(theme, persist) {
    var nextTheme = theme === "dark" ? "dark" : "light";
    app.state.theme = nextTheme;
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.body.setAttribute("data-theme", nextTheme);
    updateThemeButton(nextTheme);

    if (persist) {
      storeTheme(nextTheme);
    }

    if (canAnimate()) {
      gsap.fromTo(
        app.ui.shell,
        { filter: "brightness(1.03)" },
        { filter: "brightness(1)", duration: 0.28, ease: "power2.out" },
      );
    }
  }

  function initTheme() {
    var storedTheme = getStoredTheme();
    setTheme(storedTheme || "light", false);

    if (app.ui.actionDarkMode) {
      app.ui.actionDarkMode.addEventListener("click", function () {
        setTheme(app.state.theme === "dark" ? "light" : "dark", true);
      });
    }
  }

  function getFeatureValue(feature, key) {
    var value = feature && feature.get ? feature.get(key) : "";
    return value === null || typeof value === "undefined" ? "" : String(value);
  }

  function getFeatureName(feature) {
    return getFeatureValue(feature, "Nama Fasilitas Kesehatan");
  }

  function getFeatureDistrict(feature) {
    return getFeatureValue(feature, "WADMKC");
  }

  function getFeatureLonLat(feature) {
    var longitude = parseFloat(getFeatureValue(feature, "Longitude"));
    var latitude = parseFloat(getFeatureValue(feature, "Latitude"));

    if (Number.isFinite(longitude) && Number.isFinite(latitude)) {
      return [longitude, latitude];
    }

    if (feature && feature.getGeometry && feature.getGeometry()) {
      return ol.proj.toLonLat(feature.getGeometry().getCoordinates());
    }

    return null;
  }

  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase("id-ID")
      .trim();
  }

  function formatDistance(kilometers) {
    if (!Number.isFinite(kilometers)) {
      return "-";
    }

    if (kilometers < 1) {
      return Math.round(kilometers * 1000) + " m";
    }

    return kilometers.toFixed(kilometers < 10 ? 2 : 1) + " km";
  }

  function haversineDistance(fromLonLat, toLonLat) {
    var radiusKm = 6371;
    var lat1 = (fromLonLat[1] * Math.PI) / 180;
    var lat2 = (toLonLat[1] * Math.PI) / 180;
    var deltaLat = ((toLonLat[1] - fromLonLat[1]) * Math.PI) / 180;
    var deltaLon = ((toLonLat[0] - fromLonLat[0]) * Math.PI) / 180;
    var a =
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(deltaLon / 2) *
        Math.sin(deltaLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return radiusKm * c;
  }

  function uniqueSorted(values) {
    var seen = {};
    return values
      .filter(function (value) {
        var key = normalize(value);
        if (!key || seen[key]) {
          return false;
        }
        seen[key] = true;
        return true;
      })
      .sort(function (a, b) {
        return a.localeCompare(b, "id-ID");
      });
  }

  function getDistrictList() {
    var districts = [];

    if (app.sources.districts) {
      app.sources.districts.getFeatures().forEach(function (feature) {
        districts.push(
          getFeatureValue(feature, "WADMKC") ||
            getFeatureValue(feature, "NAMOBJ"),
        );
      });
    }

    app.sources.hospitals.getFeatures().forEach(function (feature) {
      districts.push(getFeatureDistrict(feature));
    });

    return uniqueSorted(districts);
  }

  function buildHospitalIndex() {
    app.state.hospitalIndex = app.sources.hospitals
      .getFeatures()
      .map(function (feature) {
        var name = getFeatureName(feature);
        var district = getFeatureDistrict(feature);
        var lonLat = getFeatureLonLat(feature);
        return {
          feature: feature,
          name: name,
          district: district,
          lonLat: lonLat,
          searchText: normalize(name + " " + district),
        };
      });
  }

  function populateDistrictFilter() {
    if (!app.ui.districtFilter) {
      return;
    }

    app.state.districts = getDistrictList();
    app.state.districts.forEach(function (district) {
      var option = document.createElement("option");
      option.value = district;
      option.textContent = district;
      app.ui.districtFilter.appendChild(option);
    });
  }

  function passesDistrictFilter(feature) {
    return (
      app.state.activeDistrict === ALL_DISTRICTS ||
      getFeatureDistrict(feature) === app.state.activeDistrict
    );
  }

  function getVisibleHospitalItems() {
    return app.state.hospitalIndex.filter(function (item) {
      return passesDistrictFilter(item.feature);
    });
  }

  function getAnalyticsHospitalItems() {
    if (
      app.layers.hospitals &&
      app.layers.hospitals.getVisible &&
      !app.layers.hospitals.getVisible()
    ) {
      return [];
    }

    return getVisibleHospitalItems();
  }

  function getActiveLayerCount() {
    return Object.keys(app.layers).filter(function (key) {
      return (
        app.layers[key] &&
        app.layers[key].getVisible &&
        app.layers[key].getVisible()
      );
    }).length;
  }

  function updateMapInfo() {
    var hospitalLayerVisible =
      !app.layers.hospitals ||
      !app.layers.hospitals.getVisible ||
      app.layers.hospitals.getVisible();
    var visibleCount = hospitalLayerVisible
      ? getVisibleHospitalItems().length
      : 0;
    var district =
      app.state.activeDistrict === ALL_DISTRICTS
        ? "Semua"
        : app.state.activeDistrict;
    var zoom = app.map && app.map.getView ? app.map.getView().getZoom() : null;

    if (app.ui.infoVisibleHospitals) {
      app.ui.infoVisibleHospitals.textContent = visibleCount;
    }

    if (app.ui.infoActiveDistrict) {
      app.ui.infoActiveDistrict.textContent = district;
    }

    if (app.ui.infoZoomLevel) {
      app.ui.infoZoomLevel.textContent =
        typeof zoom === "number" ? zoom.toFixed(1) : "-";
    }

    if (app.ui.infoNearestHospital) {
      if (
        app.state.nearestHospitalItem &&
        Number.isFinite(app.state.nearestHospitalItem.distanceKm)
      ) {
        app.ui.infoNearestHospital.textContent =
          app.state.nearestHospitalItem.name +
          " (" +
          formatDistance(app.state.nearestHospitalItem.distanceKm) +
          ")";
      } else {
        app.ui.infoNearestHospital.textContent = "Belum dihitung";
      }
    }
  }

  function animateStatValue(element, value) {
    if (!element) {
      return;
    }

    element.textContent = value;

    if (canAnimate()) {
      gsap.fromTo(
        element,
        { y: -4, autoAlpha: 0.65 },
        { y: 0, autoAlpha: 1, duration: 0.24, ease: "power2.out" },
      );
    }
  }

  function showToast(type, title, message) {
    if (!app.ui.toastRegion) {
      return;
    }

    var toast = document.createElement("div");
    var iconName =
      type === "error" ? "error" : type === "success" ? "success" : "info";
    toast.className = "webgis-toast" + (type ? " is-" + type : "");
    toast.innerHTML = [
      '<span class="webgis-icon" aria-hidden="true">' +
        SVG_ICONS[iconName] +
        "</span>",
      "<span><strong>" +
        escapeHtml(title) +
        "</strong><span>" +
        escapeHtml(message) +
        "</span></span>",
    ].join("");
    app.ui.toastRegion.appendChild(toast);

    if (canAnimate()) {
      gsap.fromTo(
        toast,
        { autoAlpha: 0, y: -8, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out" },
      );
    }

    window.setTimeout(
      function () {
        if (canAnimate()) {
          gsap.to(toast, {
            autoAlpha: 0,
            y: -8,
            duration: 0.2,
            ease: "power2.in",
            onComplete: function () {
              toast.remove();
            },
          });
        } else {
          toast.remove();
        }
      },
      type === "error" ? 5200 : 3600,
    );
  }

  function getHospitalTypeBucket(feature) {
    var jenis = normalize(getFeatureValue(feature, "Jenis"));

    if (jenis.indexOf("ibu") !== -1 || jenis.indexOf("anak") !== -1) {
      return "Ibu dan Anak";
    }

    if (jenis.indexOf("khusus") !== -1) {
      return "Khusus";
    }

    if (
      jenis.indexOf("pemerintah") !== -1 ||
      jenis.indexOf("tni") !== -1 ||
      jenis.indexOf("pendidikan") !== -1
    ) {
      return "Pemerintah";
    }

    return "Swasta";
  }

  function getAnalyticsData() {
    var items = getAnalyticsHospitalItems();
    var classCounts = { A: 0, B: 0, C: 0, D: 0 };
    var typeCounts = {
      Pemerintah: 0,
      Swasta: 0,
      Khusus: 0,
      "Ibu dan Anak": 0,
    };
    var districtCounts = {};

    items.forEach(function (item) {
      var kelas = getFeatureValue(item.feature, "Kelas").toUpperCase();
      if (Object.prototype.hasOwnProperty.call(classCounts, kelas)) {
        classCounts[kelas] += 1;
      }

      typeCounts[getHospitalTypeBucket(item.feature)] += 1;
      districtCounts[item.district || "Tidak diketahui"] =
        (districtCounts[item.district || "Tidak diketahui"] || 0) + 1;
    });

    var districts = Object.keys(districtCounts)
      .map(function (district) {
        return { district: district, count: districtCounts[district] };
      })
      .sort(function (a, b) {
        return (
          b.count - a.count || a.district.localeCompare(b.district, "id-ID")
        );
      });

    return {
      total: items.length,
      classCounts: classCounts,
      typeCounts: typeCounts,
      districts: districts,
      topDistrict: districts[0] || null,
      filter:
        app.state.activeDistrict === ALL_DISTRICTS
          ? "Semua kecamatan"
          : app.state.activeDistrict,
    };
  }

  function renderClassAnalytics(data) {
    if (!app.ui.classDonut || !app.ui.classList) {
      return;
    }

    var colors = {
      A: "#0f766e",
      B: "#0891b2",
      C: "#14b8a6",
      D: "#64748b",
    };
    var start = 0;
    var segments = [];
    var total = Math.max(data.total, 1);

    Object.keys(data.classCounts).forEach(function (kelas) {
      var value = data.classCounts[kelas];
      var degrees = (value / total) * 360;
      if (value > 0) {
        segments.push(
          colors[kelas] + " " + start + "deg " + (start + degrees) + "deg",
        );
      }
      start += degrees;
    });

    app.ui.classDonut.style.background = segments.length
      ? "conic-gradient(" + segments.join(", ") + ")"
      : "conic-gradient(rgba(148, 163, 184, 0.24) 0deg 360deg)";
    app.ui.classDonut.setAttribute("data-total", data.total);

    app.ui.classList.innerHTML = Object.keys(data.classCounts)
      .map(function (kelas) {
        return [
          '<div class="webgis-class-item">',
          '<span><i class="webgis-class-dot" style="background:' +
            colors[kelas] +
            '"></i>Kelas ' +
            kelas +
            "</span>",
          "<strong>" + data.classCounts[kelas] + "</strong>",
          "</div>",
        ].join("");
      })
      .join("");
  }

  function renderTypeAnalytics(data) {
    if (!app.ui.typeBadges) {
      return;
    }

    app.ui.typeBadges.innerHTML = Object.keys(data.typeCounts)
      .map(function (type) {
        return (
          '<div class="webgis-type-badge"><span>' +
          escapeHtml(type) +
          "</span><strong>" +
          data.typeCounts[type] +
          "</strong></div>"
        );
      })
      .join("");
  }

  function renderDistrictBars(data) {
    if (!app.ui.districtBarChart) {
      return;
    }

    var top = data.districts.slice(0, 5);
    var max = top.length ? top[0].count : 1;

    if (!top.length) {
      app.ui.districtBarChart.innerHTML =
        '<div class="webgis-detail-empty">Tidak ada rumah sakit terlihat pada filter saat ini.</div>';
      return;
    }

    app.ui.districtBarChart.innerHTML = top
      .map(function (item) {
        var width = Math.max(6, (item.count / max) * 100);
        return [
          '<div class="webgis-bar-row">',
          '<div class="webgis-bar-label"><span>' +
            escapeHtml(item.district) +
            "</span><strong>" +
            item.count +
            "</strong></div>",
          '<div class="webgis-bar-track"><div class="webgis-bar-fill" style="width:' +
            width +
            '%"></div></div>',
          "</div>",
        ].join("");
      })
      .join("");
  }

  function getInsightText(data) {
    if (!data.total) {
      return "Tidak ada rumah sakit terlihat pada konfigurasi filter dan layer saat ini.";
    }

    if (!data.topDistrict) {
      return "Sebaran rumah sakit belum dapat dihitung.";
    }

    return (
      "Sebaran rumah sakit terbanyak saat ini berada di Kecamatan " +
      data.topDistrict.district +
      " dengan " +
      data.topDistrict.count +
      " fasilitas."
    );
  }

  function updateAnalytics() {
    var data = getAnalyticsData();
    app.state.analytics = data;

    if (app.ui.analyticsTotalVisible) {
      app.ui.analyticsTotalVisible.textContent = data.total;
    }

    if (app.ui.analyticsActiveFilter) {
      app.ui.analyticsActiveFilter.textContent = data.filter;
    }

    renderClassAnalytics(data);
    renderTypeAnalytics(data);
    renderDistrictBars(data);

    if (app.ui.analyticsInsight) {
      app.ui.analyticsInsight.textContent = getInsightText(data);
    }

    if (canAnimate() && app.ui.analyticsPanel) {
      var analyticsItems = app.ui.analyticsPanel.querySelectorAll(
        ".webgis-class-item, .webgis-type-badge, .webgis-bar-row",
      );
      if (analyticsItems.length) {
        gsap.fromTo(
          analyticsItems,
          { autoAlpha: 0, y: 6 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.025,
            ease: "power2.out",
          },
        );
      }
    }
  }

  function getAnalyticsSummaryText() {
    var data = app.state.analytics || getAnalyticsData();
    var topDistrict = data.topDistrict
      ? data.topDistrict.district +
        " (" +
        data.topDistrict.count +
        " fasilitas)"
      : "-";
    var nearest = app.state.nearestHospitalItem
      ? app.state.nearestHospitalItem.name +
        " (" +
        formatDistance(app.state.nearestHospitalItem.distanceKm) +
        ")"
      : "Belum dihitung";

    return [
      "Ringkasan WebGIS Rumah Sakit Pekanbaru",
      "Total rumah sakit terlihat: " + data.total,
      "Filter aktif: " + data.filter,
      "Kecamatan teratas: " + topDistrict,
      "RS terdekat: " + nearest,
    ].join("\\n");
  }

  function updateStats() {
    var visibleHospitals = getVisibleHospitalItems();
    var activeDistricts =
      app.state.activeDistrict === ALL_DISTRICTS
        ? app.state.districts.length
        : 1;

    animateStatValue(app.ui.statTotalHospitals, visibleHospitals.length);
    animateStatValue(app.ui.statActiveDistricts, activeDistricts);
    animateStatValue(app.ui.statActiveLayers, getActiveLayerCount());

    if (app.ui.statTotalHospitalsCaption) {
      app.ui.statTotalHospitalsCaption.textContent =
        app.state.activeDistrict === ALL_DISTRICTS
          ? "Titik fasilitas terlihat"
          : "Titik dalam filter";
    }

    if (app.ui.statActiveDistrictsCaption) {
      app.ui.statActiveDistrictsCaption.textContent =
        app.state.activeDistrict === ALL_DISTRICTS
          ? "Kecamatan tersedia"
          : app.state.activeDistrict;
    }

    updateMapInfo();
    updateAnalytics();
  }

  function normalizeStyleResult(result) {
    if (!result) {
      return [];
    }

    return Array.isArray(result) ? result.slice() : [result];
  }

  function createGlowStyle() {
    return new ol.style.Style({
      image: new ol.style.Circle({
        radius: 12,
        stroke: new ol.style.Stroke({
          color: "rgba(8, 145, 178, 0.82)",
          width: 3,
        }),
        fill: new ol.style.Fill({ color: "rgba(20, 184, 166, 0.18)" }),
      }),
    });
  }

  function applyHospitalStyleWrapper() {
    app.state.originalHospitalStyle =
      app.layers.hospitals.getStyle() ||
      (typeof style_TitikPersebaranRumahSakit_5 !== "undefined"
        ? style_TitikPersebaranRumahSakit_5
        : null);

    app.layers.hospitals.setStyle(function (feature, resolution) {
      if (!passesDistrictFilter(feature)) {
        return null;
      }

      var baseStyle =
        typeof app.state.originalHospitalStyle === "function"
          ? app.state.originalHospitalStyle(feature, resolution)
          : app.state.originalHospitalStyle;
      var styles = normalizeStyleResult(baseStyle);

      if (feature === app.state.selectedFeature) {
        styles.unshift(createGlowStyle());
      }

      return styles;
    });
  }

  function createHighlightLayer() {
    if (app.highlightLayer || typeof ol === "undefined") {
      return;
    }

    var pulseStyle = function () {
      var elapsed = Date.now() % 1400;
      var progress = elapsed / 1400;
      var radius = 12 + progress * 15;
      var opacity = 0.36 * (1 - progress);

      return [
        new ol.style.Style({
          image: new ol.style.Circle({
            radius: radius,
            stroke: new ol.style.Stroke({
              color: "rgba(13, 148, 136, " + opacity + ")",
              width: 3,
            }),
            fill: new ol.style.Fill({
              color: "rgba(20, 184, 166, " + opacity * 0.42 + ")",
            }),
          }),
        }),
        new ol.style.Style({
          image: new ol.style.Circle({
            radius: 7,
            stroke: new ol.style.Stroke({ color: "#ffffff", width: 3 }),
            fill: new ol.style.Fill({ color: "#0891b2" }),
          }),
        }),
      ];
    };

    app.highlightLayer = new ol.layer.Vector({
      source: new ol.source.Vector(),
      style: pulseStyle,
      zIndex: 9999,
    });
    app.map.addLayer(app.highlightLayer);

    window.setInterval(function () {
      if (
        app.highlightLayer &&
        app.highlightLayer.getSource().getFeatures().length
      ) {
        app.highlightLayer.changed();
      }
    }, 70);
  }

  function createLocationLayers() {
    if (app.userLayer || typeof ol === "undefined") {
      return;
    }

    app.userLayer = new ol.layer.Vector({
      source: new ol.source.Vector(),
      zIndex: 9998,
      style: function (feature) {
        var kind = feature.get("kind");

        if (kind === "accuracy") {
          return new ol.style.Style({
            stroke: new ol.style.Stroke({
              color: "rgba(2, 132, 199, 0.34)",
              width: 2,
            }),
            fill: new ol.style.Fill({ color: "rgba(14, 165, 233, 0.12)" }),
          });
        }

        return [
          new ol.style.Style({
            image: new ol.style.Circle({
              radius: 12,
              fill: new ol.style.Fill({ color: "rgba(2, 132, 199, 0.22)" }),
              stroke: new ol.style.Stroke({
                color: "rgba(255, 255, 255, 0.9)",
                width: 3,
              }),
            }),
          }),
          new ol.style.Style({
            image: new ol.style.Circle({
              radius: 6,
              fill: new ol.style.Fill({ color: "#0284c7" }),
              stroke: new ol.style.Stroke({ color: "#ffffff", width: 2 }),
            }),
          }),
        ];
      },
    });

    app.routeLayer = new ol.layer.Vector({
      source: new ol.source.Vector(),
      zIndex: 9997,
      style: function (feature) {
        var length = feature.get("distanceLabel") || "Estimasi garis lurus";
        return [
          new ol.style.Style({
            stroke: new ol.style.Stroke({
              color: "rgba(14, 165, 233, 0.72)",
              width: 4,
              lineDash: [10, 10],
            }),
          }),
          new ol.style.Style({
            text: new ol.style.Text({
              text: length,
              placement: "line",
              offsetY: -10,
              fill: new ol.style.Fill({ color: "#0f172a" }),
              stroke: new ol.style.Stroke({
                color: "rgba(255,255,255,0.86)",
                width: 4,
              }),
              font: "700 12px Inter, sans-serif",
            }),
          }),
        ];
      },
    });

    app.map.addLayer(app.routeLayer);
    app.map.addLayer(app.userLayer);
  }

  function setSelectedFeature(feature) {
    app.state.selectedFeature = feature || null;
    app.state.selectedHospitalItem = feature
      ? findHospitalItemByFeature(feature)
      : null;

    if (app.highlightLayer) {
      app.highlightLayer.getSource().clear();
      if (feature) {
        app.highlightLayer.getSource().addFeature(feature);
      }
    }

    app.layers.hospitals.changed();
    updateHospitalDetail();
    drawRouteToSelectedHospital();
    updateMapInfo();
    updateAnalytics();
  }

  function findHospitalItemByFeature(feature) {
    return (
      app.state.hospitalIndex.find(function (item) {
        return item.feature === feature;
      }) || null
    );
  }

  function getDistanceFromUser(item) {
    if (!app.state.userLocation || !item || !item.lonLat) {
      return null;
    }

    return haversineDistance(app.state.userLocation.lonLat, item.lonLat);
  }

  function updateHospitalDetail() {
    var item = app.state.selectedHospitalItem;
    var feature = item && item.feature;

    if (!app.ui.detailPanel || !app.ui.detailEmpty || !app.ui.detailContent) {
      return;
    }

    if (!feature) {
      app.ui.detailEmpty.hidden = false;
      app.ui.detailContent.hidden = true;
      if (app.ui.detailDistance) {
        app.ui.detailDistance.textContent = "Pilih titik";
      }
      return;
    }

    var distance = getDistanceFromUser(item);
    app.ui.detailEmpty.hidden = true;
    app.ui.detailContent.hidden = false;
    expandAccordionForPanel(app.ui.detailPanel);

    if (app.ui.detailName) {
      app.ui.detailName.textContent = item.name || "-";
    }

    if (app.ui.detailClass) {
      app.ui.detailClass.textContent = getFeatureValue(feature, "Kelas")
        ? "Kelas " + getFeatureValue(feature, "Kelas")
        : "Kelas -";
    }

    if (app.ui.detailType) {
      app.ui.detailType.textContent = getFeatureValue(feature, "Jenis") || "-";
    }

    if (app.ui.detailDistrict) {
      app.ui.detailDistrict.textContent = item.district || "-";
    }

    if (app.ui.detailAddress) {
      app.ui.detailAddress.textContent =
        getFeatureValue(feature, "Alamat") || "-";
    }

    if (app.ui.detailDistance) {
      app.ui.detailDistance.textContent =
        distance === null ? "Jarak belum tersedia" : formatDistance(distance);
    }

    if (canAnimate()) {
      gsap.fromTo(
        app.ui.detailContent,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" },
      );
    }
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char];
    });
  }

  function getHospitalImageUrl(name) {
    var direct = hospitalImages[name];
    if (direct) {
      return direct;
    }

    var normalizedName = normalize(name);
    var matchedKey = Object.keys(hospitalImages).find(function (key) {
      return normalize(key) === normalizedName;
    });

    return matchedKey && hospitalImages[matchedKey]
      ? hospitalImages[matchedKey]
      : "";
  }

  function createHospitalImageMarkup(name) {
    var imageUrl = getHospitalImageUrl(name);

    if (!imageUrl) {
      return '<div class="webgis-popup-media"><div class="webgis-popup-placeholder">Gambar rumah sakit belum tersedia</div></div>';
    }

    return [
      '<div class="webgis-popup-media">',
      '<img class="webgis-popup-image" src="' +
        escapeHtml(imageUrl) +
        '" alt="Foto ' +
        escapeHtml(name || "rumah sakit") +
        '" loading="lazy">',
      "</div>",
    ].join("");
  }

  function createHospitalActionsMarkup() {
    return [
      '<div class="webgis-popup-actions">',
      '<button class="webgis-popup-action" type="button" data-popup-action="maps">Buka Google Maps</button>',
      '<button class="webgis-popup-action" type="button" data-popup-action="street-view">Street View</button>',
      "</div>",
    ].join("");
  }

  function createHospitalPopupMarkup(feature) {
    var name = getFeatureName(feature);
    var district = getFeatureDistrict(feature);
    var kelas = getFeatureValue(feature, "Kelas");
    var jenis = getFeatureValue(feature, "Jenis");
    var alamat = getFeatureValue(feature, "Alamat");

    return [
      '<article class="webgis-popup-card">',
      '<h3 class="webgis-popup-title">' +
        escapeHtml(name || "Rumah Sakit") +
        "</h3>",
      '<div class="webgis-popup-badges">',
      kelas
        ? '<span class="webgis-popup-badge">Kelas ' +
          escapeHtml(kelas) +
          "</span>"
        : "",
      jenis
        ? '<span class="webgis-popup-badge">' + escapeHtml(jenis) + "</span>"
        : "",
      "</div>",
      '<div class="webgis-popup-meta">',
      '<div class="webgis-popup-row"><span>Kecamatan</span><strong>' +
        escapeHtml(district || "-") +
        "</strong></div>",
      '<div class="webgis-popup-row"><span>Alamat</span><strong>' +
        escapeHtml(alamat || "-") +
        "</strong></div>",
      "</div>",
      createHospitalImageMarkup(name),
      createHospitalActionsMarkup(),
      "</article>",
    ].join("");
  }

  function animatePopupOpen() {
    if (canAnimate() && app.popup.container) {
      gsap.fromTo(
        app.popup.container,
        { autoAlpha: 0, scale: 0.94, y: 8 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.22, ease: "power2.out" },
      );
    }
  }

  function modernizeGeneratedPopup() {
    if (
      !app.popup.content ||
      app.popup.content.querySelector(".webgis-popup-card")
    ) {
      return;
    }

    var text = app.popup.content.textContent || "";
    if (text.indexOf("Nama Fasilitas Kesehatan") === -1) {
      return;
    }

    var rows = Array.prototype.slice.call(
      app.popup.content.querySelectorAll("tr"),
    );
    var values = {};

    rows.forEach(function (row) {
      var label = row.querySelector("th");
      var value = row.querySelector("td");
      if (label && value) {
        values[label.textContent.trim()] = value.textContent.trim();
      }
    });

    var featureLike = {
      get: function (key) {
        return values[key];
      },
    };

    app.popup.content.innerHTML = createHospitalPopupMarkup(featureLike);
    animatePopupOpen();
  }

  function openHospitalPopup(feature) {
    var geometry =
      feature && feature.getGeometry ? feature.getGeometry() : null;

    if (
      !geometry ||
      !app.popup.container ||
      !app.popup.content ||
      typeof overlayPopup === "undefined"
    ) {
      return;
    }

    app.popup.content.innerHTML = createHospitalPopupMarkup(feature);
    app.popup.container.style.display = "block";
    overlayPopup.setPosition(geometry.getCoordinates());
    animatePopupOpen();
  }

  function drawRouteToSelectedHospital() {
    if (
      !app.routeLayer ||
      !app.state.userLocation ||
      !app.state.selectedHospitalItem ||
      !app.state.selectedHospitalItem.feature
    ) {
      if (app.routeLayer) {
        app.routeLayer.getSource().clear();
      }
      return;
    }

    var hospitalGeometry = app.state.selectedHospitalItem.feature.getGeometry();
    if (!hospitalGeometry) {
      return;
    }

    var routeFeature = new ol.Feature({
      geometry: new ol.geom.LineString([
        app.state.userLocation.coordinate,
        hospitalGeometry.getCoordinates(),
      ]),
      distanceLabel:
        "Estimasi garis lurus: " +
        formatDistance(getDistanceFromUser(app.state.selectedHospitalItem)),
    });

    app.routeLayer.getSource().clear();
    app.routeLayer.getSource().addFeature(routeFeature);
  }

  function getGoogleMapsUrl(item) {
    if (!item || !item.lonLat) {
      return "https://www.google.com/maps";
    }

    var destination = item.lonLat[1] + "," + item.lonLat[0];

    if (app.state.userLocation && app.state.userLocation.lonLat) {
      var origin =
        app.state.userLocation.lonLat[1] +
        "," +
        app.state.userLocation.lonLat[0];
      return (
        "https://www.google.com/maps/dir/?api=1&origin=" +
        encodeURIComponent(origin) +
        "&destination=" +
        encodeURIComponent(destination) +
        "&travelmode=driving"
      );
    }

    return (
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(destination + " " + (item.name || ""))
    );
  }

  function getStreetViewUrl(item) {
    if (!item || !item.lonLat) {
      return "https://www.google.com/maps";
    }

    var viewpoint = item.lonLat[1] + "," + item.lonLat[0];
    return (
      "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
      encodeURIComponent(viewpoint)
    );
  }

  function getPopupHospitalItem() {
    if (app.state.selectedHospitalItem) {
      return app.state.selectedHospitalItem;
    }

    if (app.state.selectedFeature) {
      return {
        feature: app.state.selectedFeature,
        name: getFeatureName(app.state.selectedFeature),
        district: getFeatureDistrict(app.state.selectedFeature),
        lonLat: getFeatureLonLat(app.state.selectedFeature),
      };
    }

    return null;
  }

  function flyToFeature(feature) {
    var geometry =
      feature && feature.getGeometry ? feature.getGeometry() : null;
    var view = app.map.getView();

    if (!geometry || !view) {
      return;
    }

    var coordinate = geometry.getCoordinates();
    view.animate(
      { center: coordinate, duration: 700, easing: ol.easing.easeOut },
      {
        zoom: Math.max(view.getZoom() || 0, 16),
        duration: 450,
        easing: ol.easing.easeOut,
      },
    );
  }

  function selectHospital(feature) {
    if (!feature) {
      return;
    }

    setSelectedFeature(feature);
    flyToFeature(feature);
    openHospitalPopup(feature);
    closeSearchResults();
  }

  function getSearchMatches() {
    var query = normalize(app.state.searchTerm);

    if (!query) {
      return [];
    }

    return getVisibleHospitalItems()
      .filter(function (item) {
        return item.searchText.indexOf(query) !== -1;
      })
      .slice(0, 6);
  }

  function animateSearchResults() {
    if (canAnimate() && app.ui.searchResults) {
      gsap.fromTo(
        app.ui.searchResults,
        { autoAlpha: 0, y: -4 },
        { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" },
      );
      var resultItems = app.ui.searchResults.querySelectorAll(
        ".webgis-search-result",
      );
      if (resultItems.length) {
        gsap.fromTo(
          resultItems,
          { autoAlpha: 0, x: -6 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.18,
            stagger: 0.035,
            ease: "power2.out",
          },
        );
      }
    }
  }

  function renderSearchResults() {
    var results = app.ui.searchResults;
    var input = app.ui.searchInput;

    if (!results || !input) {
      return;
    }

    var matches = getSearchMatches();
    var hasQuery = normalize(app.state.searchTerm).length > 0;

    results.innerHTML = "";

    if (!hasQuery) {
      closeSearchResults();
      return;
    }

    if (!matches.length) {
      var empty = document.createElement("div");
      empty.className = "webgis-search-empty";
      empty.textContent =
        "Tidak ada rumah sakit atau kecamatan yang cocok dengan pencarian.";
      results.appendChild(empty);
    } else {
      matches.forEach(function (item) {
        var button = document.createElement("button");
        button.className = "webgis-search-result";
        button.type = "button";
        button.setAttribute("role", "option");
        button.innerHTML = [
          '<span class="webgis-search-result-icon"><span class="webgis-icon" aria-hidden="true">' +
            SVG_ICONS.hospitals +
            "</span></span>",
          "<span><strong>" +
            escapeHtml(item.name) +
            "</strong><span>" +
            escapeHtml(item.district) +
            "</span></span>",
        ].join("");
        button.addEventListener("click", function () {
          selectHospital(item.feature);
        });
        results.appendChild(button);
      });
    }

    results.classList.add("is-open");
    input.setAttribute("aria-expanded", "true");
    animateSearchResults();
  }

  function closeSearchResults() {
    if (!app.ui.searchResults || !app.ui.searchInput) {
      return;
    }

    app.ui.searchResults.classList.remove("is-open");
    app.ui.searchInput.setAttribute("aria-expanded", "false");
  }

  function setAccordionExpanded(accordion, isExpanded) {
    if (!accordion) {
      return;
    }

    var trigger = accordion.querySelector(".webgis-accordion-trigger");
    accordion.classList.toggle("is-open", Boolean(isExpanded));

    if (trigger) {
      trigger.setAttribute("aria-expanded", String(Boolean(isExpanded)));
    }
  }

  function expandAccordionForPanel(panel) {
    if (!panel || !panel.closest) {
      return;
    }

    setAccordionExpanded(panel.closest("[data-accordion]"), true);
  }

  function initAccordions() {
    app.ui.accordions.forEach(function (accordion) {
      var trigger = accordion.querySelector(".webgis-accordion-trigger");

      if (!trigger) {
        return;
      }

      setAccordionExpanded(accordion, trigger.getAttribute("aria-expanded") === "true");
      trigger.addEventListener("click", function () {
        setAccordionExpanded(
          accordion,
          trigger.getAttribute("aria-expanded") !== "true",
        );
      });
    });
  }

  function initPopupEnhancements() {
    if (app.popup.content) {
      var observer = new MutationObserver(function () {
        modernizeGeneratedPopup();
      });
      observer.observe(app.popup.content, { childList: true, subtree: true });

      app.popup.content.addEventListener("click", function (event) {
        var button = event.target.closest
          ? event.target.closest("[data-popup-action]")
          : null;
        var item = getPopupHospitalItem();

        if (!button || !app.popup.content.contains(button)) {
          return;
        }

        if (!item || !item.lonLat) {
          showToast(
            "error",
            "Koordinat tidak tersedia",
            "Koordinat rumah sakit belum dapat dibaca.",
          );
          return;
        }

        if (button.getAttribute("data-popup-action") === "street-view") {
          window.open(getStreetViewUrl(item), "_blank", "noopener,noreferrer");
        } else {
          window.open(getGoogleMapsUrl(item), "_blank", "noopener,noreferrer");
        }
      });
    }

    if (app.popup.closer && app.popup.container) {
      var originalClose = app.popup.closer.onclick;
      app.popup.closer.addEventListener(
        "click",
        function (event) {
          if (!canAnimate()) {
            return;
          }

          event.preventDefault();
          event.stopImmediatePropagation();
          gsap.to(app.popup.container, {
            autoAlpha: 0,
            scale: 0.96,
            y: 6,
            duration: 0.16,
            ease: "power2.in",
            onComplete: function () {
              if (typeof originalClose === "function") {
                originalClose.call(app.popup.closer);
              } else {
                app.popup.container.style.display = "none";
              }
              gsap.set(app.popup.container, {
                clearProps: "opacity,visibility,scale,transform",
              });
            },
          });
        },
        true,
      );
    }
  }

  function applyDistrictFilter(value) {
    app.state.activeDistrict = value || ALL_DISTRICTS;

    if (
      app.ui.districtFilter &&
      app.ui.districtFilter.value !== app.state.activeDistrict
    ) {
      app.ui.districtFilter.value = app.state.activeDistrict;
    }

    if (
      app.state.selectedFeature &&
      !passesDistrictFilter(app.state.selectedFeature)
    ) {
      setSelectedFeature(null);
    }

    app.layers.hospitals.changed();
    updateStats();
    renderSearchResults();

    if (canAnimate()) {
      gsap.fromTo(
        app.ui.statCards,
        { y: 4 },
        { y: 0, duration: 0.25, stagger: 0.04, ease: "power2.out" },
      );
    }
  }

  function syncLayerToggles() {
    app.ui.layerToggles.forEach(function (toggle) {
      var key = toggle.getAttribute("data-layer-key");
      var layer = app.layers[key];
      var visible = !layer || !layer.getVisible || layer.getVisible();
      toggle.checked = visible;
      toggle
        .closest(".webgis-layer-item")
        .classList.toggle("is-hidden", !visible);
    });
  }

  function initLayerControls() {
    app.ui.layerToggles.forEach(function (toggle) {
      toggle.addEventListener("change", function () {
        var key = toggle.getAttribute("data-layer-key");
        var layer = app.layers[key];

        if (!layer || !layer.setVisible) {
          return;
        }

        layer.setVisible(toggle.checked);
        toggle
          .closest(".webgis-layer-item")
          .classList.toggle("is-hidden", !toggle.checked);
        updateStats();
      });
    });

    syncLayerToggles();
  }

  function initSearch() {
    if (!app.ui.searchInput) {
      return;
    }

    app.ui.searchInput.addEventListener("input", function () {
      app.state.searchTerm = app.ui.searchInput.value;
      renderSearchResults();
    });

    app.ui.searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeSearchResults();
        app.ui.searchInput.blur();
      }

      if (event.key === "Enter") {
        var firstMatch = getSearchMatches()[0];
        if (firstMatch) {
          event.preventDefault();
          selectHospital(firstMatch.feature);
        }
      }
    });

    document.addEventListener("click", function (event) {
      if (app.ui.searchPanel && !app.ui.searchPanel.contains(event.target)) {
        closeSearchResults();
      }
    });
  }

  function initFilters() {
    if (app.ui.districtFilter) {
      app.ui.districtFilter.addEventListener("change", function () {
        applyDistrictFilter(app.ui.districtFilter.value);
      });
    }

    if (app.ui.resetFilter) {
      app.ui.resetFilter.addEventListener("click", function () {
        if (app.ui.searchInput) {
          app.ui.searchInput.value = "";
          app.state.searchTerm = "";
        }

        applyDistrictFilter(ALL_DISTRICTS);
        closeSearchResults();
      });
    }
  }

  function setSidebarExpanded(isExpanded) {
    if (!app.ui.sidebar || !app.ui.sidebarToggle) {
      return;
    }

    var expanded = Boolean(isExpanded);

    app.ui.sidebar.classList.toggle("is-collapsed", !expanded);
    app.ui.sidebar.setAttribute("aria-hidden", String(!expanded));
    if ("inert" in app.ui.sidebar) {
      app.ui.sidebar.inert = !expanded;
    }
    app.ui.sidebarToggle.setAttribute("aria-expanded", String(expanded));
    app.ui.sidebarToggle.setAttribute(
      "aria-label",
      expanded ? "Tutup menu dashboard" : "Buka menu dashboard",
    );
    app.ui.sidebarToggle.classList.toggle("is-active", expanded);
    document.body.classList.toggle("webgis-sidebar-open", expanded);

    if (app.ui.sidebarBackdrop) {
      app.ui.sidebarBackdrop.hidden = !expanded;
    }
  }

  function initResponsiveSidebar() {
    if (!app.ui.sidebarToggle) {
      return;
    }

    app.ui.sidebarToggle.addEventListener("click", function () {
      var isExpanded = app.ui.sidebar
        ? app.ui.sidebar.classList.contains("is-collapsed")
        : false;
      setSidebarExpanded(isExpanded);
    });

    if (app.ui.sidebarBackdrop) {
      app.ui.sidebarBackdrop.addEventListener("click", function () {
        setSidebarExpanded(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") {
        return;
      }

      closeSearchResults();
      setSidebarExpanded(false);
    });

    setSidebarExpanded(false);
  }

  function updateUserLocation(position) {
    var lonLat = [position.coords.longitude, position.coords.latitude];
    var coordinate = ol.proj.fromLonLat(lonLat);
    var accuracy = Number.isFinite(position.coords.accuracy)
      ? position.coords.accuracy
      : 0;
    app.state.userLocation = {
      lonLat: lonLat,
      coordinate: coordinate,
      accuracy: accuracy,
    };

    if (app.userLayer) {
      var source = app.userLayer.getSource();
      source.clear();

      if (accuracy > 0) {
        source.addFeature(
          new ol.Feature({
            kind: "accuracy",
            geometry: new ol.geom.Circle(coordinate, accuracy),
          }),
        );
      }

      source.addFeature(
        new ol.Feature({
          kind: "user",
          geometry: new ol.geom.Point(coordinate),
        }),
      );
    }

    app.map
      .getView()
      .animate(
        { center: coordinate, duration: 650, easing: ol.easing.easeOut },
        {
          zoom: Math.max(app.map.getView().getZoom() || 0, 15),
          duration: 420,
          easing: ol.easing.easeOut,
        },
      );

    updateHospitalDetail();
    drawRouteToSelectedHospital();
    updateMapInfo();
  }

  function locateUser() {
    if (!navigator.geolocation) {
      showToast(
        "error",
        "Lokasi tidak tersedia",
        "Browser ini tidak mendukung geolocation.",
      );
      return;
    }

    showToast(
      "info",
      "Mencari lokasi",
      "Mohon izinkan akses lokasi dari browser.",
    );

    navigator.geolocation.getCurrentPosition(
      function (position) {
        updateUserLocation(position);
        showToast(
          "success",
          "Lokasi ditemukan",
          "Peta diarahkan ke posisi Anda.",
        );
      },
      function (error) {
        var title = "Lokasi tidak tersedia";
        var message = "Tidak dapat membaca lokasi Anda saat ini.";

        if (error && error.code === error.PERMISSION_DENIED) {
          title = "Izin lokasi ditolak";
          message = "Aktifkan izin lokasi di browser untuk memakai fitur ini.";
        } else if (error && error.code === error.POSITION_UNAVAILABLE) {
          message = "Sinyal lokasi belum tersedia. Coba lagi beberapa saat.";
        } else if (error && error.code === error.TIMEOUT) {
          message = "Permintaan lokasi terlalu lama. Silakan coba lagi.";
        }

        showToast("error", title, message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      },
    );
  }

  function getNearestHospital() {
    if (!app.state.userLocation) {
      return null;
    }

    var candidates = getVisibleHospitalItems().filter(function (item) {
      return (
        item.lonLat &&
        (!app.layers.hospitals ||
          !app.layers.hospitals.getVisible ||
          app.layers.hospitals.getVisible())
      );
    });
    var nearest = null;

    candidates.forEach(function (item) {
      var distanceKm = haversineDistance(
        app.state.userLocation.lonLat,
        item.lonLat,
      );
      if (!nearest || distanceKm < nearest.distanceKm) {
        nearest = Object.assign({}, item, { distanceKm: distanceKm });
      }
    });

    return nearest;
  }

  function focusNearestHospital() {
    if (!app.state.userLocation) {
      showToast(
        "info",
        "Aktifkan lokasi",
        "Gunakan tombol Lokasi Saya terlebih dahulu.",
      );
      return;
    }

    var nearest = getNearestHospital();
    if (!nearest) {
      showToast(
        "error",
        "RS tidak ditemukan",
        "Tidak ada rumah sakit terlihat pada filter saat ini.",
      );
      return;
    }

    app.state.nearestHospitalItem = nearest;
    selectHospital(nearest.feature);
    showToast(
      "success",
      "RS terdekat",
      nearest.name +
        " sekitar " +
        formatDistance(nearest.distanceKm) +
        " dari lokasi Anda.",
    );
    updateMapInfo();
  }

  function initDetailActions() {
    if (app.ui.detailFocus) {
      app.ui.detailFocus.addEventListener("click", function () {
        if (!app.state.selectedFeature) {
          showToast(
            "info",
            "Belum ada pilihan",
            "Pilih rumah sakit terlebih dahulu.",
          );
          return;
        }

        flyToFeature(app.state.selectedFeature);
      });
    }

    if (app.ui.detailCopy) {
      app.ui.detailCopy.addEventListener("click", function () {
        var item = app.state.selectedHospitalItem;
        if (!item) {
          showToast(
            "info",
            "Belum ada pilihan",
            "Pilih rumah sakit terlebih dahulu.",
          );
          return;
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(item.name)
            .then(function () {
              showToast("success", "Nama disalin", item.name);
            })
            .catch(function () {
              showToast(
                "error",
                "Gagal menyalin",
                "Clipboard browser tidak mengizinkan aksi ini.",
              );
            });
        } else {
          showToast(
            "error",
            "Clipboard tidak tersedia",
            "Browser ini tidak mendukung salin otomatis.",
          );
        }
      });
    }

    if (app.ui.detailMaps) {
      app.ui.detailMaps.addEventListener("click", function () {
        var item = app.state.selectedHospitalItem;
        if (!item) {
          showToast(
            "info",
            "Belum ada pilihan",
            "Pilih rumah sakit terlebih dahulu.",
          );
          return;
        }

        window.open(getGoogleMapsUrl(item), "_blank", "noopener,noreferrer");
      });
    }

    if (app.ui.detailStreetView) {
      app.ui.detailStreetView.addEventListener("click", function () {
        var item = app.state.selectedHospitalItem;
        if (!item) {
          showToast(
            "info",
            "Belum ada pilihan",
            "Pilih rumah sakit terlebih dahulu.",
          );
          return;
        }

        window.open(getStreetViewUrl(item), "_blank", "noopener,noreferrer");
      });
    }
  }

  function initAnalyticsActions() {
    if (!app.ui.copyAnalyticsSummary) {
      return;
    }

    app.ui.copyAnalyticsSummary.addEventListener("click", function () {
      var summary = getAnalyticsSummaryText();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(summary)
          .then(function () {
            showToast(
              "success",
              "Ringkasan disalin",
              "Ringkasan analitik sudah masuk clipboard.",
            );
          })
          .catch(function () {
            showToast(
              "error",
              "Gagal menyalin",
              "Clipboard browser tidak mengizinkan aksi ini.",
            );
          });
      } else {
        showToast(
          "error",
          "Clipboard tidak tersedia",
          "Browser ini tidak mendukung salin otomatis.",
        );
      }
    });
  }

  function initMapActions() {
    if (app.ui.actionResetView) {
      app.ui.actionResetView.addEventListener("click", function () {
        app.map.getView().fit(INITIAL_EXTENT, {
          size: app.map.getSize(),
          duration: 650,
          easing: ol.easing.easeOut,
        });
      });
    }

    if (app.ui.actionLayerPanel && app.ui.layerPanel) {
      app.ui.actionLayerPanel.addEventListener("click", function () {
        setSidebarExpanded(true);
        expandAccordionForPanel(app.ui.layerPanel);
        app.ui.layerPanel.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      });
    }

    if (app.ui.actionLocateUser) {
      app.ui.actionLocateUser.addEventListener("click", locateUser);
    }

    if (app.ui.actionNearestHospital) {
      app.ui.actionNearestHospital.addEventListener(
        "click",
        focusNearestHospital,
      );
    }
  }

  function initMapInfo() {
    updateMapInfo();
    app.map.on("moveend", updateMapInfo);
    app.map.getView().on("change:resolution", updateMapInfo);
  }

  function initPointerFeedback() {
    app.map.on("pointermove", function (event) {
      if (event.dragging) {
        return;
      }

      var hit = app.map.hasFeatureAtPixel(event.pixel, {
        layerFilter: function (layer) {
          return layer === app.layers.hospitals;
        },
      });

      app.map.getViewport().style.cursor = hit
        ? "pointer"
        : app.map.getViewport().style.cursor;
    });
  }

  function initHospitalMapSelection() {
    app.map.on("singleclick", function (event) {
      var selected = null;

      app.map.forEachFeatureAtPixel(event.pixel, function (feature, layer) {
        if (
          !selected &&
          layer === app.layers.hospitals &&
          feature instanceof ol.Feature &&
          passesDistrictFilter(feature)
        ) {
          selected = feature;
        }
      });

      if (selected) {
        setSelectedFeature(selected);
        updateHospitalDetail();
      }
    });
  }

  function initMicroInteractions() {
    if (!canAnimate()) {
      return;
    }

    var targets = []
      .concat(app.ui.actionButtons)
      .concat(app.ui.statCards)
      .concat(
        Array.prototype.slice.call(
          document.querySelectorAll(".webgis-layer-item, .webgis-info-section"),
        ),
      );

    targets.forEach(function (element) {
      element.addEventListener("mouseenter", function () {
        gsap.to(element, { y: -2, duration: 0.18, ease: "power2.out" });
      });
      element.addEventListener("mouseleave", function () {
        gsap.to(element, { y: 0, duration: 0.18, ease: "power2.out" });
      });
    });

  }

  function initAmbientBackground() {
    if (app.ambientFrame) {
      window.cancelAnimationFrame(app.ambientFrame);
      app.ambientFrame = null;
    }

    if (app.ui.ambientCanvas) {
      app.ui.ambientCanvas.hidden = true;
    }
  }

  function hideLoader() {
    if (!app.ui.loader) {
      return;
    }

    var isComplete = false;
    var complete = function () {
      if (isComplete) {
        return;
      }
      isComplete = true;
      app.ui.loader.style.display = "none";
    };

    if (canAnimate()) {
      window.setTimeout(complete, 2200);
      gsap.to(app.ui.loader.querySelector(".webgis-loader-bar"), {
        width: "100%",
        duration: 0.75,
        ease: "power2.out",
      });
      gsap.to(app.ui.loader, {
        autoAlpha: 0,
        duration: 0.38,
        delay: 1.05,
        ease: "power2.inOut",
        onComplete: complete,
      });
    } else {
      window.setTimeout(complete, 1200);
    }
  }

  function animatePhaseSixUI() {
    return;
  }

  function initPhaseSix() {
    if (!hasRuntime()) {
      return;
    }

    app.phase = 6;
    initInlineIcons();
    initAccordions();
    initTheme();
    buildHospitalIndex();
    populateDistrictFilter();
    applyHospitalStyleWrapper();
    createHighlightLayer();
    createLocationLayers();
    initResponsiveSidebar();
    initSearch();
    initFilters();
    initLayerControls();
    initMapActions();
    initDetailActions();
    initAnalyticsActions();
    initMapInfo();
    initPointerFeedback();
    initHospitalMapSelection();
    initPopupEnhancements();
    initMicroInteractions();
    initAmbientBackground();
    updateStats();
    updateAnalytics();
    animatePhaseSixUI();
    hideLoader();
  }

  initPhaseSix();
})();
