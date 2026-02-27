import { MetricUnit, ImperialUnit, ToneValue } from "app/constants/enums";
import { useEffect, useRef, useState, useCallback } from "react";
import { CustomEmptyState, CustomSpinner, InlineBanner } from "app/components";
import type { Unit } from "app/constants/enums";
import "./style.css";
import "../../../styles/common.css";

type ModalViewerProps = {
  title: string;
  source: string | null;
  showDimensions?: boolean;
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal?: 0 | 1 | 2 | 3;
  };
};

type ModelState = {
  dimensionHover: boolean;
  dimensionVisible: boolean;
  infoHover: boolean;
  infoVisible: boolean;
  selectedUnit: Unit;
  loading: boolean;
};

const ModelViewer = ({
  title,
  source,
  showDimensions = false,
  currentUnit,
}: ModalViewerProps) => {
  const modelViewerRef = useRef<any>(null);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const decimalPlaces = currentUnit.decimal ?? 0;

  const prevUnits = useRef({
    metric: currentUnit.metric,
    imperial: currentUnit.imperial,
  });
  const [state, setState] = useState<ModelState>({
    dimensionHover: false,
    dimensionVisible: showDimensions,
    infoHover: false,
    infoVisible: false,
    selectedUnit: currentUnit.metric,
    loading: true,
  });

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof ModelState) => {
      setState((prev) => ({
        ...prev,
        [fieldName]:
          typeof value === "function"
            ? (value as (prevValue: any) => any)(prev[fieldName])
            : value,
      }));
    },
    [],
  );

  useEffect(() => {
    const modelViewer = modelViewerRef.current;
    if (!modelViewer) return;

    const handleProgress = (event: any) => {
      if (event.detail.totalProgress < 1) {
        handleChange(true, "loading");
      } else {
        setTimeout(() => {
          handleChange(false, "loading");
        }, 800);
      }
    };

    const handleError = () => {
      handleChange(false, "loading");
    };

    modelViewer.addEventListener("progress", handleProgress);
    modelViewer.addEventListener("error", handleError);

    return () => {
      modelViewer.removeEventListener("progress", handleProgress);
      modelViewer.removeEventListener("error", handleError);
    };
  }, [handleChange]);

  useEffect(() => {
    const prevMetric = prevUnits.current.metric;
    const prevImperial = prevUnits.current.imperial;

    const isMetricSelected = Object.values(MetricUnit).includes(
      state.selectedUnit as MetricUnit,
    );
    const isImperialSelected = Object.values(ImperialUnit).includes(
      state.selectedUnit as ImperialUnit,
    );

    if (isMetricSelected && currentUnit.metric !== prevMetric) {
      handleChange(currentUnit.metric, "selectedUnit");
    } else if (isImperialSelected && currentUnit.imperial !== prevImperial) {
      handleChange(currentUnit.imperial, "selectedUnit");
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
          return `${(sizeInMeters * 1000).toFixed(decimalPlaces)} mm`;
        case MetricUnit.Centimeter:
          return `${(sizeInMeters * 100).toFixed(decimalPlaces)} cm`;
        case MetricUnit.Meter:
          return `${sizeInMeters.toFixed(decimalPlaces)} m`;
        case ImperialUnit.Inches:
          return `${(sizeInMeters * 39.3701).toFixed(decimalPlaces)}"`;
        case ImperialUnit.Feet:
          const feet = sizeInMeters * 3.28084;
          const wholeFeet = Math.floor(feet);
          const inches = (feet - wholeFeet) * 12;
          return inches >= 0.5
            ? `${wholeFeet}' ${inches.toFixed(decimalPlaces)}"`
            : `${wholeFeet}'`;
        default:
          return `${(sizeInMeters * 100).toFixed(decimalPlaces)} cm`;
      }
    },
    [state.selectedUnit],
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

      const update = (
        name: string,
        pos: string,
        labelSlot?: string,
        dimension?: number,
      ) => {
        modelViewer.updateHotspot({ name, position: pos });
        if (labelSlot && typeof dimension === "number") {
          const el = modelViewer.querySelector(`button[slot="${labelSlot}"]`);
          if (el) el.textContent = convertDimension(dimension);
        }
      };

      update(
        "hotspot-dot+X-Y+Z",
        `${center.x + x2} ${center.y - y2} ${center.z + z2}`,
      );
      update(
        "hotspot-dim+X-Y",
        `${center.x + x2 * 1.2} ${center.y - y2 * 1.1} ${center.z}`,
        "hotspot-dim+X-Y",
        size.z,
      );

      update(
        "hotspot-dot+X-Y-Z",
        `${center.x + x2} ${center.y - y2} ${center.z - z2}`,
      );
      update(
        "hotspot-dim+X-Z",
        `${center.x + x2 * 1.2} ${center.y} ${center.z - z2 * 1.2}`,
        "hotspot-dim+X-Z",
        size.y,
      );

      update(
        "hotspot-dot+X+Y-Z",
        `${center.x + x2} ${center.y + y2} ${center.z - z2}`,
      );
      update(
        "hotspot-dim+Y-Z",
        `${center.x} ${center.y + y2 * 1.1} ${center.z - z2 * 1.1}`,
        "hotspot-dim+Y-Z",
        size.x,
      );

      update(
        "hotspot-dot-X+Y-Z",
        `${center.x - x2} ${center.y + y2} ${center.z - z2}`,
      );
      update(
        "hotspot-dim-X-Z",
        `${center.x - x2 * 1.2} ${center.y} ${center.z - z2 * 1.2}`,
        "hotspot-dim-X-Z",
        size.y,
      );

      update(
        "hotspot-dot-X-Y-Z",
        `${center.x - x2} ${center.y - y2} ${center.z - z2}`,
      );
      update(
        "hotspot-dim-X-Y",
        `${center.x - x2 * 1.2} ${center.y - y2 * 1.1} ${center.z}`,
        "hotspot-dim-X-Y",
        size.z,
      );

      update(
        "hotspot-dot-X-Y+Z",
        `${center.x - x2} ${center.y - y2} ${center.z + z2}`,
      );

      renderSVG();
    };

    const renderSVG = () => {
      const drawLine = (
        line: SVGLineElement,
        from: any,
        to: any,
        label?: any,
      ) => {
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
        drawLine(
          lines[0],
          modelViewer.queryHotspot("hotspot-dot+X-Y+Z"),
          modelViewer.queryHotspot("hotspot-dot+X-Y-Z"),
          modelViewer.queryHotspot("hotspot-dim+X-Y"),
        );
        drawLine(
          lines[1],
          modelViewer.queryHotspot("hotspot-dot+X-Y-Z"),
          modelViewer.queryHotspot("hotspot-dot+X+Y-Z"),
          modelViewer.queryHotspot("hotspot-dim+X-Z"),
        );
        drawLine(
          lines[2],
          modelViewer.queryHotspot("hotspot-dot+X+Y-Z"),
          modelViewer.queryHotspot("hotspot-dot-X+Y-Z"),
        );
        drawLine(
          lines[3],
          modelViewer.queryHotspot("hotspot-dot-X+Y-Z"),
          modelViewer.queryHotspot("hotspot-dot-X-Y-Z"),
          modelViewer.queryHotspot("hotspot-dim-X-Z"),
        );
        drawLine(
          lines[4],
          modelViewer.queryHotspot("hotspot-dot-X-Y-Z"),
          modelViewer.queryHotspot("hotspot-dot-X-Y+Z"),
          modelViewer.queryHotspot("hotspot-dim-X-Y"),
        );
      }
    };

    const toggleVisibility = () => {
      const elements = [
        ...modelViewer.querySelectorAll("button"),
        modelViewer.querySelector("#dimLines"),
      ];
      elements.forEach((el) =>
        el?.classList.toggle("hide", !state.dimensionVisible),
      );
      renderSVG();
    };

    modelViewer.addEventListener("load", setupDimensions);
    modelViewer.addEventListener("camera-change", renderSVG);

    // ✅ Defer so React has time to render the hotspot buttons into the DOM
    setTimeout(() => {
      setupDimensions();
      toggleVisibility();
    }, 0);

    return () => {
      modelViewer.removeEventListener("load", setupDimensions);
      modelViewer.removeEventListener("camera-change", renderSVG);
    };
  }, [convertDimension, state.dimensionVisible, state.selectedUnit]);

  const renderInfoModal = () => {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "10px",
          borderRadius: "0.5rem",
          overflowY: "auto",
          zIndex: 20,
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "0.5rem",
            width: "100%",
            maxHeight: "100%",
            // maxWidth: "450px",
            overflowY: "auto",
            padding: "15px",
          }}
        >
          <s-stack gap="small" alignItems="center">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                alignItems: "center",
                width: "100%",
              }}
            >
              {/* Left column (empty) */}
              <div />

              {/* Center title */}
              <div style={{ textAlign: "center" }}>
                <s-heading>How to Use?</s-heading>
              </div>

              {/* Right column with button */}
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <s-button
                  type="button"
                  variant="tertiary"
                  onClick={() => handleChange(false, "infoVisible")}
                >
                  ✕
                </s-button>
              </div>
            </div>

            <s-divider />

            {/* Section 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', width: "100%", gap: '1rem' }}>
              <s-heading>Object Manipulation</s-heading>
              <InlineBanner tone={ToneValue.Info}>
                <s-paragraph>
                  <strong>Slide:</strong> Tap and hold the object, then slide
                  your finger across the screen.
                </s-paragraph>
              </InlineBanner>
              <img
                className="img-centered"
                src="https://cdn.shopify.com/s/files/1/0570/3932/3314/files/Tap_and_drag_icon_d711627b-0def-469b-85b6-01bea128833c.png?v=1699207071"
                alt="tap-hold-finger"
                style={{ width: "60%", margin: "0 auto", display: "block" }}
              />
            </div>

            <s-divider />

            {/* Section 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', width: "100%", gap: '1rem' }}>
              <s-heading>Object Rotation</s-heading>
              <InlineBanner tone={ToneValue.Info}>
                <s-paragraph>
                  <strong>Rotate:</strong> While one finger is tapped on the
                  object, use two fingers to rotate it.
                </s-paragraph>
              </InlineBanner>
              <img
                className="img-centered"
                src="https://cdn.shopify.com/s/files/1/0570/3932/3314/files/Tap_and_rotate_icon_7e74b253-482a-46ea-9404-77bc36f9b5ed.png?v=1699207072"
                alt="tap-rotate-finger"
                style={{ width: "60%", margin: "0 auto", display: "block" }}
              />
            </div>

            <s-divider />

            {/* Section 3 */}
            <s-stack gap="small">
              <s-heading>Side Note</s-heading>
              <s-paragraph>
                <strong>(a) Optimal Lighting:</strong> Ensure adequate lighting
                for best results.
              </s-paragraph>
              <s-paragraph>
                <strong>(b) Changing Elevation:</strong> When moving the object
                between surfaces, keep moving your phone until the height is
                detected.
              </s-paragraph>
            </s-stack>
          </s-stack>
        </div>
      </div>
    );
  };

  const renderModalViewer = () => {
    return (
      <model-viewer
        ref={modelViewerRef}
        src={source as string}
        alt={`3D model of ${title}`}
        camera-controls
        disable-pan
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
        {state.dimensionVisible && (
          <>
            <button
              slot="hotspot-dot+X-Y+Z"
              className="dot"
              data-position="1 -1 1"
              data-normal="1 0 0"
            ></button>
            <button
              slot="hotspot-dim+X-Y"
              className="dim"
              data-position="1 -1 0"
              data-normal="1 0 0"
            ></button>
            <button
              slot="hotspot-dot+X-Y-Z"
              className="dot"
              data-position="1 -1 -1"
              data-normal="1 0 0"
            ></button>
            <button
              slot="hotspot-dim+X-Z"
              className="dim"
              data-position="1 0 -1"
              data-normal="1 0 0"
            ></button>
            <button
              slot="hotspot-dot+X+Y-Z"
              className="dot"
              data-position="1 1 -1"
              data-normal="0 1 0"
            ></button>
            <button
              slot="hotspot-dim+Y-Z"
              className="dim"
              data-position="0 -1 -1"
              data-normal="0 1 0"
            ></button>
            <button
              slot="hotspot-dot-X+Y-Z"
              className="dot"
              data-position="-1 1 -1"
              data-normal="0 1 0"
            ></button>
            <button
              slot="hotspot-dim-X-Z"
              className="dim"
              data-position="-1 0 -1"
              data-normal="-1 0 0"
            ></button>
            <button
              slot="hotspot-dot-X-Y-Z"
              className="dot"
              data-position="-1 -1 -1"
              data-normal="-1 0 0"
            ></button>
            <button
              slot="hotspot-dim-X-Y"
              className="dim"
              data-position="-1 -1 0"
              data-normal="-1 0 0"
            ></button>
            <button
              slot="hotspot-dot-X-Y+Z"
              className="dot"
              data-position="-1 -1 1"
              data-normal="-1 0 0"
            ></button>
          </>
        )}

        {/* SVG for dimension lines */}
        <svg
          id="dimLines"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          className="dimensionLineContainer"
        >
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
          <line className="dimensionLine"></line>
        </svg>
        <div slot="progress-bar" style={{ display: "none" }}></div>
      </model-viewer>
    );
  };

  const renderControlButtons = () => {
    return (
      <div
        className="absolute flex-col"
        style={{
          top: "12px",
          right: "12px",
          zIndex: 10,
          gap: "8px",
        }}
      >
        {/* Info Button */}
        {buttons.info}

        {/* Dimensions Button + Dropdown */}
        <div
          className="inline-container"
          onMouseEnter={() => {
            if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
            handleChange(true, "dimensionHover");
          }}
          onMouseLeave={() => {
            hoverTimeout.current = setTimeout(() => {
              handleChange(false, "dimensionHover");
            }, 150);
          }}
        >
          {/* Dimensions icon button */}
          {buttons.dimension}

          {/* Show dropdown only when hovering */}
          {state.dimensionHover && buttons.dropdown}
        </div>
      </div>
    );
  };

  const buttons = {
    info: (
      <div className="inline-container">
        <button
          type="button"
          className="centered-container font-md pointer"
          onClick={() => handleChange(true, "infoVisible")}
          onMouseEnter={() => handleChange(true, "infoHover")}
          onMouseLeave={() => handleChange(false, "infoHover")}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(255, 255, 255, 0.9)",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
            color: "#666",
            transition: "all 0.2s ease",
          }}
        >
          <s-icon type="info" color="subdued" />
        </button>

        {/* Hover tooltip for info button */}
        {state.infoHover && (
          <div
            className="absolute font-sm font-white pointer-none"
            style={{
              right: "50px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0, 0, 0, 0.8)",
              padding: "6px 10px",
              borderRadius: "4px",
              whiteSpace: "nowrap",
              zIndex: 101,
            }}
          >
            How to use
          </div>
        )}
      </div>
    ),
    dimension: (
      <button
        type="button"
        className="dimension centered-container font-md pointer"
        onClick={() => handleChange((v: boolean) => !v, "dimensionVisible")}
        style={{
          background: state.dimensionVisible
            ? "rgba(26, 35, 39, 0.9)"
            : "rgba(255, 255, 255, 0.9)",
        }}
      >
        📏
      </button>
    ),
    dropdown: (
      <span className="dimension-dropdown absolute font-sm">
        <div
          className="pointer"
          onClick={() => {
            handleChange(currentUnit.metric, "selectedUnit");
            handleChange(false, "dimensionHover");
          }}
          style={{
            padding: "8px 12px",
            borderBottom: "1px solid #eee",
            background:
              state.selectedUnit === currentUnit.metric ? "#f0f8ff" : "white",
          }}
        >
          {currentUnit.metric}
        </div>
        <div
          className="pointer"
          onClick={() => {
            handleChange(currentUnit.imperial, "selectedUnit");
            handleChange(false, "dimensionHover");
          }}
          style={{
            padding: "8px 12px",
            background:
              state.selectedUnit === currentUnit.imperial ? "#f0f8ff" : "white",
          }}
        >
          {currentUnit.imperial}
        </div>
      </span>
    ),
  };

  if (!source) {
    return (
      <CustomEmptyState
        keyword="No 3D model available!"
        message="Please add a 3D model."
      />
    );
  }

  return (
    <>
      <div
        className="flex-col"
        style={{ alignItems: "center", padding: "1rem" }}
      >
        <div
          style={{
            position: "relative",
            height: "410px",
            width: "100%",
            maxWidth: "600px",
          }}
        >
          {state.infoVisible && renderInfoModal()}
          <div
            style={{
              position: "relative",
              background: state.infoVisible ? "rgba(0,0,0,0.5)" : "transparent",
              height: "410px",
              width: "100%",
              maxWidth: "600px",
            }}
          >
            {state.infoVisible && renderInfoModal()}

            {/* <CustomSpinner loading={state.loading}/> */}
            {renderControlButtons()}
            {renderModalViewer()}
          </div>
        </div>
      </div>
    </>
  );
};

export default ModelViewer;
