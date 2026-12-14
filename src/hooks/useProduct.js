import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";

/**
 * Fetches a single product by ID from the API.
 * Returns { data, loading, error, notFound, refetch }.
 */
function useProduct(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    // Cleanup flag avoids race conditions when navigating rapidly between products
    let isMounted = true;

    async function fetchProduct() {
      setLoading(true);
      setError(null);
      setNotFound(false);

      try {
        const response = await axiosInstance.get(`/products/${id}`);
        if (isMounted) {
          setData(response.data);
        }
      } catch (err) {
        if (isMounted) {
          if (err.response?.status === 404) {
            setNotFound(true);
          } else {
            setError(
              "We couldn't load this product. Please check your connection and try again."
            );
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (!id) {
      return undefined;
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id, reloadKey]);

  return {
    data,
    loading: Boolean(id) && loading,
    error,
    notFound: !id || notFound,
    refetch,
  };
}

export default useProduct;
