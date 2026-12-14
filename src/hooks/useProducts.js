import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";

/**
 * Fetches the product catalog from the API.
 * Returns { data, loading, error, refetch } so components stay UI-focused.
 */
function useProducts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    // Cleanup flag prevents state updates if the component unmounts mid-request
    let isMounted = true;

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const response = await axiosInstance.get("/products?limit=100");
        if (isMounted) {
          setData(response.data?.products || []);
        }
      } catch {
        if (isMounted) {
          setError(
            "We couldn't load products. Please check your connection and try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  return { data, loading, error, refetch };
}

export default useProducts;
