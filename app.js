const elements = {
      pressureAltitude: document.getElementById("pressureAltitude"),
      temperatureSource: document.getElementById("temperatureSource"),
      temperatureF: document.getElementById("temperatureF"),
      windSource: document.getElementById("windSource"),
      metarIcao: document.getElementById("metarIcao"),
      metarIcaoGroup: document.getElementById("metarIcaoGroup"),
      metarActionGroup: document.getElementById("metarActionGroup"),
      metarFetchButton: document.getElementById("metarFetchButton"),
      temperatureStatus: document.getElementById("temperatureStatus"),
      windKnots: document.getElementById("windKnots"),
      windType: document.getElementById("windType"),
      runwayHeading: document.getElementById("runwayHeading"),
      runwayHeadingGroup: document.getElementById("runwayHeadingGroup"),
      grossWeight: document.getElementById("grossWeight"),
      windKnotsLabel: document.getElementById("windKnotsLabel"),
      distanceOutput: document.getElementById("distanceOutput"),
      rangeOutput: document.getElementById("rangeOutput"),
      performanceOutputLabel: document.getElementById("performanceOutputLabel"),
      temperatureInputOutput: document.getElementById("temperatureInputOutput"),
      densityAltitudeOutput: document.getElementById("densityAltitudeOutput"),
      windCorrectionOutput: document.getElementById("windCorrectionOutput"),
      weightCorrectionOutput: document.getElementById("weightCorrectionOutput"),
      speedLabel: document.getElementById("speedLabel"),
      takeoffSpeedOutput: document.getElementById("takeoffSpeedOutput"),
      secondarySpeedRow: document.getElementById("secondarySpeedRow"),
      secondarySpeedLabel: document.getElementById("secondarySpeedLabel"),
      fiftyFootSpeedOutput: document.getElementById("fiftyFootSpeedOutput"),
      chartTrigger: document.getElementById("chartTrigger"),
      chartImage: document.getElementById("chartImage"),
      chartCaption: document.getElementById("chartCaption"),
      chartModal: document.getElementById("chartModal"),
      modalTitle: document.getElementById("modalTitle"),
      modalDescription: document.getElementById("modalDescription"),
      modalChartImage: document.getElementById("modalChartImage"),
      closeModalButton: document.getElementById("closeModalButton"),
      tabFlapsUp: document.getElementById("tabFlapsUp"),
      tabFlaps25: document.getElementById("tabFlaps25"),
      tabGroundRoll: document.getElementById("tabGroundRoll")
    };

    const configs = {
      flapsUp: {
        key: "flapsUp",
        tabLabel: "Flaps Up 50 ft",
        description: "PA-28-181 flaps-up takeoff performance",
        chartSrc: "figure-5-5.png",
        chartAlt: "PA-28-181 flaps-up takeoff performance chart",
        chartCaption: "Source chart: PA-28-181 Figure 5-5, flaps-up takeoff performance. Click to enlarge.",
        modalTitle: "Digital Flaps Up Chart",
        modalDescription: "Enlarged Figure 5-5 view for easier reading.",
        resultLabel: "Estimated Distance",
        speedLabel: "Takeoff airspeed",
        secondarySpeedLabel: "Airspeed at 50 ft",
        showSecondarySpeed: true,
        tailwindAllowed: true,
        defaults: {
          pressureAltitude: 2000,
          temperatureSource: "manual",
          temperatureF: 70,
          windSource: "manual",
          metarIcao: "",
          runwayHeading: 360,
          metarFetchPending: false,
          metarStatusMessage: "",
          metarStatusError: false,
          lastMetarData: null,
          windKnots: 15,
          windType: "headwind",
          grossWeight: 2400
        },
        limits: {
          pressureAltitude: { min: 0, max: 7000 },
          temperatureF: { min: -40, max: 80 },
          grossWeight: { min: 2050, max: 2550 },
          headwind: { min: 0, max: 15 },
          tailwind: { min: 0, max: 5 },
          distance: { min: 1600, max: 4400 }
        },
        distanceStep: 50,
        marginStep: 50,
        marginMin: 100,
        speedRows: [
          { weight: 2050, primaryMph: 55, fiftyFootMph: 60 },
          { weight: 2150, primaryMph: 56, fiftyFootMph: 62 },
          { weight: 2250, primaryMph: 57, fiftyFootMph: 63 },
          { weight: 2350, primaryMph: 58, fiftyFootMph: 64 },
          { weight: 2450, primaryMph: 59, fiftyFootMph: 65 },
          { weight: 2550, primaryMph: 61, fiftyFootMph: 67 }
        ],
        calmModelCoefficients: [
          1577.91129207605,
          -103.854316083759,
          -6.117967501885,
          114.402632953171,
          13.049242519776,
          9.328799062456,
          0.146862837288,
          -0.110046576319
        ],
        headwindAnchors: [
          { pressureAltitude: 1000, temperatureF: 40, grossWeight: 2400, windKnots: 10, distance: 1600 },
          { pressureAltitude: 2000, temperatureF: 70, grossWeight: 2400, windKnots: 15, distance: 1900 },
          { pressureAltitude: 4000, temperatureF: 60, grossWeight: 2500, windKnots: 10, distance: 3050 },
          { pressureAltitude: 6000, temperatureF: 60, grossWeight: 2400, windKnots: 10, distance: 3400 }
        ],
        tailwindAnchor: {
          pressureAltitude: 2000,
          temperatureF: 80,
          grossWeight: 2550,
          windKnots: 5,
          distance: 3500
        },
        featureBuilder(pressureAltitude, temperatureF, grossWeight) {
          const pressureAltitudeK = pressureAltitude / 1000;
          const weightDeltaHundreds = (grossWeight - 2400) / 100;

          return [
            1,
            pressureAltitudeK,
            temperatureF,
            weightDeltaHundreds,
            pressureAltitudeK * temperatureF,
            pressureAltitudeK * pressureAltitudeK,
            temperatureF * temperatureF,
            pressureAltitudeK * temperatureF * temperatureF
          ];
        }
      },
      flaps25: {
        key: "flaps25",
        tabLabel: "25 Deg Flaps 50 ft",
        description: "PA-28-181 25 Deg flaps takeoff performance",
        chartSrc: "figure-5-7.png",
        chartAlt: "PA-28-181 25 degree flaps takeoff performance chart",
        chartCaption: "Source chart: PA-28-181 Figure 5-7, 25 Deg flaps takeoff performance. Click to enlarge.",
        modalTitle: "Digital 25 Deg Flaps Chart",
        modalDescription: "Enlarged Figure 5-7 view for easier reading.",
        resultLabel: "Estimated Distance",
        speedLabel: "Liftoff airspeed",
        secondarySpeedLabel: "Airspeed at 50 ft",
        showSecondarySpeed: true,
        tailwindAllowed: true,
        defaults: {
          pressureAltitude: 2000,
          temperatureSource: "manual",
          temperatureF: 70,
          windSource: "manual",
          metarIcao: "",
          runwayHeading: 360,
          metarFetchPending: false,
          metarStatusMessage: "",
          metarStatusError: false,
          lastMetarData: null,
          windKnots: 8,
          windType: "headwind",
          grossWeight: 2400
        },
        limits: {
          pressureAltitude: { min: 0, max: 7000 },
          temperatureF: { min: -40, max: 80 },
          grossWeight: { min: 2050, max: 2550 },
          headwind: { min: 0, max: 15 },
          tailwind: { min: 0, max: 5 },
          distance: { min: 1000, max: 3800 }
        },
        distanceStep: 10,
        marginStep: 10,
        marginMin: 80,
        speedRows: [
          { weight: 2050, primaryMph: 47, fiftyFootMph: 52 },
          { weight: 2150, primaryMph: 49, fiftyFootMph: 54 },
          { weight: 2250, primaryMph: 50, fiftyFootMph: 55 },
          { weight: 2350, primaryMph: 52, fiftyFootMph: 57 },
          { weight: 2450, primaryMph: 54, fiftyFootMph: 59 },
          { weight: 2550, primaryMph: 56, fiftyFootMph: 62 }
        ],
        calmModelCoefficients: [
          849.894922046821,
          97.001205545509,
          8.128940423244,
          100,
          2.476286186729,
          22.667921085643,
          0.04684216314,
          16.568919733477,
          -0.022952710848
        ],
        headwindAnchors: [
          { pressureAltitude: 2000, temperatureF: 70, grossWeight: 2400, windKnots: 8, distance: 1860 },
          { pressureAltitude: 4000, temperatureF: 60, grossWeight: 2550, windKnots: 10, distance: 2550 }
        ],
        tailwindAnchor: {
          pressureAltitude: 2000,
          temperatureF: 80,
          grossWeight: 2550,
          windKnots: 5,
          distance: 3000
        },
        featureBuilder(pressureAltitude, temperatureF, grossWeight) {
          const pressureAltitudeK = pressureAltitude / 1000;
          const weightDeltaHundreds = (grossWeight - 2400) / 100;

          return [
            1,
            pressureAltitudeK,
            temperatureF,
            weightDeltaHundreds,
            pressureAltitudeK * temperatureF,
            pressureAltitudeK * pressureAltitudeK,
            temperatureF * temperatureF,
            pressureAltitudeK * weightDeltaHundreds,
            pressureAltitudeK * temperatureF * temperatureF
          ];
        }
      },
      groundRoll: {
        key: "groundRoll",
        tabLabel: "Ground Roll",
        description: "PA-28-181 flaps-up takeoff ground roll",
        chartSrc: "figure-5-6.png",
        chartAlt: "PA-28-181 flaps-up takeoff ground roll chart",
        chartCaption: "Source chart: PA-28-181 Figure 5-6, flaps-up takeoff ground roll. Click to enlarge.",
        modalTitle: "Digital Ground Roll Chart",
        modalDescription: "Enlarged Figure 5-6 view for easier reading.",
        resultLabel: "Estimated Ground Roll",
        speedLabel: "Liftoff airspeed",
        secondarySpeedLabel: "Airspeed at 50 ft",
        showSecondarySpeed: false,
        tailwindAllowed: false,
        defaults: {
          pressureAltitude: 2000,
          temperatureSource: "manual",
          temperatureF: 70,
          windSource: "manual",
          metarIcao: "",
          runwayHeading: 360,
          metarFetchPending: false,
          metarStatusMessage: "",
          metarStatusError: false,
          lastMetarData: null,
          windKnots: 8,
          windType: "headwind",
          grossWeight: 2400
        },
        limits: {
          pressureAltitude: { min: 0, max: 7000 },
          temperatureF: { min: -40, max: 80 },
          grossWeight: { min: 2050, max: 2550 },
          headwind: { min: 0, max: 15 },
          tailwind: { min: 0, max: 0 },
          distance: { min: 400, max: 2400 }
        },
        distanceStep: 25,
        marginStep: 25,
        marginMin: 50,
        speedRows: [
          { weight: 2050, primaryMph: 55, fiftyFootMph: 55 },
          { weight: 2150, primaryMph: 56, fiftyFootMph: 56 },
          { weight: 2250, primaryMph: 57, fiftyFootMph: 57 },
          { weight: 2350, primaryMph: 58, fiftyFootMph: 58 },
          { weight: 2450, primaryMph: 59, fiftyFootMph: 59 },
          { weight: 2550, primaryMph: 61, fiftyFootMph: 61 }
        ],
        calmModelCoefficients: [
          805.54970609413,
          -53.019339057906,
          -3.123323185394,
          58.404428572516,
          6.661853254581,
          4.762505586157,
          0.074975897573,
          -0.056180589907
        ],
        headwindAnchors: [
          { pressureAltitude: 2000, temperatureF: 70, grossWeight: 2400, windKnots: 8, distance: 1100 }
        ],
        tailwindAnchor: {
          pressureAltitude: 2000,
          temperatureF: 70,
          grossWeight: 2400,
          windKnots: 0,
          distance: 1250
        },
        featureBuilder(pressureAltitude, temperatureF, grossWeight) {
          const pressureAltitudeK = pressureAltitude / 1000;
          const weightDeltaHundreds = (grossWeight - 2400) / 100;

          return [
            1,
            pressureAltitudeK,
            temperatureF,
            weightDeltaHundreds,
            pressureAltitudeK * temperatureF,
            pressureAltitudeK * pressureAltitudeK,
            temperatureF * temperatureF,
            pressureAltitudeK * temperatureF * temperatureF
          ];
        }
      }
    };

    const tabStates = {
      flapsUp: { ...configs.flapsUp.defaults },
      flaps25: { ...configs.flaps25.defaults },
      groundRoll: { ...configs.groundRoll.defaults }
    };

    let activeTabKey = "flapsUp";

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    function roundToNearest(value, step) {
      return Math.round(value / step) * step;
    }

    function formatSignedFeet(value) {
      return `${roundToNearest(value, 50).toLocaleString()} ft`;
    }

    function sanitizeNumericInput(element, min, max) {
      const rawValue = Number(element.value);
      const normalizedValue = clamp(Number.isFinite(rawValue) ? rawValue : min, min, max);
      element.value = String(normalizedValue);
      return normalizedValue;
    }

    function sanitizeIcaoInput(element) {
      const normalizedValue = String(element.value || "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 4);
      element.value = normalizedValue;
      return normalizedValue;
    }

    function setTemperatureStatus(message, isError = false) {
      elements.temperatureStatus.textContent = message;
      elements.temperatureStatus.classList.toggle("is-error", isError);
    }

    function sanitizeRunwayHeadingInput(element) {
      const rawValue = Number(element.value);
      let normalizedValue = Number.isFinite(rawValue) ? Math.round(rawValue) : 360;
      normalizedValue = clamp(normalizedValue, 1, 360);
      element.value = String(normalizedValue);
      return normalizedValue;
    }

    function formatRunwayHeading(runwayHeading) {
      return String(runwayHeading).padStart(3, "0");
    }

    function calculateMetarWindSelection(config, station, runwayHeading, metarData) {
      const stationLabel = station && station.length === 4 ? station : "METAR";

      if (!metarData || metarData.station !== stationLabel) {
        return {
          windType: "calm",
          windKnots: 0,
          displayText: "Calm wind (awaiting METAR fetch)",
          messagePart: ""
        };
      }

      const windSpeedKnots = Number(metarData.windSpeedKnots);
      const windGustKnots = Number(metarData.windGustKnots);
      const hasGust = Number.isFinite(windGustKnots) && windGustKnots > 0;
      const gustMessage = hasGust ? ` Gusts to ${windGustKnots.toFixed(1)} kt were reported but are not used by the model.` : "";

      if (!Number.isFinite(windSpeedKnots) || windSpeedKnots <= 0) {
        return {
          windType: "calm",
          windKnots: 0,
          displayText: `Calm wind (${stationLabel} METAR)`,
          messagePart: `${stationLabel} METAR wind is calm. Model wind now set to calm.${gustMessage}`
        };
      }

      if (metarData.windIsVariable) {
        return {
          windType: "calm",
          windKnots: 0,
          displayText: `Calm wind (${stationLabel} METAR variable)`,
          messagePart: `${stationLabel} METAR wind is variable at ${windSpeedKnots.toFixed(1)} kt. Model wind defaulted to calm because a runway-relative component cannot be determined.${gustMessage}`
        };
      }

      const windDirectionDegrees = Number(metarData.windDirectionDegrees);

      if (!Number.isFinite(windDirectionDegrees)) {
        return {
          windType: "calm",
          windKnots: 0,
          displayText: `Calm wind (${stationLabel} METAR direction unavailable)`,
          messagePart: `${stationLabel} METAR wind direction could not be read. Model wind defaulted to calm.${gustMessage}`
        };
      }

      const angleDifference = Math.abs((((windDirectionDegrees - runwayHeading) % 360) + 540) % 360 - 180);
      const componentKnots = windSpeedKnots * Math.cos(angleDifference * Math.PI / 180);
      const roundedComponentKnots = Math.round(componentKnots);
      const runwayLabel = formatRunwayHeading(runwayHeading);

      if (Math.abs(componentKnots) < 0.5 || roundedComponentKnots === 0) {
        return {
          windType: "calm",
          windKnots: 0,
          displayText: `Calm wind (${stationLabel} METAR, runway ${runwayLabel})`,
          messagePart: `${stationLabel} METAR wind ${windDirectionDegrees.toFixed(0)} deg at ${windSpeedKnots.toFixed(1)} kt rounds to calm for runway ${runwayLabel}.${gustMessage}`
        };
      }

      if (componentKnots > 0) {
        const clampedHeadwind = clamp(roundedComponentKnots, config.limits.headwind.min, config.limits.headwind.max);
        const limitMessage = clampedHeadwind !== roundedComponentKnots
          ? ` Defaulted to the chart headwind limit of ${clampedHeadwind} kt.`
          : "";

        return {
          windType: "headwind",
          windKnots: clampedHeadwind,
          displayText: `${clampedHeadwind} kt headwind (${stationLabel} METAR, runway ${runwayLabel})`,
          messagePart: `${stationLabel} METAR wind ${windDirectionDegrees.toFixed(0)} deg at ${windSpeedKnots.toFixed(1)} kt. Model wind now set to ${clampedHeadwind} kt headwind for runway ${runwayLabel}.${limitMessage}${gustMessage}`
        };
      }

      const roundedTailwind = Math.abs(roundedComponentKnots);
      const clampedTailwind = clamp(roundedTailwind, config.limits.tailwind.min, config.limits.tailwind.max);
      const limitMessage = clampedTailwind !== roundedTailwind
        ? ` Defaulted to the chart tailwind limit of ${clampedTailwind} kt.`
        : "";

      return {
        windType: "tailwind",
        windKnots: clampedTailwind,
        displayText: `${clampedTailwind} kt tailwind (${stationLabel} METAR, runway ${runwayLabel})`,
        messagePart: `${stationLabel} METAR wind ${windDirectionDegrees.toFixed(0)} deg at ${windSpeedKnots.toFixed(1)} kt. Model wind now set to ${clampedTailwind} kt tailwind for runway ${runwayLabel}.${limitMessage}${gustMessage}`
      };
    }

    function interpolate(value, minInput, maxInput, minOutput, maxOutput) {
      const ratio = (value - minInput) / (maxInput - minInput);
      return minOutput + ratio * (maxOutput - minOutput);
    }

    function estimateSpeeds(config, grossWeight) {
      const rows = config.speedRows;
      const clampedWeight = clamp(grossWeight, rows[0].weight, rows[rows.length - 1].weight);

      for (let index = 0; index < rows.length - 1; index += 1) {
        const current = rows[index];
        const next = rows[index + 1];

        if (clampedWeight >= current.weight && clampedWeight <= next.weight) {
          const primaryMph = interpolate(
            clampedWeight,
            current.weight,
            next.weight,
            current.primaryMph,
            next.primaryMph
          );
          const fiftyFootMph = interpolate(
            clampedWeight,
            current.weight,
            next.weight,
            current.fiftyFootMph,
            next.fiftyFootMph
          );

          return {
            primaryMph: roundToNearest(primaryMph, 1),
            primaryKnots: roundToNearest(primaryMph / 1.15078, 1),
            fiftyFootMph: roundToNearest(fiftyFootMph, 1),
            fiftyFootKnots: roundToNearest(fiftyFootMph / 1.15078, 1)
          };
        }
      }

      const finalRow = rows[rows.length - 1];
      return {
        primaryMph: finalRow.primaryMph,
        primaryKnots: roundToNearest(finalRow.primaryMph / 1.15078, 1),
        fiftyFootMph: finalRow.fiftyFootMph,
        fiftyFootKnots: roundToNearest(finalRow.fiftyFootMph / 1.15078, 1)
      };
    }

    function estimateCalmDistance(config, pressureAltitude, temperatureF, grossWeight) {
      const features = config.featureBuilder(pressureAltitude, temperatureF, grossWeight);
      return features.reduce((sum, feature, index) => sum + (feature * config.calmModelCoefficients[index]), 0);
    }

    function estimateHeadwindPercentPerKnot(config, pressureAltitude, temperatureF, grossWeight) {
      let weightedEffectSum = 0;
      let weightedDistanceSum = 0;

      for (const anchor of config.headwindAnchors) {
        const anchorCalmDistance = estimateCalmDistance(
          config,
          anchor.pressureAltitude,
          anchor.temperatureF,
          anchor.grossWeight
        );
        const percentPerKnot = ((anchorCalmDistance - anchor.distance) / anchorCalmDistance) / anchor.windKnots;

        const altitudeDelta = (pressureAltitude - anchor.pressureAltitude) / 2500;
        const temperatureDelta = (temperatureF - anchor.temperatureF) / 25;
        const weightDelta = (grossWeight - anchor.grossWeight) / 200;
        const normalizedDistance = Math.sqrt(
          (altitudeDelta * altitudeDelta) +
          (temperatureDelta * temperatureDelta) +
          (weightDelta * weightDelta)
        );

        if (normalizedDistance < 0.0001) {
          return percentPerKnot;
        }

        const weight = 1 / Math.pow(normalizedDistance, 2);
        weightedEffectSum += weight * percentPerKnot;
        weightedDistanceSum += weight;
      }

      return weightedEffectSum / weightedDistanceSum;
    }

    function estimateTailwindPercentPerKnot(config) {
      if (!config.tailwindAllowed || config.tailwindAnchor.windKnots <= 0) {
        return 0;
      }

      const calmDistance = estimateCalmDistance(
        config,
        config.tailwindAnchor.pressureAltitude,
        config.tailwindAnchor.temperatureF,
        config.tailwindAnchor.grossWeight
      );

      return ((config.tailwindAnchor.distance - calmDistance) / calmDistance) / config.tailwindAnchor.windKnots;
    }

    function syncWindInputForType(config, isWindDerived = false) {
      const windType = elements.windType.value;
      let maxWind = config.limits.headwind.max;
      let label = isWindDerived ? "Wind component from METAR (kt)" : "Wind (kt, 0-15)";
      let isDisabled = false;

      if (windType === "tailwind") {
        maxWind = config.limits.tailwind.max;
        label = isWindDerived ? "Wind component from METAR (kt)" : "Wind (kt, 0-5)";
      } else if (windType === "calm") {
        maxWind = 0;
        label = isWindDerived ? "Wind component from METAR (kt)" : "Wind (kt, calm)";
        isDisabled = true;
      }

      const currentValue = Math.max(0, Number(elements.windKnots.value) || 0);
      const clampedValue = clamp(currentValue, 0, maxWind);

      elements.windKnots.max = String(maxWind);
      elements.windKnots.value = String(clampedValue);
      elements.windKnots.disabled = isDisabled || isWindDerived;
      elements.windKnots.readOnly = isWindDerived;
      elements.windKnotsLabel.textContent = label;

      return clampedValue;
    }

    function updateWeatherSourceUI(state) {
      const usingMetarTemperature = state.temperatureSource === "metar";
      const usingMetarWind = state.windSource === "metar";
      const usingMetar = usingMetarTemperature || usingMetarWind;
      const stationLabel = state.metarIcao || "selected airport";

      elements.metarIcaoGroup.classList.toggle("field-hidden", !usingMetar);
      elements.metarActionGroup.classList.toggle("field-hidden", !usingMetar);
      elements.runwayHeadingGroup.classList.toggle("field-hidden", !usingMetarWind);
      elements.temperatureF.readOnly = usingMetarTemperature;
      elements.windType.disabled = usingMetarWind;
      elements.runwayHeading.disabled = !usingMetarWind;
      elements.metarFetchButton.disabled = !usingMetar || state.metarFetchPending;
      elements.metarFetchButton.textContent = state.metarFetchPending ? "Fetching current METAR..." : "Use current METAR";

      if (!usingMetar) {
        setTemperatureStatus("Manual weather entry active.");
        return;
      }

      if (state.metarFetchPending) {
        setTemperatureStatus(`Looking up current METAR for ${stationLabel}.`);
        return;
      }

      if (state.metarStatusMessage) {
        setTemperatureStatus(state.metarStatusMessage, state.metarStatusError);
        return;
      }

      if (window.location.protocol === "file:") {
        setTemperatureStatus(
          "Current METAR lookup needs the packaged launcher. Open takeoff-performance-live.vbs, then use the page at http://localhost:8765/.",
          true
        );
        return;
      }

      if (state.metarIcao.length === 4 && usingMetarWind) {
        setTemperatureStatus(`Ready to fetch current METAR for ${state.metarIcao} and compute runway-relative wind for heading ${formatRunwayHeading(state.runwayHeading)}.`);
        return;
      }

      if (state.metarIcao.length === 4) {
        setTemperatureStatus(`Ready to fetch current METAR for ${state.metarIcao}.`);
        return;
      }

      if (usingMetarWind) {
        setTemperatureStatus("Enter a 4-letter ICAO identifier, set the runway heading, then select Use current METAR.");
        return;
      }

      setTemperatureStatus("Enter a 4-letter ICAO identifier, then select Use current METAR.");
    }

    function applyConfigToUI(config) {
      elements.chartImage.src = config.chartSrc;
      elements.chartImage.alt = config.chartAlt;
      elements.chartCaption.textContent = config.chartCaption;
      elements.modalChartImage.src = config.chartSrc;
      elements.modalChartImage.alt = `Enlarged ${config.chartAlt}`;
      elements.modalTitle.textContent = config.modalTitle;
      elements.modalDescription.textContent = config.modalDescription;
      elements.performanceOutputLabel.textContent = config.resultLabel;
      elements.speedLabel.textContent = config.speedLabel;
      elements.secondarySpeedLabel.textContent = config.secondarySpeedLabel;
      elements.secondarySpeedRow.classList.toggle("field-hidden", !config.showSecondarySpeed);

      elements.pressureAltitude.min = String(config.limits.pressureAltitude.min);
      elements.pressureAltitude.max = String(config.limits.pressureAltitude.max);
      elements.temperatureF.min = String(config.limits.temperatureF.min);
      elements.temperatureF.max = String(config.limits.temperatureF.max);
      elements.grossWeight.min = String(config.limits.grossWeight.min);
      elements.grossWeight.max = String(config.limits.grossWeight.max);

      const tailwindOption = elements.windType.querySelector('option[value="tailwind"]');
      tailwindOption.disabled = !config.tailwindAllowed;
      tailwindOption.hidden = !config.tailwindAllowed;

      if (!config.tailwindAllowed && elements.windType.value === "tailwind") {
        elements.windType.value = "headwind";
      }
    }

    function loadStateIntoInputs() {
      const state = tabStates[activeTabKey];
      elements.pressureAltitude.value = String(state.pressureAltitude);
      elements.temperatureSource.value = state.temperatureSource;
      elements.temperatureF.value = String(state.temperatureF);
      elements.windSource.value = state.windSource;
      elements.metarIcao.value = state.metarIcao;
      elements.windKnots.value = String(state.windKnots);
      elements.windType.value = state.windType;
      elements.runwayHeading.value = String(state.runwayHeading);
      elements.grossWeight.value = String(state.grossWeight);
    }

    function updateTabButtons() {
      const tabButtons = [
        { key: "flapsUp", element: elements.tabFlapsUp },
        { key: "flaps25", element: elements.tabFlaps25 },
        { key: "groundRoll", element: elements.tabGroundRoll }
      ];

      tabButtons.forEach(({ key, element }) => {
        const isActive = activeTabKey === key;
        element.classList.toggle("is-active", isActive);
        element.setAttribute("aria-selected", String(isActive));
      });
    }

    function render() {
      const config = configs[activeTabKey];
      const state = tabStates[activeTabKey];

      applyConfigToUI(config);

      const pressureAltitude = sanitizeNumericInput(
        elements.pressureAltitude,
        config.limits.pressureAltitude.min,
        config.limits.pressureAltitude.max
      );
      const temperatureSource = elements.temperatureSource.value === "metar" ? "metar" : "manual";
      const windSource = elements.windSource.value === "metar" ? "metar" : "manual";
      const metarIcao = sanitizeIcaoInput(elements.metarIcao);
      const runwayHeading = sanitizeRunwayHeadingInput(elements.runwayHeading);
      const temperatureF = sanitizeNumericInput(
        elements.temperatureF,
        config.limits.temperatureF.min,
        config.limits.temperatureF.max
      );
      const grossWeight = sanitizeNumericInput(
        elements.grossWeight,
        config.limits.grossWeight.min,
        config.limits.grossWeight.max
      );

      let metarWindSelection = null;
      if (windSource === "metar") {
        metarWindSelection = calculateMetarWindSelection(config, metarIcao, runwayHeading, state.lastMetarData);
        elements.windType.value = metarWindSelection.windType;
        elements.windKnots.value = String(metarWindSelection.windKnots);
      }

      const windType = elements.windType.value;
      const windKnots = syncWindInputForType(config, windSource === "metar");

      state.pressureAltitude = pressureAltitude;
      state.temperatureSource = temperatureSource;
      state.temperatureF = temperatureF;
      state.windSource = windSource;
      state.metarIcao = metarIcao;
      state.runwayHeading = runwayHeading;
      state.windKnots = windKnots;
      state.windType = windType;
      state.grossWeight = grossWeight;

      updateWeatherSourceUI(state);

      const isaTempF = 59 - (3.57 * pressureAltitude / 1000);
      const densityAltitude = pressureAltitude + 120 * (temperatureF - isaTempF);
      const calmDistance = estimateCalmDistance(config, pressureAltitude, temperatureF, grossWeight);
      const tailwindPercentPerKnot = estimateTailwindPercentPerKnot(config);
      let windFactor = 1;

      if (windType === "headwind") {
        const headwindPercentPerKnot = clamp(
          estimateHeadwindPercentPerKnot(config, pressureAltitude, temperatureF, grossWeight),
          0.002,
          0.03
        );
        windFactor = 1 - (headwindPercentPerKnot * windKnots);
      } else if (windType === "tailwind") {
        windFactor = 1 + (tailwindPercentPerKnot * windKnots);
      }
      windFactor = clamp(windFactor, 0.55, 1.9);

      const rawDistance = calmDistance * windFactor;
      const roundedDistance = clamp(
        roundToNearest(rawDistance, config.distanceStep),
        config.limits.distance.min,
        config.limits.distance.max
      );
      const margin = Math.max(config.marginMin, roundToNearest(roundedDistance * 0.05, config.marginStep));
      const minRange = roundedDistance - margin;
      const maxRange = roundedDistance + margin;
      const speeds = estimateSpeeds(config, grossWeight);

      elements.distanceOutput.textContent = `${roundedDistance.toLocaleString()} ft`;
      elements.rangeOutput.textContent = `Suggested reading range: ${minRange.toLocaleString()} to ${maxRange.toLocaleString()} ft`;
      if (temperatureSource === "metar") {
        const stationLabel = metarIcao.length === 4 ? metarIcao : "METAR";
        elements.temperatureInputOutput.textContent = `${temperatureF} F (${stationLabel} METAR)`;
      } else {
        elements.temperatureInputOutput.textContent = `${temperatureF} F (manual)`;
      }
      elements.densityAltitudeOutput.textContent = formatSignedFeet(densityAltitude);
      elements.weightCorrectionOutput.textContent = `${grossWeight} lb`;
      elements.takeoffSpeedOutput.textContent = `${speeds.primaryMph} mph IAS (${speeds.primaryKnots} kt IAS)`;
      elements.fiftyFootSpeedOutput.textContent = `${speeds.fiftyFootMph} mph IAS (${speeds.fiftyFootKnots} kt IAS)`;

      if (windSource === "metar" && metarWindSelection) {
        elements.windCorrectionOutput.textContent = metarWindSelection.displayText;
      } else if (windType === "calm") {
        elements.windCorrectionOutput.textContent = "Calm wind (no correction)";
      } else {
        elements.windCorrectionOutput.textContent = `${windKnots} kt ${windType} (manual)`;
      }
    }

    async function fetchMetarConditions() {
      const config = configs[activeTabKey];
      const state = tabStates[activeTabKey];
      const station = sanitizeIcaoInput(elements.metarIcao);
      const runwayHeading = sanitizeRunwayHeadingInput(elements.runwayHeading);

      const usingMetarTemperature = elements.temperatureSource.value === "metar";
      const usingMetarWind = elements.windSource.value === "metar";

      state.metarIcao = station;
      state.runwayHeading = runwayHeading;

      if (!usingMetarTemperature && !usingMetarWind) {
        state.metarFetchPending = false;
        state.metarStatusMessage = "Select Current METAR for temperature, wind, or both before using current METAR.";
        state.metarStatusError = true;
        render();
        return;
      }

      if (window.location.protocol === "file:") {
        state.metarFetchPending = false;
        state.metarStatusMessage = "Current METAR lookup needs the packaged launcher. Open takeoff-performance-live.vbs, then use the page at http://localhost:8765/.";
        state.metarStatusError = true;
        render();
        return;
      }

      if (station.length !== 4) {
        state.metarFetchPending = false;
        state.metarStatusMessage = "Enter a valid 4-letter ICAO identifier before using current METAR.";
        state.metarStatusError = true;
        render();
        return;
      }

      if (usingMetarWind && (!Number.isFinite(runwayHeading) || runwayHeading < 1 || runwayHeading > 360)) {
        state.metarFetchPending = false;
        state.metarStatusMessage = "Enter a valid runway heading from 1 to 360 degrees before using current METAR wind.";
        state.metarStatusError = true;
        render();
        return;
      }

      state.metarFetchPending = true;
      state.metarStatusMessage = "";
      state.metarStatusError = false;
      render();

      try {
        const response = await fetch(`/api/metar-temperature?station=${encodeURIComponent(station)}`, {
          headers: {
            Accept: "application/json"
          }
        });
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error || `METAR lookup failed with status ${response.status}.`);
        }

        state.lastMetarData = payload;
        state.metarFetchPending = false;

        const messageParts = [];

        if (usingMetarTemperature) {
          const temperatureC = Number(payload.temperatureC);
          const fetchedTemperatureF = Number(payload.temperatureF);

          if (!Number.isFinite(temperatureC) || !Number.isFinite(fetchedTemperatureF)) {
            throw new Error("METAR lookup returned an invalid temperature.");
          }

          const clampedTemperatureF = clamp(
            Math.round(fetchedTemperatureF),
            config.limits.temperatureF.min,
            config.limits.temperatureF.max
          );
          const clampedMessage = clampedTemperatureF !== Math.round(fetchedTemperatureF)
            ? ` Defaulted to the chart temperature limit of ${clampedTemperatureF} F.`
            : "";

          elements.temperatureF.value = String(clampedTemperatureF);
          state.temperatureF = clampedTemperatureF;
          messageParts.push(
            `${station} current METAR temperature loaded: ${temperatureC.toFixed(1)} C / ${fetchedTemperatureF.toFixed(1)} F. Model temperature now set to ${clampedTemperatureF} F.${clampedMessage}`
          );
        }

        if (usingMetarWind) {
          const metarWindSelection = calculateMetarWindSelection(config, station, runwayHeading, payload);
          elements.windType.value = metarWindSelection.windType;
          elements.windKnots.value = String(metarWindSelection.windKnots);
          state.windType = metarWindSelection.windType;
          state.windKnots = metarWindSelection.windKnots;
          messageParts.push(metarWindSelection.messagePart);
        }

        state.metarStatusMessage = messageParts.filter(Boolean).join(" ");
        state.metarStatusError = false;
      } catch (error) {
        state.metarFetchPending = false;
        state.metarStatusMessage = error instanceof Error ? error.message : "Unable to load current METAR.";
        state.metarStatusError = true;
      }

      render();
    }

    function switchTab(nextKey) {
      if (nextKey === activeTabKey) {
        return;
      }

      activeTabKey = nextKey;
      updateTabButtons();
      loadStateIntoInputs();
      render();
    }

    function openChartModal() {
      elements.chartModal.classList.add("is-open");
      elements.chartModal.setAttribute("aria-hidden", "false");
    }

    function closeChartModal() {
      elements.chartModal.classList.remove("is-open");
      elements.chartModal.setAttribute("aria-hidden", "true");
    }

    elements.tabFlapsUp.addEventListener("click", () => switchTab("flapsUp"));
    elements.tabFlaps25.addEventListener("click", () => switchTab("flaps25"));
    elements.tabGroundRoll.addEventListener("click", () => switchTab("groundRoll"));

    elements.chartTrigger.addEventListener("click", openChartModal);
    elements.chartTrigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openChartModal();
      }
    });
    elements.closeModalButton.addEventListener("click", closeChartModal);
    elements.chartModal.addEventListener("click", (event) => {
      if (event.target === elements.chartModal) {
        closeChartModal();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && elements.chartModal.classList.contains("is-open")) {
        closeChartModal();
      }
    });

    [
      elements.pressureAltitude,
      elements.temperatureSource,
      elements.temperatureF,
      elements.windSource,
      elements.windKnots,
      elements.windType,
      elements.runwayHeading,
      elements.grossWeight
    ].forEach((element) => {
      element.addEventListener("input", render);
      element.addEventListener("change", render);
    });

    elements.metarIcao.addEventListener("input", () => {
      const state = tabStates[activeTabKey];
      state.metarIcao = sanitizeIcaoInput(elements.metarIcao);
      state.lastMetarData = null;
      state.metarFetchPending = false;
      state.metarStatusMessage = "";
      state.metarStatusError = false;
      render();
    });
    elements.metarIcao.addEventListener("change", render);
    elements.metarFetchButton.addEventListener("click", fetchMetarConditions);

    loadStateIntoInputs();
    updateTabButtons();
    render();
