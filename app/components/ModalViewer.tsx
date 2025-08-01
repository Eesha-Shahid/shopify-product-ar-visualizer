import { MetricUnit, ImperialUnit, ToneValue } from "app/constants/enums";
import React, { useMemo, useEffect, useRef, useState, useCallback } from "react";
import { BlockStack, Box, Divider, Text } from "@shopify/polaris";
import type { Unit } from "app/constants/enums";
import { InlineBanner, CustomModal } from ".";

type ModalViewerProps = {
  title: string
  source: string | File | null;
  showDimensions?: boolean;
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal?: 0 | 1 | 2 | 3;
  }
}

type ModelState = {
  dimensionHover: boolean,
  dimensionVisible: boolean,
  infoHover: boolean,
  infoVisible: boolean,
  selectedUnit: Unit
}

const ModelViewer = ({ title, source, showDimensions = false, currentUnit }: ModalViewerProps) => {
  const modelViewerRef = useRef<any>(null);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const [state, setState] = useState<ModelState>({
    dimensionHover: false,
    dimensionVisible: showDimensions,
    infoHover: false,
    infoVisible: false,
    selectedUnit: currentUnit.metric
  });

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof ModelState) => {
      setState(prev => ({
        ...prev,
        [fieldName]:
          typeof value === "function"
            ? (value as (prevValue: any) => any)(prev[fieldName])
            : value,
      }));
    },
    []
  );


  const prevUnits = useRef({ metric: currentUnit.metric, imperial: currentUnit.imperial });

  const src = useMemo(() => {
    if (!source) return undefined;
    return typeof source === "string" ? source : URL.createObjectURL(source);
  }, [source]);

  useEffect(() => {
    return () => {
      if (source && typeof source !== "string") {
        URL.revokeObjectURL(src!);
      }
    };
  }, [source, src]);

  useEffect(() => {
    const prevMetric = prevUnits.current.metric;
    const prevImperial = prevUnits.current.imperial;

    const isMetricSelected = Object.values(MetricUnit).includes(state.selectedUnit as MetricUnit);
    const isImperialSelected = Object.values(ImperialUnit).includes(state.selectedUnit as ImperialUnit);

    if (isMetricSelected && currentUnit.metric !== prevMetric) {
      handleChange(currentUnit.metric, 'selectedUnit');
    } else if (isImperialSelected && currentUnit.imperial !== prevImperial) {
      handleChange(currentUnit.imperial, 'selectedUnit');
    }

    prevUnits.current = {
      metric: currentUnit.metric,
      imperial: currentUnit.imperial,
    };
  }, [currentUnit, handleChange, state.selectedUnit]);

  const convertDimension = useCallback(
    (sizeInMeters: number): string => {
      switch (state.selectedUnit) {
        case MetricUnit.Milimeter:
          return `${(sizeInMeters * 1000).toFixed(0)} mm`;
        case MetricUnit.Centimeter:
          return `${(sizeInMeters * 100).toFixed(0)} cm`;
        case MetricUnit.Meter:
          return `${sizeInMeters.toFixed(2)} m`;
        case ImperialUnit.Inches:
          return `${(sizeInMeters * 39.3701).toFixed(1)}"`;
        case ImperialUnit.Feet:
          const feet = sizeInMeters * 3.28084;
          const wholeFeet = Math.floor(feet);
          const inches = (feet - wholeFeet) * 12;
          return inches >= 0.5 ? `${wholeFeet}' ${inches.toFixed(1)}"` : `${wholeFeet}'`;
        default:
          return `${(sizeInMeters * 100).toFixed(0)} cm`;
      }
    },
    [state.selectedUnit]
  );

  useEffect(() => {
    const modelViewer = modelViewerRef.current;
    if (!modelViewer) return;

    const setupDimensions = () => {
      const center = modelViewer.getBoundingBoxCenter();
      const size = modelViewer.getDimensions();
      const x2 = size.x / 2;
      const y2 = size.y / 2;
      const z2 = size.z / 2;

      const update = (name: string, pos: string, labelSlot?: string, dimension?: number) => {
        modelViewer.updateHotspot({ name, position: pos });
        if (labelSlot && typeof dimension === "number") {
          const el = modelViewer.querySelector(`button[slot="${labelSlot}"]`);
          if (el) el.textContent = convertDimension(dimension);
        }
      };

      update('hotspot-dot+X-Y+Z', `${center.x + x2} ${center.y - y2} ${center.z + z2}`);
      update('hotspot-dim+X-Y', `${center.x + x2 * 1.2} ${center.y - y2 * 1.1} ${center.z}`, 'hotspot-dim+X-Y', size.z);

      update('hotspot-dot+X-Y-Z', `${center.x + x2} ${center.y - y2} ${center.z - z2}`);
      update('hotspot-dim+X-Z', `${center.x + x2 * 1.2} ${center.y} ${center.z - z2 * 1.2}`, 'hotspot-dim+X-Z', size.y);

      update('hotspot-dot+X+Y-Z', `${center.x + x2} ${center.y + y2} ${center.z - z2}`);
      update('hotspot-dim+Y-Z', `${center.x} ${center.y + y2 * 1.1} ${center.z - z2 * 1.1}`, 'hotspot-dim+Y-Z', size.x);

      update('hotspot-dot-X+Y-Z', `${center.x - x2} ${center.y + y2} ${center.z - z2}`);
      update('hotspot-dim-X-Z', `${center.x - x2 * 1.2} ${center.y} ${center.z - z2 * 1.2}`, 'hotspot-dim-X-Z', size.y);

      update('hotspot-dot-X-Y-Z', `${center.x - x2} ${center.y - y2} ${center.z - z2}`);
      update('hotspot-dim-X-Y', `${center.x - x2 * 1.2} ${center.y - y2 * 1.1} ${center.z}`, 'hotspot-dim-X-Y', size.z);

      update('hotspot-dot-X-Y+Z', `${center.x - x2} ${center.y - y2} ${center.z + z2}`);

      renderSVG();
    };

    const renderSVG = () => {
      const drawLine = (line: SVGLineElement, from: any, to: any, label?: any) => {
        if (from && to) {
          line.setAttribute("x1", from.canvasPosition.x);
          line.setAttribute("y1", from.canvasPosition.y);
          line.setAttribute("x2", to.canvasPosition.x);
          line.setAttribute("y2", to.canvasPosition.y);
          line.classList.toggle("hide", label && !label.facingCamera);
        }
      };

      const lines = modelViewer.querySelectorAll("line");
      if (lines.length >= 5) {
        drawLine(lines[0], modelViewer.queryHotspot("hotspot-dot+X-Y+Z"), modelViewer.queryHotspot("hotspot-dot+X-Y-Z"), modelViewer.queryHotspot("hotspot-dim+X-Y"));
        drawLine(lines[1], modelViewer.queryHotspot("hotspot-dot+X-Y-Z"), modelViewer.queryHotspot("hotspot-dot+X+Y-Z"), modelViewer.queryHotspot("hotspot-dim+X-Z"));
        drawLine(lines[2], modelViewer.queryHotspot("hotspot-dot+X+Y-Z"), modelViewer.queryHotspot("hotspot-dot-X+Y-Z"));
        drawLine(lines[3], modelViewer.queryHotspot("hotspot-dot-X+Y-Z"), modelViewer.queryHotspot("hotspot-dot-X-Y-Z"), modelViewer.queryHotspot("hotspot-dim-X-Z"));
        drawLine(lines[4], modelViewer.queryHotspot("hotspot-dot-X-Y-Z"), modelViewer.queryHotspot("hotspot-dot-X-Y+Z"), modelViewer.queryHotspot("hotspot-dim-X-Y"));
      }
    };

    const toggleVisibility = () => {
      const elements = [...modelViewer.querySelectorAll("button"), modelViewer.querySelector("#dimLines")];
      elements.forEach((el) => el?.classList.toggle("hide", !state.dimensionVisible));
    };

    modelViewer.addEventListener("load", setupDimensions);
    modelViewer.addEventListener("camera-change", renderSVG);

    setupDimensions();
    toggleVisibility();

    return () => {
      modelViewer.removeEventListener("load", setupDimensions);
      modelViewer.removeEventListener("camera-change", renderSVG);
    };
  }, [convertDimension, state.dimensionVisible, state.selectedUnit]);

  const renderInfoModal = () => {
    return (
      <CustomModal
        content={{
          title: 'How to Use?'
        }}
        modal={{
          open: state.infoVisible,
          setModal: () => handleChange((v: boolean) => v, 'infoVisible')
        }}
      >
        <Box paddingBlock={'400'} paddingInline="400">
          <BlockStack gap="400">
            <BlockStack gap="400">
              <Text as="h2" variant="headingMd" alignment="center">Object Manipulation</Text>
              <InlineBanner tone={ToneValue.Info}>
                <Text as="p" variant="bodyMd"><strong>Slide:</strong> Tap and hold the object, then slide your finger across the screen.</Text>
              </InlineBanner>
              <img
                src="https://cdn.shopify.com/s/files/1/0570/3932/3314/files/Tap_and_drag_icon_d711627b-0def-469b-85b6-01bea128833c.png?v=1699207071"
                alt="tap-hold-finger"
                style={{
                  width: '60%',
                  height: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '0 auto'
                }}
              />
            </BlockStack>
            <Divider/>
            <BlockStack gap="400">
              <Text as="h2"  variant="headingMd" alignment="center">Object Rotation</Text>
              <InlineBanner tone={ToneValue.Info}>
                <Text as="p" variant="bodyMd"><strong>Rotate:</strong> While one finger is tapped on the object, use two fingers to rotate it on the screen.</Text>
              </InlineBanner>
              <img
                src="https://cdn.shopify.com/s/files/1/0570/3932/3314/files/Tap_and_drag_icon_d711627b-0def-469b-85b6-01bea128833c.png?v=1699207071"
                alt="tap-hold-finger"
                style={{
                  width: '60%',
                  height: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '0 auto'
                }}
              />
            </BlockStack>
            <Divider/>
            <BlockStack gap="200">
              <Text as="h2"  variant="headingMd" alignment="center">Side Note</Text>
              <Text as="p" variant="bodyMd"><strong>(a) Optimal Lighting:</strong> Ensure adequate lighting in the environment for optimal performance.</Text>
              <Text as="p" variant="bodyMd"><strong>(b) Changing Elevation:</strong> When transitioning the object between different heights or surfaces, continue moving the phone and the object on the screen until it successfully recognizes the new height or surface.</Text>
            </BlockStack>
          </BlockStack>
        </Box>
      </CustomModal>
    )
  }

  const renderModalViewer = () => {
    return(
      <model-viewer
        ref={modelViewerRef}
        src={src}
        alt={`3D model of ${title}`}
        camera-controls
        loading="lazy"
        reveal="auto"
        environment-image="neutral"
        shadow-intensity="1"
        min-camera-orbit="auto auto auto"
        max-camera-orbit="auto auto auto"
        min-field-of-view="10deg"
        max-field-of-view="45deg"
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
        }}
      >
        {/* Hotspot dots (hidden) */}
        <button slot="hotspot-dot+X-Y+Z" className="dot" data-position="1 -1 1" data-normal="1 0 0"></button>
        <button slot="hotspot-dim+X-Y" className="dim" data-position="1 -1 0" data-normal="1 0 0"></button>
        <button slot="hotspot-dot+X-Y-Z" className="dot" data-position="1 -1 -1" data-normal="1 0 0"></button>
        <button slot="hotspot-dim+X-Z" className="dim" data-position="1 0 -1" data-normal="1 0 0"></button>
        <button slot="hotspot-dot+X+Y-Z" className="dot" data-position="1 1 -1" data-normal="0 1 0"></button>
        <button slot="hotspot-dim+Y-Z" className="dim" data-position="0 -1 -1" data-normal="0 1 0"></button>
        <button slot="hotspot-dot-X+Y-Z" className="dot" data-position="-1 1 -1" data-normal="0 1 0"></button>
        <button slot="hotspot-dim-X-Z" className="dim" data-position="-1 0 -1" data-normal="-1 0 0"></button>
        <button slot="hotspot-dot-X-Y-Z" className="dot" data-position="-1 -1 -1" data-normal="-1 0 0"></button>
        <button slot="hotspot-dim-X-Y" className="dim" data-position="-1 -1 0" data-normal="-1 0 0"></button>
        <button slot="hotspot-dot-X-Y+Z" className="dot" data-position="-1 -1 1" data-normal="-1 0 0"></button>
        
        {/* SVG for dimension lines */}
        <svg id="dimLines" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="dimensionLineContainer">
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
        </svg>
      </model-viewer>
    )
  }

  const renderControlButtons = () => {
    return (
      <div style={{ 
        position: "absolute", 
        top: "12px", 
        right: "12px", 
        zIndex: 10, 
        display: "flex", 
        flexDirection: "column", 
        gap: "8px",
      }}>
        
        {/* Info Button */}
        {buttons.info}
        
        {/* Dimensions Button + Dropdown */}
        <div
          style={{ position: "relative", display: "inline-block" }}
          onMouseEnter={() => {
            if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
            handleChange(true, 'dimensionHover');
          }}
          onMouseLeave={() => {
            hoverTimeout.current = setTimeout(() => {
              handleChange(false, 'dimensionHover');
            }, 150);
          }}
        >
          {/* Dimensions icon button */}
          {buttons.dimension}
          
          {/* Show dropdown only when hovering */}
          {state.dimensionHover && buttons.dropdown}
        </div>
      </div>
    )
  }

  const buttons = {
    info: (
      <div style={{ position: "relative", display: "inline-block" }}>
        <button
          onClick={() => handleChange(true, 'infoVisible')}
          onMouseEnter={() => handleChange(true, 'infoHover')}
          onMouseLeave={() => handleChange(false, 'infoHover')}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(255, 255, 255, 0.9)",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#666",
            transition: "all 0.2s ease"
          }}
        >
          ℹ️
        </button>
        
        {/* Hover tooltip for info button */}
        {state.infoHover && (
          <div
            style={{
              position: "absolute",
              right: "50px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0, 0, 0, 0.8)",
              color: "white",
              padding: "6px 10px",
              borderRadius: "4px",
              fontSize: "12px",
              whiteSpace: "nowrap",
              zIndex: 101,
              pointerEvents: "none"
            }}
          >
            How to use
          </div>
        )}
      </div>
    ),
    dimension: (
      <button
        onClick={() => handleChange((v: boolean) => !v, 'dimensionVisible')}
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "none",
          background: state.dimensionVisible ? "rgba(22, 165, 230, 0.9)" : "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          transition: "all 0.2s ease",
        }}
      >
        📏
      </button>
    ),
    dropdown: (
      <span
        style={{
          position: "absolute",
          right: "48px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255, 255, 255, 0.9)",
          padding: "6px 10px",
          borderRadius: "20px",
          fontSize: "12px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          border: "1px solid #ddd",
          zIndex: 102,
        }}
      >
        <div
          onClick={() => {
            handleChange(currentUnit.metric, 'selectedUnit');
            handleChange(false, 'dimensionHover');
          }}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            borderBottom: "1px solid #eee",
            background: state.selectedUnit === currentUnit.metric ? "#f0f8ff" : "white",
          }}
        >
          {currentUnit.metric}
        </div>
        <div
          onClick={() => {
            handleChange(currentUnit.imperial, 'selectedUnit');
            handleChange(false, 'dimensionHover');
          }}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            background: state.selectedUnit === currentUnit.imperial ? "#f0f8ff" : "white",
          }}
        >
          {currentUnit.imperial}
        </div>
      </span>
    )
  }

  if (!src) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "1rem" }}>
      <div style={{ position: "relative", height: "400px", width: "100%", maxWidth: "600px" }}>
        {renderControlButtons()}
        {renderModalViewer()}
        {renderInfoModal()}
      </div>
      <style>{`
        .dot {
          display: none;
        }

        .dim {
          border-radius: 4px;
          border: none;
          box-sizing: border-box;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
          color: rgba(0, 0, 0, 0.8);
          background: rgba(255, 255, 255, 0.9);
          display: block;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.875rem;
          font-weight: 700;
          max-width: 128px;
          overflow-wrap: break-word;
          padding: 0.5em 1em;
          position: absolute;
          width: max-content;
          height: max-content;
          transform: translate3d(-50%, -50%, 0);
          pointer-events: none;
          --min-hotspot-opacity: 0;
        }

        .dimensionLineContainer {
          pointer-events: none;
          display: block;
          position: absolute;
          top: 0;
          left: 0;
        }

        .dimensionLine {
          stroke: #16a5e6;
          stroke-width: 2;
          stroke-dasharray: 2;
        }

        .hide {
          display: none !important;
        }
      `}</style>
    </div>
  )
}

export default ModelViewer;