"use client";

import dynamic from "next/dynamic";

import "@raystack/apsara/style.css";
import "@raystack/apsara/normalize.css";
import { ThemeProvider } from "@raystack/apsara";

const AvailableOpportunities = dynamic(
  () =>
    import("./available-opportunities").then(({ AvailableOpportunities }) => {
      const AvailableOpportunitiesWrapper = () => (
        <ThemeProvider grayColor="gray" defaultTheme="light">
          <AvailableOpportunities />
        </ThemeProvider>
      );

      return AvailableOpportunitiesWrapper;
    }),
  { ssr: false },
);

const AvailableOpportunitiesPage = () => {
  return <AvailableOpportunities />;
};

export default AvailableOpportunitiesPage;
