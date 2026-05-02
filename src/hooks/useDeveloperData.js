import { useState, useEffect } from "react";
import {
  fetchDevelopers,
  fetchMetrics,
  fetchInterpretation,
} from "../data/mockApi";

/**
 * useDeveloperData
 *
 * Custom hook that manages all data loading for the IC dashboard.
 * Separates data concerns from UI concerns — the components only
 * care about what to display, not how to fetch it.
 */
export function useDeveloperData(selectedDevId) {
  const [developers, setDevelopers] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [interpretation, setInterpretation] = useState(null);
  const [loadingMetrics, setLoadingMetrics] = useState(false);
  const [loadingInterpretation, setLoadingInterpretation] = useState(false);

  useEffect(() => {
    fetchDevelopers().then(({ data }) => setDevelopers(data || []));
  }, []);

  useEffect(() => {
    if (!selectedDevId) return;
    setMetrics(null);
    setInterpretation(null);
    setLoadingMetrics(true);
    setLoadingInterpretation(true);

    fetchMetrics(selectedDevId).then(({ data }) => {
      setMetrics(data);
      setLoadingMetrics(false);
    });

    fetchInterpretation(selectedDevId).then(({ data }) => {
      setInterpretation(data);
      setLoadingInterpretation(false);
    });
  }, [selectedDevId]);

  return {
    developers,
    metrics,
    interpretation,
    loadingMetrics,
    loadingInterpretation,
  };
}
