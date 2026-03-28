export const GET_PRODUCTS_LIST = `
  query GetProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      nodes {
        id
        title
        onlineStorePreviewUrl
        vendor
        variants(first: 10) {
          nodes {
            id
            displayName
            media(first: 10) {
              nodes {
                preview {
                  image {
                    url
                  }
                }
              }
            }
            title
            image {
              url
            }
          }
        }
        featuredMedia {
          preview {
            image {
              url
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_FILE = (fileID: string) => `
  query GetFile {
    node(id: "${fileID}") {
      ... on MediaImage {
        id
        status
        image {
          url
        }
      }
      ... on Model3d {
        id
        status
        originalSource {
          url
        }
      } 
    }
  }
`;

export const GET_CURRENT_APP = `#graphql
  query AppCurrentBillingPlan {
    currentAppInstallation {
      activeSubscriptions {
        id
        name
        status
      }
    }
  }
`;