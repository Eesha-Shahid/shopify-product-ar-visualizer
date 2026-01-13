// import { Modal, TitleBar } from "@shopify/app-bridge-react";
// import { BlockStack, Box, Button, InlineStack, Text } from "@shopify/polaris";
// import { ToneValue } from "app/constants/enums";
// import { useState, useEffect } from "react";
// import QRCode from "react-qr-code";

// type ARButtonProps = {
//   source: string
// }

// const ARButton = ({ source }: ARButtonProps ) => {
//   const [showModal, setShowModal] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [, setIsARSupported] = useState(false);
//   const [hasAttemptedARActivation, setHasAttemptedARActivation] =
//     useState(false);

//   //* Check if the device is mobile
//   useEffect(() => {
//     const checkMobile = () => {
//       const userAgent = navigator.userAgent || (window as any).opera;
//       const isMobileDevice = /android|iphone|ipad|ipod|windows phone/i.test(
//         userAgent.toLowerCase()
//       );
//       setIsMobile(isMobileDevice);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);

//   //* Handle AR activation
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const arMode = urlParams.get("ar");

//     //* Check if AR is supported
//     const checkARSupportAndActivate = () => {
//       const modelViewer = document.querySelector("model-viewer") as any;
//       if (modelViewer) {
//         setIsARSupported(!!modelViewer.canActivateAR);

//         if (arMode === "true" && isMobile && !hasAttemptedARActivation) {
//           setHasAttemptedARActivation(true); // Prevent multiple attempts
//           setTimeout(() => {
//             try {
//               if (!modelViewer.canActivateAR) {
//                 console.warn("AR not supported on this device");
//                 return;
//               }

//               // Store the current URL to ensure we can return to it
//               const currentUrl = window.location.href;
//               sessionStorage.setItem("arReturnUrl", currentUrl);

//               // Add event listener for AR session end to handle return
//               const handleARSessionEnd = () => {
//                 modelViewer.removeEventListener("ar-status", arStatusListener);
//               };

//               const arStatusListener = (event: any) => {
//                 if (
//                   event.detail.status === "session-ended" ||
//                   event.detail.status === "failed" ||
//                   event.detail.status === "not-presenting"
//                 ) {
//                   handleARSessionEnd();
//                 }
//               };

//               modelViewer.addEventListener("ar-status", arStatusListener);

//               // Now activate AR
//               modelViewer.activateAR();
//             } catch (error) {
//               console.error("Error auto-activating AR:", error);
//             }
//           }, 5000); // Increased delay to ensure model-viewer is ready
//         }
//       } else {
//         console.warn("model-viewer element not found");
//       }
//     };

//     const handleARStatus = (event: any) => {
//       const status = event.detail.status;
//       if (status === "failed") {
//         console.error("AR Failed:", event.detail);
//       } else if (status === "session-ended" || status === "not-presenting") {
//         // Clear the AR mode parameter without reloading the page
//         // This helps prevent issues if the user refreshes
//         if (arMode === "true") {
//           // Remove the AR flag from URL without page reload
//           const newUrl = window.location.pathname;
//           window.history.replaceState({}, document.title, newUrl);
//         }
//       }
//     };

//     // Check for model-viewer and set up event listener
//     let modelViewerElement = document.querySelector("model-viewer");
//     if (modelViewerElement) {
//       // Wait for model-viewer to load before checking AR support
//       modelViewerElement.addEventListener("load", checkARSupportAndActivate);
//       modelViewerElement.addEventListener("ar-status", handleARStatus);
//     }

//     // Poll for model-viewer if not yet available
//     const checkInterval = setInterval(() => {
//       modelViewerElement = document.querySelector("model-viewer");
//       if (
//         modelViewerElement &&
//         !modelViewerElement.hasAttribute("data-ar-checked")
//       ) {
//         modelViewerElement.setAttribute("data-ar-checked", "true");
//         modelViewerElement.addEventListener("load", checkARSupportAndActivate);
//         modelViewerElement.addEventListener("ar-status", handleARStatus);
//         checkARSupportAndActivate();
//       }
//     }, 500);

//     return () => {
//       clearInterval(checkInterval);
//       if (modelViewerElement) {
//         modelViewerElement.removeEventListener(
//           "load",
//           checkARSupportAndActivate
//         );
//         modelViewerElement.removeEventListener("ar-status", handleARStatus);
//       }
//     };
//   }, [isMobile, source, hasAttemptedARActivation]);

//   const handleARClick = () => {
//     if (isMobile) {
//       // On mobile, trigger AR view through model-viewer
//       const modelViewer = document.querySelector("model-viewer") as any;
//       if (modelViewer) {
//         try {
//           // Force a small delay before activating AR
//           setTimeout(() => {
//             modelViewer.activateAR();
//           }, 300);
//         } catch (error) {
//           console.error("Error activating AR:", error);
//           alert("Error activating AR. Please try again.");
//         }
//       } else {
//         console.error("Model viewer element not found");
//         alert("AR viewer not ready. Please try again in a moment.");
//       }
//     } else {
//       // On desktop, show QR code modal
//       setShowModal(true);
//     }
//   };

//   //* Generate QR code URL with full model path
//   const getQRCodeURL = () => {
//     const domain = "https://shopxr-test-store.myshopify.com";
//     const baseURL = `${domain}${window.location.pathname}`;
//     // Encode model path in base64 to obfuscate it
//     const encodedModelPath = encodeURIComponent(btoa(source));
//     // Include a timestamp to ensure URL is unique and not cached (important!)
//     const timestamp = Date.now();
//     return `${baseURL}?ar=true&model=${encodedModelPath}&t=${timestamp}`;
//   };

//   return (
//     <>
//       <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
//         <button 
//           onClick={handleARClick}
//           style={{
//             padding: "8px 12px",
//             border: "none",
//             borderRadius: "2px",
//             fontWeight: "bold",
//             backgroundColor: "#b1dfe0",
//             minWidth: "200px",
//             maxWidth: "max-content",
//           }}
//           >
//           <InlineStack align="center" gap="100">
//             <img
//               src="/assets/icons/AR_Icon.png"
//               alt="ShopXR Logo"
//               style={{ height: '20px' }}
//             />
//             <Text as="p">See In Your Space</Text>
//           </InlineStack>
//         </button>
//       </div>

//       {/* QR Code Modal for Desktop */}
//       {showModal && !isMobile && (
//         <Modal
//           open={true}
//           onHide={() => setShowModal(false)}
//         >
//           <TitleBar title="View in AR Mode" />
//           <Box padding={'500'}>
//             <BlockStack align="center">
//               <Text as='p'>Scan this QR code with your mobile device to view this product in
//                 your space
//               </Text>
//               <Box paddingBlockStart="400">
//                 <QRCode
//                   value={getQRCodeURL()}
//                   size={200}
//                   level="H"
//                 />
//               </Box>
//               <InlineStack align="end">
//                 <Button
//                   onClick={() => setShowModal(false)}
//                   tone={ToneValue.Critical}
//                   variant="primary"
//                 >
//                   Close
//                 </Button>
//               </InlineStack>
//             </BlockStack>
//           </Box>
//         </Modal>
//       )}
//     </>
//   );
// };

// export default ARButton;