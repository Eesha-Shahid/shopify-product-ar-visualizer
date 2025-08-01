import "react-responsive-carousel/lib/styles/carousel.min.css";
import './styles.css'
import { Carousel } from 'react-responsive-carousel';
import ModelViewer from "../ModalViewer";
import { useState, useEffect } from "react";

// Types
import type { IProductVisualiser, Variant } from "app/models";
import { ImperialUnit, MetricUnit } from "app/constants/enums";

type VisualiserCarouselProps = {
  visualisers: {
    value: IProductVisualiser[];
    onChange: (id: number) => void;
  }
  variant: Variant | null;
}

const VisualiserSlide = ({ variant, currentUnit }: { 
  variant: Variant | null,
  currentUnit: {
    metric: MetricUnit;
    imperial: ImperialUnit;
  }
}) => {
  if (!variant) return;

  const glSrc = variant?.glbFile instanceof File
    ? window.URL.createObjectURL(variant?.glbFile)
    : variant?.glbFile;

  return (
    <>
    {glSrc 
      ? <ModelViewer 
          title={variant.name} 
          source={glSrc}
          currentUnit={currentUnit}
        />
      : <div 
          style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '300px', 
            backgroundColor: '#f0f0f0',
            borderRadius: '1rem',
          }}
        >
        <div 
          style={{ 
            width: '100%', 
            height: '100%', 
            backgroundColor: '#f0f0f0',
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666'
          }}
        >
          No 3D model available
        </div>
      </div>
    }
    </>
  );
};


const VisualiserCarousel = ({ visualisers, variant }: VisualiserCarouselProps) => {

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
      const thumbnailSrc = visualiser.thumbnail instanceof File
        ? window.URL.createObjectURL(visualiser.thumbnail)
        : visualiser.thumbnail;

      return (
        <img
          key={index}
          src={thumbnailSrc ?? ""}
          alt={`Thumbnail ${index + 1}`}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            borderRadius: '0.5rem'
          }}
        />
      );
    });
  };

  return (
    <>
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
            imperial: visualiser.imperialUnit
          }}
        />
      ))}
    </Carousel>
    </>
  )
}

export default VisualiserCarousel;