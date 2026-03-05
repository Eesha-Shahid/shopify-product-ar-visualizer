import { Carousel } from "react-responsive-carousel";
import { useState, useEffect } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./styles.css";

// Types
import type { IProductVisualiser, IRootData, IVariant } from "app/models";
import { ImperialUnit, MetricUnit } from "app/constants/enums";
import { ModelViewer } from "app/components";
import { getFileUrl } from "app/utils";
import { useRouteLoaderData } from "react-router";

type VisualiserCarouselProps = {
  visualisers: {
    value: IProductVisualiser[];
    onChange: (id: number) => void;
  };
  variant: IVariant | null;
};

const VisualiserSlide = ({
  variant,
  currentUnit,
}: {
  variant: IVariant | null;
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
    decimal: 0 | 1 | 2 | 3;
  };
}) => {
  if (!variant) return null;
  return (
    <ModelViewer
      title={variant.name}
      source={getFileUrl(variant?.glbFile) as string}
      currentUnit={currentUnit}
    />
  );
};

const VisualiserCarousel = ({
  visualisers,
  variant,
}: VisualiserCarouselProps) => {
  const { generalSettings } = useRouteLoaderData("routes/app") as IRootData;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!visualisers || visualisers.value.length === 0) return;
    setCurrentIndex(0);
    visualisers.onChange(visualisers.value[0].id);
  }, [visualisers.value.length]);

  const handleChange = (index: number) => {
    setCurrentIndex(index);
    if (visualisers.onChange) {
      visualisers.onChange(visualisers.value[index].id);
    }
  };

  const renderThumbs = (children: React.ReactNode[]) => {
    return visualisers.value.map((visualiser, index) => {
      return (
        <div
          key={index}
          style={{
            width: "95%",
            height: "95%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "0.5rem",
          }}
        >
          <img
            src={getFileUrl(visualiser.thumbnailFile) ?? ""}
            alt={`Thumbnail ${index + 1}`}
          />
        </div>
      );
    });
  };

  return (
    <Carousel
      selectedItem={currentIndex}
      onChange={handleChange}
      showStatus={false}
      showIndicators={false}
      showArrows={false}
      showThumbs={true}
      renderThumbs={renderThumbs}
    >
      {visualisers.value.map((visualiser, index) => (
        <VisualiserSlide
          key={index}
          variant={variant}
          currentUnit={{
            metric: visualiser.metricUnit,
            imperial: visualiser.imperialUnit,
            decimal: (generalSettings?.decimalUnit as 0 | 1 | 2 | 3) ?? 0,
          }}
        />
      ))}
    </Carousel>
  );
};

export default VisualiserCarousel;
